// client/tv.ts — Ansicht für Fernseher und Zuschauer.
// Erst nur Eckdaten je Spieler. Haben sich alle gefunden, kommt eine gezeichnete Karte der Dörfer dazu.
// Bei Kämpfen sieht man durch die Augen eines Kämpfers; gezeichnet wird das in eyes.ts, hier ist nur der Rahmen.
// Was hier ankommt, hat der Server schon gefiltert (siehe GameHost.screen).
import { AGE_NAMES, BUILDINGS, MAX_AGE, TEAM_COLORS, TICK_RATE } from "../defs";
import { BUILDING_KEYS, type TvMsg } from "../host";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const INK = "#3a2a18";
type Ctx = CanvasRenderingContext2D;
type Troop = { o: number; x: number; y: number; tx: number; ty: number; n: number; dir: number; fight: boolean; trail: [number, number][] };

export class Television {
  readonly feed: HTMLElement;
  /** Rahmen für die Ich-Perspektive */
  readonly eyes: HTMLElement;
  private readonly head: HTMLElement;
  private readonly people: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  /** Eigene Ebene, damit sich Truppen flüssig bewegen, ohne die Karte neu zu zeichnen */
  private readonly over: HTMLCanvasElement;
  private troops = new Map<number, Troop>();
  private land: HTMLCanvasElement | null = null;
  private grid = "";
  private size = 0;
  private last: TvMsg | null = null;
  private html = "";

  constructor(private readonly root: HTMLElement) {
    root.innerHTML = `<header></header><div class="map"><canvas></canvas><canvas></canvas></div><div class="eyes"><i class="hit"></i><i class="lid"></i><p></p></div><div class="people"></div><div class="news" aria-live="polite"></div><button class="plain out" data-a="leave">Verlassen</button>`;
    this.head = root.querySelector("header")!;
    this.people = root.querySelector(".people")!;
    this.feed = root.querySelector(".news")!;
    [this.canvas, this.over] = [...root.querySelectorAll("canvas")];
    this.eyes = root.querySelector(".eyes")!;
    setInterval(() => this.march(), 80);
    new ResizeObserver(() => { this.land = null; this.draw(); }).observe(this.canvas);
  }

  open(): void { document.body.classList.add("watch"); this.root.hidden = false; this.feed.innerHTML = ""; this.grid = ""; this.land = null; this.last = null; this.html = ""; this.troops.clear(); }
  close(): void { document.body.classList.remove("watch"); this.root.hidden = true; }

  show(m: TvMsg): void {
    this.last = m;
    if (m.map && m.map !== this.grid) { this.grid = m.map; this.land = null; }
    this.size = m.size;
    const seen = new Set<number>();
    for (const [id, o, x, y, n, dir, fight] of m.a) {
      seen.add(id);
      const q = this.troops.get(id);
      // Hat sich die Truppe geteilt oder vereint, springt ihre Mitte: Spur neu beginnen
      if (!q || Math.hypot(q.x - x, q.y - y) > 6) this.troops.set(id, { o, x, y, tx: x, ty: y, n, dir, fight: fight === 1, trail: [[x, y]] });
      else {
        Object.assign(q, { tx: x, ty: y, n, dir, fight: fight === 1 });
        const [px, py] = q.trail.at(-1)!;
        if (Math.hypot(px - x, py - y) > 1.2) q.trail.push([x, y]);
        if (q.trail.length > 14 || (dir < 0 && q.trail.length > 1)) q.trail.shift();
      }
    }
    for (const id of this.troops.keys()) if (!seen.has(id)) this.troops.delete(id);
    this.root.classList.toggle("found", m.open);
    this.root.classList.toggle("fight", m.fight);
    this.root.style.setProperty("--n", String(m.players.length));
    const w = m.wonder;
    const note = m.pause ? "Pause" : w ? `Weihnachtsbaum von ${esc(m.players[w[0]].name)}: noch ${clock(w[1])}`
      : m.open ? "Alle haben sich gefunden" : "Die Karte erscheint, sobald jeder jeden gefunden hat";
    const html = `<header><b>${clock(m.k / TICK_RATE)}</b><span>${note}</span></header>` + m.players.map((p, i) => {
      const [age, alive, pop, gathered, kills] = m.pl[i];
      const met = m.met[i];
      const foes = m.players.map((q, j) => ({ q, j })).filter(({ q, j }) => q.team !== p.team && m.pl[j][1]);
      return `<section class="${alive ? "" : "dead"}" style="--c:${TEAM_COLORS[p.color]}">
        <h3>${esc(p.name)}</h3>
        <p class="age">${alive ? AGE_NAMES[age] : "Besiegt"}</p>
        <div class="steps" aria-label="Zeitalter ${age} von ${MAX_AGE}">${Array.from({ length: MAX_AGE }, (_, k) => k + 1).map((k) => `<i class="${k <= age ? "on" : ""}"></i>`).join("")}</div>
        <dl><div><dt>Einwohner</dt><dd>${pop}</dd></div><div><dt>Gesammelt</dt><dd>${gathered}</dd></div><div><dt>Besiegt</dt><dd>${kills}</dd></div></dl>
        ${m.open || !met || !alive ? "" : `<div class="met"><span>Gefunden</span>${foes.map(({ q, j }) => met.includes(j)
          ? `<i class="on" style="background:${TEAM_COLORS[q.color]}" title="${esc(q.name)}"></i>` : `<i title="${esc(q.name)}">?</i>`).join("")}</div>`}
      </section>`;
    }).join("");
    if (html !== this.html) {
      this.html = html;
      const box = document.createElement("div");
      box.innerHTML = html;
      this.head.replaceChildren(...box.firstElementChild!.childNodes);
      box.firstElementChild!.remove();
      this.people.replaceChildren(...box.children);
    }
    this.draw();
  }

  // ---------- Karte ----------
  private draw(): void {
    const m = this.last, c = this.canvas;
    if (!m?.open || !this.grid || !c.clientWidth) return;
    const px = Math.round(c.clientWidth * Math.min(2, devicePixelRatio));
    if (c.width !== px) { c.width = c.height = px; this.land = null; }
    const g = c.getContext("2d")!, k = px / this.size;
    this.land ??= this.drawLand(px);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(this.land, 0, 0);
    g.setTransform(k, 0, 0, k, 0, 0);
    g.lineJoin = "round";

    const all = m.b.map(([t, o, tx, ty, prog]) => ({ t: BUILDING_KEYS[t], o, tx, ty, prog, size: BUILDINGS[BUILDING_KEYS[t]].size }));
    // Dorfgrund: ein gemeinsamer Farbfleck je Spieler
    m.players.forEach((p, o) => {
      const mine = all.filter((b) => b.o === o && b.t !== "wall" && b.t !== "gate");
      if (!mine.length) return;
      const area = new Path2D();
      for (const b of mine) { const x = b.tx + b.size / 2, y = b.ty + b.size / 2, r = b.size / 2 + 1.9; area.moveTo(x + r, y); area.arc(x, y, r, 0, 7); }
      g.fillStyle = TEAM_COLORS[p.color] + "40";
      g.fill(area);
    });
    for (const b of all.sort((a, z) => a.ty + a.size - z.ty - z.size)) {
      g.save();
      g.translate(b.tx + b.size / 2, b.ty + b.size / 2);
      g.globalAlpha = b.prog < 100 ? 0.45 : 1;
      drawBuilding(g, b.t, b.size, TEAM_COLORS[m.players[b.o].color]);
      g.restore();
    }
    // Namen zuletzt, damit nichts darüber liegt
    m.players.forEach((p, o) => {
      const mine = all.filter((b) => b.o === o), home = mine.find((b) => b.t === "tc") ?? mine[0];
      if (!home) return;
      g.font = `600 ${this.size * 0.036}px Grenze, serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      const w = g.measureText(p.name).width / 2 + 0.9, h = this.size * 0.023;
      const x = Math.max(w + 1, Math.min(this.size - w - 1, home.tx + home.size / 2)), foot = Math.max(...mine.filter((b) => Math.abs(b.tx - home.tx) < w + 3 && Math.abs(b.ty - home.ty) < 11).map((b) => b.ty + b.size));
      const y = Math.min(this.size - h - 1, foot + h + 0.5);
      g.fillStyle = "#f3e6c6"; g.strokeStyle = TEAM_COLORS[p.color]; g.lineWidth = 0.32;
      g.beginPath(); g.rect(x - w, y - h, w * 2, h * 2); g.fill(); g.stroke();
      g.fillStyle = INK; g.fillText(p.name, x, y + this.size * 0.002);
    });
  }

  private march(): void {
    const c = this.over, m = this.last;
    if (this.root.hidden || !m?.open || !c.clientWidth) return;
    if (c.width !== this.canvas.width) c.width = c.height = this.canvas.width;
    const g = c.getContext("2d")!, k = c.width / this.size, u = this.size / 80; // Zeichen auf jeder Kartengröße gleich groß
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    g.setTransform(k, 0, 0, k, 0, 0);
    g.lineJoin = g.lineCap = "round";
    const beat = performance.now() / 260;
    for (const t of this.troops.values()) {
      t.x += (t.tx - t.x) * 0.16; t.y += (t.ty - t.y) * 0.16;
      const color = TEAM_COLORS[m.players[t.o].color];
      for (const [w, ink] of [[0.75, "#f3e6c6"], [0.42, color]] as const) { // Marschspur
        if (t.trail.length < 2) break;
        g.strokeStyle = ink; g.lineWidth = w * u; g.setLineDash([0.9 * u, 1.1 * u]);
        g.beginPath(); for (const [x, y] of t.trail.slice(0, -1)) g.lineTo(x, y); g.lineTo(t.x, t.y); g.stroke();
      }
      g.setLineDash([]);
      g.save(); g.translate(t.x, t.y); g.scale(u, u);
      if (t.dir >= 0) {
        g.save(); g.rotate(t.dir); g.fillStyle = color; g.strokeStyle = INK; g.lineWidth = 0.2;
        g.beginPath(); g.moveTo(4, 0); g.lineTo(2.3, -1.05); g.lineTo(2.3, 1.05); g.closePath(); g.fill(); g.stroke(); g.restore();
      }
      if (t.fight) {
        const r = 2.5 + Math.sin(beat) * 0.35;
        g.fillStyle = "#e8a02a"; g.strokeStyle = "#8c1f14"; g.lineWidth = 0.26; g.beginPath();
        for (let i = 0; i < 16; i++) g.lineTo(Math.cos(i * 0.3927) * r * (i % 2 ? 0.68 : 1), Math.sin(i * 0.3927) * r * (i % 2 ? 0.68 : 1));
        g.closePath(); g.fill(); g.stroke();
      }
      // Wappenschild mit Kopfzahl
      g.fillStyle = color; g.strokeStyle = "#f3e6c6"; g.lineWidth = 0.34;
      g.beginPath(); g.moveTo(-1.35, -1.4); g.lineTo(1.35, -1.4); g.lineTo(1.35, 0.35); g.quadraticCurveTo(1.2, 1.3, 0, 1.85); g.quadraticCurveTo(-1.2, 1.3, -1.35, 0.35); g.closePath(); g.fill(); g.stroke();
      g.font = "800 2px Alegreya, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.lineWidth = 0.4; g.strokeStyle = INK; g.strokeText(String(t.n), 0, -0.02); g.fillStyle = "#fff"; g.fillText(String(t.n), 0, -0.02);
      g.restore();
    }
  }

  /** Pergament, Eis, Wald und Gold; ändert sich selten und wird deshalb aufgehoben */
  private drawLand(px: number): HTMLCanvasElement {
    const c = document.createElement("canvas"), s = this.size, k = px / s;
    c.width = c.height = px;
    const g = c.getContext("2d")!;
    g.fillStyle = "#e6d6b0"; g.fillRect(0, 0, px, px);
    g.scale(k, k);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 260; i++) { // Flecken im Papier
      g.fillStyle = i % 2 ? "#c9b07c18" : "#fff4d620";
      g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 2 + rnd() * 8, 1 + rnd() * 5, rnd() * 3, 0, 7); g.fill();
    }
    const tiles = (ch: string) => [...this.grid].flatMap((v, i) => (v === ch ? [[i % s, Math.floor(i / s)]] : []));
    const ice = tiles("1");
    for (const [r, color] of [[1.12, "#7f9aa0"], [0.9, "#bfd3d0"]] as const) {
      g.fillStyle = color; g.beginPath();
      for (const [x, y] of ice) { g.moveTo(x + 0.5 + r, y + 0.5); g.arc(x + 0.5, y + 0.5, r, 0, 7); }
      g.fill();
    }
    g.strokeStyle = "#8fabaf"; g.lineWidth = 0.13; g.beginPath();
    for (const [x, y] of ice) if ((x * 3 + y * 5) % 11 === 0) { g.moveTo(x - 0.4, y + 0.5); g.lineTo(x + 1.3, y + 0.5); }
    g.stroke();
    g.lineJoin = "round"; g.lineWidth = 0.13; g.strokeStyle = "#41513a";
    for (const [x, y] of tiles("2")) {
      const a = x + 0.5 + (rnd() - 0.5) * 0.5, b = y + 0.9, h = 1.35 + rnd() * 0.5;
      g.fillStyle = rnd() < 0.5 ? "#7f9069" : "#6f8460";
      g.beginPath(); g.moveTo(a - 0.55, b); g.lineTo(a, b - h); g.lineTo(a + 0.55, b); g.closePath(); g.fill(); g.stroke();
    }
    g.strokeStyle = "#7a5a14"; g.fillStyle = "#dba62e";
    for (const [x, y] of tiles("4")) { g.beginPath(); g.moveTo(x, y + 0.9); g.lineTo(x + 0.25, y + 0.2); g.lineTo(x + 0.75, y + 0.1); g.lineTo(x + 1, y + 0.9); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = "#a8432f";
    for (const [x, y] of tiles("3")) { g.beginPath(); g.arc(x + 0.5, y + 0.5, 0.26, 0, 7); g.fill(); }
    const edge = g.createRadialGradient(s / 2, s / 2, s * 0.42, s / 2, s / 2, s * 0.74);
    edge.addColorStop(0, "#7a552000"); edge.addColorStop(1, "#5a3a12a0");
    g.fillStyle = edge; g.fillRect(0, 0, s, s);
    g.strokeStyle = "#5b4526"; g.lineWidth = 0.5; g.strokeRect(0.6, 0.6, s - 1.2, s - 1.2);
    return c;
  }
}

/** Zeichen wie auf einer alten Landkarte; Mittelpunkt ist (0, 0), Kantenlänge n Felder */
function drawBuilding(g: Ctx, t: string, n: number, color: string): void {
  const r = n / 2, poly = (...p: number[]) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i] * r, p[i + 1] * r); g.closePath(); g.fill(); g.stroke(); };
  g.strokeStyle = INK; g.fillStyle = color; g.lineWidth = 0.17;
  const paper = "#f3e6c6";
  if (t === "farm") {
    g.fillStyle = "#d9b95c"; poly(-0.85, -0.85, 0.85, -0.85, 0.85, 0.85, -0.85, 0.85);
    g.beginPath(); for (const x of [-0.42, 0, 0.42]) { g.moveTo(x * r, -0.85 * r); g.lineTo(x * r, 0.85 * r); } g.stroke();
  } else if (t === "wall") {
    g.fillStyle = "#6b5636"; g.lineWidth = 0.12; poly(-1, -1, 1, -1, 1, 1, -1, 1);
  } else if (t === "gate") {
    poly(-0.7, 0.7, -0.7, -0.7, 0.7, -0.7, 0.7, 0.7); g.fillStyle = INK; poly(-0.25, 0.7, -0.25, 0, 0.25, 0, 0.25, 0.7);
  } else if (t === "castle") {
    g.fillStyle = paper; poly(-0.9, 0.85, -0.9, -0.3, 0.9, -0.3, 0.9, 0.85);
    g.fillStyle = color; for (const x of [-0.8, 0, 0.8]) poly(x - 0.26, 0.85, x - 0.26, -0.9, x - 0.1, -0.9, x - 0.1, -0.65, x + 0.1, -0.65, x + 0.1, -0.9, x + 0.26, -0.9, x + 0.26, 0.85);
  } else if (t === "tower") {
    g.scale(1.5, 1.5);
    poly(-0.55, 1, -0.55, -0.7, -0.8, -0.7, -0.8, -1.3, -0.3, -1.3, -0.3, -1, 0.3, -1, 0.3, -1.3, 0.8, -1.3, 0.8, -0.7, 0.55, -0.7, 0.55, 1);
  } else if (t === "wonder") {
    g.fillStyle = "#3f6b3c";
    for (const y of [0.45, -0.1, -0.65]) poly(-0.8 - y * 0.35, y + 0.5, 0, y - 0.45, 0.8 + y * 0.35, y + 0.5);
    g.fillStyle = "#e8b437"; g.beginPath(); g.arc(0, -1.15 * r, 0.24 * r, 0, 7); g.fill(); g.stroke();
  } else if (t === "tc") {
    g.fillStyle = paper; poly(-0.85, 0.85, -0.85, -0.1, 0.85, -0.1, 0.85, 0.85);
    g.fillStyle = color; poly(-1, -0.05, -0.62, -0.62, 0.62, -0.62, 1, -0.05);
    g.fillStyle = paper; poly(-0.3, 0.85, -0.3, -0.75, 0.3, -0.75, 0.3, 0.85);
    g.fillStyle = color; poly(-0.42, -0.7, 0, -1.25, 0.42, -0.7);
    g.fillStyle = INK; poly(-0.13, 0.85, -0.13, 0.35, 0.13, 0.35, 0.13, 0.85);
  } else {
    g.fillStyle = paper; poly(-0.7, 0.8, -0.7, -0.1, 0.7, -0.1, 0.7, 0.8);
    g.fillStyle = color; poly(-0.92, -0.05, 0, -0.85, 0.92, -0.05);
    // Militär trägt gekreuzte Klingen
    if (["barracks", "range", "stable", "workshop"].includes(t)) {
      g.lineWidth = 0.24; g.beginPath();
      g.moveTo(-0.3 * r, 0.1 * r); g.lineTo(0.3 * r, 0.65 * r); g.moveTo(0.3 * r, 0.1 * r); g.lineTo(-0.3 * r, 0.65 * r); g.stroke();
    }
  }
}
