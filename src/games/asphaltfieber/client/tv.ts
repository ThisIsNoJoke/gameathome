// src/games/asphaltfieber/client/tv.ts — Fernseher: das vordere Feld aus der Vogelperspektive, dazu Streckenplan und Rangliste.
// Nur 2D-Zeichnen mit fertigen Bildern, damit auch schwache Fernseher-Browser flüssig bleiben. Die Rechenarbeit für 3D machen die Handys.
import { STOCK } from "../cars";
import { esc } from "../../../kit/client";
import { COUNTDOWN, type Intro, type Snap } from "../race";
import { clamp, CURB, getTrack, lerp, place, type Track, wrap } from "../track";
import { PAINT } from "./car";
import { image, LOOKS } from "./look";

const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
type Tree = { x: number; z: number; r: number; c: number; a: number };
export class Tv {
  /** Ergebnis wird gezeigt: Plan und Rangliste weglassen */
  ended = false;
  private g: CanvasRenderingContext2D; private t!: Track; private intro!: Intro; private road!: Path2D; private kerbs!: Path2D; private rails!: Path2D; private traps!: Path2D; private skids: number[][] = [];
  private trees: Tree[] = []; private buf: { at: number; s: Snap }[] = []; private cam = { x: 0, z: 0, k: 6 }; private img: Record<string, HTMLImageElement> = {}; private grass: CanvasPattern | null = null; private patch: CanvasPattern | null = null; private grey = document.createElement("canvas"); private dark = document.createElement("canvas"); private news: { text: string; till: number }[] = []; private listAt = 0; private offset = 0; private first = true; private last = 0;
  /** So weit in der Vergangenheit wird gezeigt (ms). Wächst, wenn der Server Stände auslässt */
  private delay = 90;
  /** Schwache Geräte zeichnen mit weniger Bildpunkten */
  private scale = 1; private slow = 0; private slowAt = 0;
  constructor(private canvas: HTMLCanvasElement, private tower: HTMLElement, private feed: HTMLElement) {
    this.g = canvas.getContext("2d", { alpha: false })!;
    void Promise.all(["cars-top.webp", "trees-top.webp", "grass.webp", "noise.webp"].map(async (n) => { this.img[n] = await image(n); })).then(() => { const c = this.dark, g = c.getContext("2d")!; c.width = 1024; c.height = 512; g.drawImage(this.img["trees-top.webp"], 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = "#08100c"; g.fillRect(0, 0, 1024, 512); const n = this.grey, q = n.getContext("2d")!; n.width = n.height = 512; q.drawImage(this.img["noise.webp"], 0, 0); q.globalCompositeOperation = "saturation"; q.fillStyle = "#888"; q.fillRect(0, 0, 512, 512); });
  }
  /** Strecke wechseln, auch schon in der Aufstellung */
  show(id: string): void {
    if (this.t?.id === id) return;
    const t = this.t = getTrack(id), P = (f: (i: number) => number, from = 0, to = t.n, path = new Path2D()) => { for (let i = from; i <= to; i++) { const k = i % t.n, d = f(k), x = t.x[k] - Math.cos(t.h[k]) * d, z = t.z[k] + Math.sin(t.h[k]) * d; i === from ? path.moveTo(-x, -z) : path.lineTo(-x, -z); } return path; };
    this.road = P(() => 0); this.road.closePath(); this.rails = new Path2D(); P((i) => t.right[i], 0, t.n, this.rails); P((i) => -t.left[i], 0, t.n, this.rails); this.kerbs = new Path2D(); this.traps = new Path2D();
    for (const c of t.corners) { const a = Math.round(c.from / t.step), len = Math.round(((((c.to - c.from) % t.length) + t.length) % t.length) / t.step), e = t.half + CURB / 2; P(() => -c.dir * e, a, a + len, this.kerbs); P(() => c.dir * e, a + Math.round(len * 0.55), a + len + 8, this.kerbs); const R = (i: number) => (c.dir > 0 ? t.right[i] : t.left[i]); for (let i = a; i < a + len; i++) { const q = i % t.n, w = R(q) - t.half; if (w > 8.6) for (const [k, d] of [[q, t.half + 3], [(q + 1) % t.n, t.half + 3], [(q + 1) % t.n, R((q + 1) % t.n) - 1], [q, R(q) - 1]].map(([k, d], j) => [k, d, j])) { const p = place(t, k * t.step, c.dir * d); d === t.half + 3 && k === q ? this.traps.moveTo(-p.x, -p.z) : this.traps.lineTo(-p.x, -p.z); } } }
    const look = LOOKS[t.theme]; let seed = 7; const R = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, SIZE = [9, 9, 17, 10, 7, 8, 8, 3]; this.trees = [];
    for (let i = 0; i < t.n; i++) for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) if (R() < 0.62) { const c = look.trees[Math.floor(R() * look.trees.length)], p = place(t, (i + R()) * t.step, sd * ((sd > 0 ? t.right[i] : t.left[i]) + 5 + R() * 55)); let ok = !(look.sea && p.x > 105 + 18 * Math.sin(p.z / 60)); for (let j = 0; j < t.n && ok; j += 2) if (Math.hypot(t.x[j] - p.x, t.z[j] - p.z) < (sd > 0 ? t.right[j] : t.left[j]) + SIZE[c] / 2 - 1.5) ok = false; if (ok && !(i > t.n - 34 && R() < 0.8)) this.trees.push({ x: -p.x, z: -p.z, r: SIZE[c] * (0.8 + R() * 0.5), c, a: R() * 6.3 }); }
    this.skids = []; this.first = true;
  }
  start(m: Intro): void { this.show(m.track); this.intro = m; this.buf = []; this.news = []; this.first = true; this.skids = []; }
  stop(): void { this.buf = []; this.tower.innerHTML = this.feed.innerHTML = ""; this.first = true; }
  snap(s: Snap): void {
    const now = performance.now(), off = now - (s.n / 60) * 1000, was = this.buf.at(-1), lost = off - this.offset;
    // Ging der Server länger nach, zügig angleichen, sonst nur sanft
    this.offset = was ? Math.min(this.offset + (lost > 150 ? lost * 0.05 : 0.4), off) : off;
    if (was) { const want = clamp((s.n / 60) * 1000 - was.at + 57, 90, 260); this.delay += (want - this.delay) * (want > this.delay ? 0.3 : 0.03); }
    this.buf.push({ at: (s.n / 60) * 1000, s }); if (this.buf.length > 40) this.buf.shift();
    const say = (text: string, ms = 4500) => { this.news.push({ text, till: now + ms }); if (this.news.length > 3) this.news.shift(); this.feed.innerHTML = this.news.map((q) => `<p>${q.text}</p>`).join(""); };
    for (const [k, i, v] of s.ev) { const n = `<b>${esc(this.intro.seats[i].name)}</b>`; if (k === "fast") say(`${n} fährt die schnellste Runde: ${fmt(v)}`); else if (k === "done") say(v === 1 ? `${n} gewinnt!` : `${n} ist im Ziel, Platz ${v}`, 6000); else if (k === "back") say(`${n} kommt zurück auf die Strecke`, 2500); else if (k === "hit" && v > 9) say(`${n} schlägt ein`, 2500); }
    if (now - this.listAt > 250) { this.listAt = now; this.table(s); }
    if (this.news.length && this.news[0].till < now) { this.news = this.news.filter((q) => q.till > now); this.feed.innerHTML = this.news.map((q) => `<p>${q.text}</p>`).join(""); }
  }
  private table(s: Snap): void {
    const o = s.c.map((c, i) => ({ c, i })).sort((a, b) => a.c[14] - b.c[14]), lead = o[0].c;
    this.tower.innerHTML = `<h2>${Math.min(this.intro.laps, lead[12] + 1)}<small>/${this.intro.laps} Runden</small></h2><ol>${o.map(({ c, i }, k) => `<li style="--c:${PAINT[this.intro.seats[i].color % 8].a}"><b>${k + 1}</b><span>${esc(this.intro.seats[i].name)}</span><i>${c[15] ? fmt(c[15]) : !k ? "" : s.n / 60 < COUNTDOWN ? "" : `+${(Math.max(0, lead[13] - c[13]) / Math.max(25, lead[3])).toFixed(1)}`}</i></li>`).join("")}</ol>`;
  }

  draw(): void {
    const { g, canvas, t } = this, now = performance.now(), gap = now - this.last; if (gap < 12) return; // 120-Hz-Schirme: 60 Bilder reichen
    const dt = Math.min(0.1, gap / 1000); this.last = now; if (gap < 1000) this.slow += (gap - this.slow) * 0.05;
    if (this.slow > 40 && this.scale > 0.5 && now - this.slowAt > 2500) { this.scale = Math.max(0.5, this.scale * 0.8); this.slowAt = now; }
    const W = Math.round(Math.min(1920, innerWidth * Math.min(devicePixelRatio || 1, 1.5)) * this.scale), H = Math.round((W * innerHeight) / innerWidth); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; this.grass = this.patch = null; }
    if (!t) return;
    // Solange Bilder laden, einfarbig zeichnen: Das Rennen ist vom ersten Stand an zu sehen
    const ready = this.grey.width === 512;
    const at = now - this.offset - this.delay; let a = this.buf[0], b = a; for (const q of this.buf) { if (q.at <= at) { a = q; b = q; } else { b = q; break; } }
    const f = a && b !== a ? clamp((at - a.at) / (b.at - a.at), 0, 1) : 0, cars = a ? a.s.c.map((c, i) => { const d = b.s.c[i]; return { i, x: -lerp(c[0], d[0], f), z: -lerp(c[1], d[1], f), h: c[2] + wrap(d[2] - c[2]) * f, u: c[3], v: c[4], r: c[5], brake: c[10], rank: c[14], way: c[13] }; }) : [];
    // Ausschnitt: Führender und alle, die nah dran sind
    let x0 = Math.min(...t.x.map((v) => -v)), x1 = Math.max(...t.x.map((v) => -v)), z0 = Math.min(...t.z.map((v) => -v)), z1 = Math.max(...t.z.map((v) => -v)), pad = 60; const free = this.ended ? 0.54 : 0.8;
    if (cars.length) { const o = [...cars].sort((p, q) => p.rank - q.rank), pack = o.filter((c, i) => i < 2 ? o[0].way - c.way < 170 : o[0].way - c.way < 110); x0 = Math.min(...pack.map((c) => c.x)); x1 = Math.max(...pack.map((c) => c.x)); z0 = Math.min(...pack.map((c) => c.z)); z1 = Math.max(...pack.map((c) => c.z)); const l = o[0]; x0 = Math.min(x0, l.x - Math.sin(l.h) * l.u * 0.7); x1 = Math.max(x1, l.x - Math.sin(l.h) * l.u * 0.7); z0 = Math.min(z0, l.z - Math.cos(l.h) * l.u * 0.7); z1 = Math.max(z1, l.z - Math.cos(l.h) * l.u * 0.7); pad = 22; }
    const k = Math.min((W * free) / Math.max(75, x1 - x0 + pad * 2), H / Math.max(48, z1 - z0 + pad * 2)), e = this.first ? 1 : 1 - Math.exp(-dt * 2.4), e2 = this.first ? 1 : 1 - Math.exp(-dt * 0.9); this.first = false;
    const c = this.cam; c.x += ((x0 + x1) / 2 - c.x) * e; c.z += ((z0 + z1) / 2 - c.z) * e; c.k += (k - c.k) * e2;
    const cx = this.ended ? W * 0.72 : (W * free) / 2, cz = H / 2, look = LOOKS[t.theme]; g.setTransform(c.k, 0, 0, c.k, cx - c.x * c.k, cz - c.z * c.k);
    const vx0 = c.x - cx / c.k, vx1 = c.x + (W - cx) / c.k, vz0 = c.z - cz / c.k, vz1 = c.z + cz / c.k;
    if (ready) { this.grass ??= g.createPattern(this.img["grass.webp"], "repeat"); this.patch ??= g.createPattern(this.grey, "repeat"); this.patch?.setTransform(new DOMMatrix().scale(95 / 512)); this.grass?.setTransform(new DOMMatrix().scale(9 / 1024)); }
    g.fillStyle = this.grass ?? "#4a5a33"; g.fillRect(vx0, vz0, vx1 - vx0, vz1 - vz0); g.globalCompositeOperation = "color"; g.fillStyle = t.theme === "nachmittag" ? "rgba(150,128,72,.6)" : t.theme === "kueste" ? "rgba(122,128,76,.55)" : "rgba(84,110,58,.55)"; g.fillRect(vx0, vz0, vx1 - vx0, vz1 - vz0); if (this.patch) { g.globalCompositeOperation = "soft-light"; g.fillStyle = this.patch; g.globalAlpha = 0.75; g.fillRect(vx0, vz0, vx1 - vx0, vz1 - vz0); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    if (look.sea) for (const [o, col] of [[0, "#b9a779"], [5, "#7fb3ad"], [9, "#2f7f8c"], [26, "#1b5f75"]] as const) { g.fillStyle = col; g.beginPath(); g.moveTo(vx0 - 9, vz0 - 9); for (let z = vz0 - 9; z < vz1 + 12; z += 6) g.lineTo(-(118 + o + 18 * Math.sin(-z / 60) + 3 * Math.sin(z / 11)), z); g.lineTo(vx0 - 9, vz1 + 12); if (vx0 < -90) g.fill(); }
    g.lineJoin = "round"; g.fillStyle = "#a8946b"; g.fill(this.traps); const L = (w: number, s: string, p = this.road, dash: number[] = []) => { g.lineWidth = w; g.strokeStyle = s; g.setLineDash(dash); g.stroke(p); };
    L(2 * (t.half + CURB), "#4b4a47"); L(CURB, "#d8d6d0", this.kerbs); L(CURB, "#b3221a", this.kerbs, [1.6, 1.6]); L(2 * t.half - 0.3, "#e4e2dc"); L(2 * t.half - 0.75, "#3f4043"); L(2.6, "rgba(18,18,20,.2)");
    // Start: Karos und Plätze
    const st = place(t, 0, 0); g.save(); g.translate(-st.x, -st.z); g.rotate(-st.h); for (let q = 0; q < 12; q++) for (let r = 0; r < 2; r++) { g.fillStyle = (q + r) % 2 ? "#f3f1ea" : "#16171a"; g.fillRect(-t.half + 0.35 + (q * (2 * t.half - 0.7)) / 12, r * 0.95 - 0.95, (2 * t.half - 0.7) / 12, 0.95); } g.restore();
    g.lineCap = "round"; g.lineWidth = 0.24; g.setLineDash([]); g.strokeStyle = "rgba(12,12,13,.5)"; g.beginPath(); for (const q of this.skids) { g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); } g.stroke();
    L(0.9, "rgba(0,0,0,.25)", this.rails); L(0.35, "#c9ccce", this.rails);
    const sun = (look.sunAz * Math.PI) / 180, sx = Math.sin(sun), sz = Math.cos(sun), T = this.img["trees-top.webp"], seen = this.trees.filter((q) => q.x > vx0 - 14 && q.x < vx1 + 14 && q.z > vz0 - 14 && q.z < vz1 + 14), rich = c.k > 3.2;
    // Autos
    const C = this.img["cars-top.webp"], big = Math.max(1.2, 22 / (c.k * 4.6));
    for (const q of cars) {
      if (q.brake > 0.5 && q.u > 20 || Math.abs(q.v) > 2.2) { for (const sd of [-0.95, 0.95]) { const px = q.x + Math.sin(q.h) * 1.3 + Math.cos(q.h) * sd, pz = q.z + Math.cos(q.h) * 1.3 - Math.sin(q.h) * sd; this.skids.push([px, pz, px + (Math.sin(q.h) * q.u * dt), pz + Math.cos(q.h) * q.u * dt]); } while (this.skids.length > 900) this.skids.shift(); }
      g.save(); g.translate(q.x + sx * 0.7, q.z + sz * 0.7); g.rotate(-q.h); g.fillStyle = "rgba(0,0,0,.38)"; g.beginPath(); g.roundRect(-1.12 * big, -2.35 * big, 2.24 * big, 4.6 * big, 0.6); g.fill(); g.restore();
      g.save(); g.translate(q.x, q.z); g.rotate(-q.h); if (ready) g.drawImage(C, (this.intro.seats[q.i].color % 8) * 128, this.intro.seats[q.i].car * 256, 128, 256, -1.35 * big, -2.7 * big, 2.7 * big, 5.4 * big); if (!ready || this.intro.seats[q.i].car >= STOCK) { g.globalAlpha = 0.9; g.fillStyle = PAINT[this.intro.seats[q.i].color % 8].a; g.beginPath(); if (ready) g.roundRect(-0.62 * big, -0.75 * big, 1.24 * big, 1.9 * big, 0.35 * big); else g.roundRect(-1.05 * big, -2.3 * big, 2.1 * big, 4.6 * big, 0.5 * big); g.fill(); g.globalAlpha = 1; } if (q.brake > 0.3) { g.fillStyle = "rgba(255,40,20,.75)"; g.fillRect(-0.8 * big, 1.95 * big, 0.5 * big, 0.25 * big); g.fillRect(0.3 * big, 1.95 * big, 0.5 * big, 0.25 * big); } g.restore();
    }
    const sprite = (I: CanvasImageSource, q: Tree, x: number, z: number) => { const s = q.r / 2; if (rich) { g.save(); g.translate(x, z); g.rotate(q.a); } g.drawImage(I, (q.c % 4) * 256, Math.floor(q.c / 4) * 256, 256, 256, rich ? -s : x - s, rich ? -s : z - s, q.r, q.r); if (rich) g.restore(); };
    if (ready) { g.globalAlpha = 0.45; for (const q of seen) sprite(this.dark, q, q.x + sx * q.r * 0.38, q.z + sz * q.r * 0.38); g.globalAlpha = 1; for (const q of seen) sprite(T, q, q.x, q.z); }
    // Namen
    g.setTransform(1, 0, 0, 1, 0, 0); const F = Math.round(H / 46); g.font = `600 ${F}px Barlow, system-ui, sans-serif`; g.textBaseline = "middle"; g.textAlign = "left";
    for (const q of [...cars].sort((p, r) => r.rank - p.rank)) { const X = (q.x - c.x) * c.k + cx, Y = (q.z - c.z) * c.k + cz; if (X < 0 || Y < 0 || X > W || Y > H) continue; const s = this.intro.seats[q.i], w = g.measureText(s.name).width, y = Y - 2.9 * c.k * big - F, x = X - (w + F * 2) / 2; g.fillStyle = "rgba(13,15,18,.82)"; g.beginPath(); g.roundRect(x, y - F * 0.72, w + F * 2, F * 1.44, 4); g.fill(); g.fillStyle = PAINT[s.color % 8].a; g.fillRect(x, y - F * 0.72, F * 1.3, F * 1.44); g.fillStyle = "#fff"; g.textAlign = "center"; g.fillText(String(q.rank), x + F * 0.65, y + 1); g.textAlign = "left"; g.fillText(s.name, x + F * 1.65, y + 1); }
    if (cars.length && !this.ended) this.plan(cars, W, H);
  }
  /** Ganze Strecke klein unten links */
  private plan(cars: { x: number; z: number; i: number; rank: number }[], W: number, H: number): void {
    const { g, t } = this, x0 = -Math.max(...t.x), x1 = -Math.min(...t.x), z0 = -Math.max(...t.z), z1 = -Math.min(...t.z), s = Math.min((H * 0.27) / (z1 - z0), (W * 0.2) / (x1 - x0)), m = H * 0.045; g.setTransform(s, 0, 0, s, m - x0 * s, H - m - z1 * s);
    g.lineJoin = "round"; g.setLineDash([]); g.lineWidth = 9 / s; g.strokeStyle = "rgba(13,15,18,.8)"; g.stroke(this.road); g.lineWidth = 4 / s; g.strokeStyle = "#f3f1ea"; g.stroke(this.road);
    for (const q of [...cars].sort((a, b) => b.rank - a.rank)) { g.fillStyle = PAINT[this.intro.seats[q.i].color % 8].a; g.strokeStyle = q.rank === 1 ? "#ffd23c" : "#fff"; g.lineWidth = 2.5 / s; g.beginPath(); g.arc(q.x, q.z, (H / 95) / s, 0, 7); g.fill(); g.stroke(); }
  }
  get time(): number | null { const s = this.buf[this.buf.length - 1]?.s; return s ? s.n / 60 - COUNTDOWN : null; }
}
