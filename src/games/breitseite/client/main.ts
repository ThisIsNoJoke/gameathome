// src/games/breitseite/client/main.ts — Handy: das eigene Schiff von oben, die Kamera fährt mit. Bildschirm (?watch=1): das ganze Meer.
import { Bits, buzz, COLOR, layer, mix, mixAngle, runGame, shade, sound, tag, TEAM, type Area, type Ctl, type View } from "../../../kit/client";
import type { LobbyMsg } from "../../../kit/rooms";
import { ABILITIES, DOCK, GEAR, HULLS, LEVEL_POWER } from "../defs";
import { BALL, FORT, HARBOR_ID, SHELL, TOWER_ID, TROOP_ID, type Intro, type Snap } from "../engine";
import { MAPS, type SeaMap } from "../maps";
import { box, disc, harbor, hero, mount, sea, tower, troop, type G } from "./art";
import { GEAR_COLOR } from "./icons";
import { Shop } from "./shop";

const FONT = '"Alfa Slab One", system-ui, sans-serif';
type Pos = { x: number; y: number; d: number };
type Flight = { x: number; y: number; to: number; tx: number; ty: number; t: number; dur: number; g: number; team: number };
/** So viel Meer wird rund um die Karte mitgezeichnet */
const EDGE = 5;
const NOWHERE: Pos = { x: 0, y: 0, d: 0 };
const shop = new Shop((m) => (window as any).kit?.send(m));

class SeaView implements View<Snap> {
  private m: SeaMap = MAPS[0]; private lobby!: LobbyMsg;
  private ground: HTMLCanvasElement | null = null; private size = 0; private mini: HTMLCanvasElement | null = null;
  private pos = new Map<number, Pos>(); private before = new Map<number, number[]>(); private after = new Map<number, number[]>();
  private flights: Flight[] = []; private wake = new Bits(); private smoke = new Bits(); private bits = new Bits();
  private rings: { x: number; y: number; r: number; left: number; life: number; c: string }[] = [];
  private arcs: { a: number[]; left: number }[] = [];
  private pops: { x: number; y: number; text: string; left: number; color: string; size: number }[] = [];
  private news: { text: string; left: number; color: string }[] = [];
  private aims = new Map<number, number[]>(); private kicks = new Map<number, number[]>();
  private clock = 0; private shake = 0; private cam = { x: 0, y: 0, set: false }; private at = { ox: 0, oy: 0, s: 1 }; private heard: Record<string, number> = {};
  private puff = 0; private storm = false;

  start(i: Intro, l: LobbyMsg): void {
    this.m = MAPS.find((q) => q.id === i.map) ?? MAPS[0]; this.lobby = l; this.ground = this.mini = null; this.cam.set = false; this.storm = false;
    this.flights = []; this.rings = []; this.arcs = []; this.pops = []; this.news = []; this.wake.list = []; this.smoke.list = []; this.bits.list = [];
    this.pos.clear(); this.before.clear(); this.after.clear(); this.aims.clear(); this.kicks.clear();
    shop.hide();
    document.querySelector("#right")?.classList.add("two");
  }
  private team(i: number): number { return this.lobby.seats[i]?.team ?? 0; }
  private color(i: number): string { return TEAM[this.team(i)].color; }
  private place(id: number): Pos {
    if (id >= TROOP_ID || id < HARBOR_ID) return this.pos.get(id) ?? NOWHERE;
    const p = id < TOWER_ID ? this.m.harbors[id - HARBOR_ID] : this.m.towers[id - TOWER_ID];
    return p ? { x: p.x, y: p.y, d: 0 } : NOWHERE;
  }
  /** Am Handy nur, was in der Nähe passiert, und nie dasselbe Geräusch im selben Moment */
  private hear(key: string, x: number, y: number, play: (v: number) => void, gap = 0.07): void {
    const you = this.lobby.you, me = this.pos.get(you), v = you < 0 || !me ? 0.55 : Math.max(0, 1 - Math.hypot(me.x - x, me.y - y) / 17);
    if (v < 0.08 || this.clock - (this.heard[key] ?? -9) < gap) return;
    this.heard[key] = this.clock; play(v);
  }

  snap(s: Snap, l: LobbyMsg): void {
    this.lobby = l;
    this.before = this.after; this.after = new Map(s.c.map((c) => [c[0], c]));
    s.p.forEach((p, i) => { if (!this.pos.has(i)) this.pos.set(i, { x: p.x, y: p.y, d: p.d }); });
    for (const c of s.c) if (!this.pos.has(c[0])) this.pos.set(c[0], { x: c[3], y: c[4], d: c[5] });
    for (const id of this.pos.keys()) if (id >= TROOP_ID && !this.after.has(id) && !this.before.has(id)) this.pos.delete(id);
    const you = l.you, say = (text: string, color: string) => { this.news.push({ text, left: 4, color }); if (this.news.length > 3) this.news.shift(); };
    for (const e of s.ev) {
      const k = e[0] as string, n = e[1] as number, m = e[2] as number;
      if (k === "s") {
        const from = this.place(n), to = this.place(m), g = e[3] as number, slot = e[5] as number, a = Math.atan2(to.y - from.y, to.x - from.x);
        let x = from.x, y = from.y;
        if (n < HARBOR_ID) {
          const p = mount(s.p[n].hl, slot), c = Math.cos(from.d), q = Math.sin(from.d);
          x += p.x * c - p.y * q; y += p.x * q + p.y * c;
          (this.aims.get(n) ?? this.aims.set(n, []).get(n)!)[slot] = a; (this.kicks.get(n) ?? this.kicks.set(n, []).get(n)!)[slot] = 1;
        } else { this.aims.set(n, [a]); this.kicks.set(n, [1]); }
        x += Math.cos(a) * 0.5; y += Math.sin(a) * 0.5;
        this.flights.push({ x, y, to: m, tx: to.x, ty: to.y, t: 0, dur: Math.max(0.05, Number(e[4])), g, team: n < HARBOR_ID ? this.team(n) : n < TOWER_ID ? n - HARBOR_ID : n < TROOP_ID ? this.m.towers[n - TOWER_ID].team : this.after.get(n)?.[2] ?? 0 });
        if (g !== 1 && g !== 5) { this.smoke.burst(x, y, g >= FORT ? 5 : 2, 0.9, ["rgba(240,240,235,.6)", "rgba(205,210,208,.5)"], g >= BALL && g < FORT ? 0.3 : 0.45, 0.7); this.bits.burst(x, y, 2, 3, ["#fff2b0", "#ffb52e"], 0.14, 0.14); }
        const mine = n === you ? 1 : 0.5;
        this.hear(g >= BALL && g < FORT ? "small" : "gun" + g, x, y, (v) => {
          v *= mine;
          if (g === 1) sound("triangle", 900, 200, 0.12, 0.2 * v);
          else if (g === 5) sound("sawtooth", 1400, 300, 0.12, 0.12 * v);
          else if (g === 3) { sound("sine", 1300, 700, 0.16, 0.12 * v); sound("noise", 2400, 500, 0.12, 0.14 * v); }
          else if (g >= FORT || g === 4) { sound("noise", 800, 60, 0.4, 0.4 * v); sound("triangle", 110, 40, 0.3, 0.3 * v); }
          else sound("noise", 1500, 110, g >= BALL ? 0.12 : 0.2, (g >= BALL ? 0.12 : 0.28) * v);
        }, n === you ? 0.03 : 0.09);
      } else if (k === "arc") this.arcs.push({ a: [Number(e[3]), Number(e[4]), Number(e[5]), Number(e[6])], left: 0.18 });
      else if (k === "gone") {
        const x = m, y = Number(e[3]), big = e[4] === 2;
        this.blast(x, y, big ? 1.8 : 1.1); this.bits.burst(x, y, big ? 16 : 8, 4, ["#a9794a", "#6b4527", "#d9b98a"], 0.24, 0.9);
        this.hear("gone", x, y, (v) => sound("noise", 900, 70, 0.35, 0.3 * v));
      } else if (k === "sunk") {
        const p = this.place(n);
        this.blast(p.x, p.y, 3); this.bits.burst(p.x, p.y, 34, 7, ["#a9794a", "#6b4527", this.color(n), "#ffd76a"], 0.32, 1.3);
        this.rings.push({ x: p.x, y: p.y, r: 4.5, left: 0.9, life: 0.9, c: "#dff6f2" });
        sound("noise", 1000, 45, 0.8, 0.4); sound("triangle", 120, 30, 0.6, 0.3);
        const by = m >= 0 ? l.seats[m]?.name : "";
        say(n === you ? (by ? `${by} hat dich versenkt` : "Du bist gesunken") : m === you ? `Du hast ${l.seats[n]?.name} versenkt!` : by ? `${by} versenkt ${l.seats[n]?.name}` : `${l.seats[n]?.name} ist gesunken`, m >= 0 ? this.color(m) : "#fff");
        if (n === you) { buzz([90, 50, 200]); this.shake = 1; setTimeout(() => { if (this.lobby.running && !(window as any).kit.snap?.over && !(window as any).kit.snap?.p[you]?.on) shop.toggle(true); }, 1300); }
        else if (m === you) buzz([30, 30, 30]);
      } else if (k === "fort") {
        const p = this.place(n); this.blast(p.x, p.y, 4); this.bits.burst(p.x, p.y, 30, 6, ["#b9b6a8", "#8b897e", "#ffb52e"], 0.4, 1.4); this.shake = Math.max(this.shake, 0.6);
        sound("noise", 700, 40, 1.1, 0.5); say(`${TEAM[m].name} zerstört einen Turm`, TEAM[m].color);
      } else if (k === "gold") { if (n === you) { const p = this.place(n); this.pops.push({ x: p.x + (Math.random() - 0.5), y: p.y - 1.4, text: `+${m}`, left: 1, color: "#ffd977", size: m > 100 ? 1.6 : 1 }); if (m > 100) sound("square", 660, 1320, 0.16, 0.06); } }
      else if (k === "loot") { const p = this.place(n); this.pops.push({ x: p.x, y: p.y - 2, text: m ? "Repariert" : "Treibgut", left: 1.3, color: m ? "#9ff0a8" : "#ffd977", size: 1.1 }); if (n === you) { buzz(20); sound("square", 500, 1100, 0.14, 0.08); } }
      else if (k === "use") {
        const p = this.place(n), ab = HULLS[s.p[n].hl].ability;
        if (ab === "welle") { this.rings.push({ x: p.x, y: p.y, r: 6.5, left: 0.7, life: 0.7, c: "#e6fbff" }, { x: p.x, y: p.y, r: 5, left: 0.55, life: 0.55, c: "#8fe0ff" }); this.wake.burst(p.x, p.y, 40, 9, ["#e9fbf7", "#a6e3e0"], 0.5, 0.9, 1.5); }
        else this.rings.push({ x: p.x, y: p.y, r: 2.6, left: 0.4, life: 0.4, c: ab === "salve" ? "#ffb52e" : "#fff" });
        this.pops.push({ x: p.x, y: p.y - 3, text: ABILITIES[ab].name, left: 1.2, color: "#fff", size: 1 });
        this.hear("use", p.x, p.y, (v) => (ab === "welle" ? sound("noise", 500, 1600, 0.6, 0.35 * v) : sound("sawtooth", 220, 520, 0.25, 0.1 * v)));
        if (n === you) buzz(35);
      } else if (k === "spawn") { this.pos.delete(n); this.pos.set(n, { x: s.p[n].x, y: s.p[n].y, d: s.p[n].d }); if (n === you) this.cam.set = false; }
      else if (k === "no") { if (n === you) shop.say(String(e[2])); }
      else if (k === "buy") { if (n === you) shop.say(`${GEAR[m].name} eingebaut`, true); }
      else if (k === "hull") { const p = this.place(n); this.rings.push({ x: p.x, y: p.y, r: 3, left: 0.6, life: 0.6, c: "#ffd977" }); if (n === you) shop.say(`${HULLS[m].name} vom Stapel gelaufen`, true); }
      else if (k === "sell") { if (n === you) shop.say("Verkauft", true); }
      else if (k === "storm") { this.storm = true; say("Sturm zieht auf: Mauern bröckeln, Festungen sind offen", "#ffe08a"); sound("noise", 300, 900, 1.6, 0.35); }
      else if (k === "win") { shop.toggle(false); if (n >= 0) { const h = this.m.harbors[1 - n]; for (let q = 0; q < 5; q++) this.blast(h.x + (Math.random() - 0.5) * 5, h.y + (Math.random() - 0.5) * 5, 4); } [392, 523, 659, 784].forEach((f, i) => sound("square", f, f, 0.22, 0.08, i * 0.13)); }
    }
    const me = s.p[you];
    if (me && !s.over) shop.update(me); else shop.hide();
  }
  private blast(x: number, y: number, r: number): void {
    this.bits.burst(x, y, Math.round(8 + r * 5), 3 + r * 1.6, ["#fff2b0", "#ffb52e", "#ff6a2e"], 0.2 + r * 0.06, 0.5);
    this.smoke.burst(x, y, Math.round(3 + r * 2), 1.4, ["rgba(60,58,56,.6)", "rgba(125,120,114,.5)"], 0.5 + r * 0.25, 1.2);
    this.rings.push({ x, y, r: r * 1.2, left: 0.35, life: 0.35, c: "#fff2c0" });
  }
  private impact(f: Flight): void {
    const gun = GEAR[f.g]?.gun, solid = f.to < TROOP_ID && f.to >= HARBOR_ID, r = gun?.splash ?? (f.g === SHELL ? 1.2 : f.g === FORT ? 1 : 0);
    if (r) { this.blast(f.tx, f.ty, r); if (f.g === 2) for (let k = 0; k < 5; k++) this.bits.burst(f.tx + (Math.random() - 0.5) * r * 1.6, f.ty + (Math.random() - 0.5) * r * 1.6, 3, 1, ["#ff7a3c", "#ffd36b"], 0.35, 0.8); this.hear("boom", f.tx, f.ty, (v) => sound("noise", 700, 60, 0.3, 0.25 * v), 0.12); }
    else if (f.g === 3) this.bits.burst(f.tx, f.ty, 7, 3, ["#dff6ff", "#8fe0ff"], 0.2, 0.4);
    else this.bits.burst(f.tx, f.ty, 4, 3.4, solid ? ["#cfccbd", "#fff"] : ["#ffd9a0", "#a9794a", "#e9fbf7"], 0.16, 0.35);
  }

  draw(g: G, area: Area, a: Snap, b: Snap, t: number, dt: number): void {
    this.clock += dt;
    const { m } = this, l = this.lobby, me = b.p[l.you], ratio = Math.min(2, devicePixelRatio || 1);
    // Orte zwischen zwei Ständen
    b.p.forEach((p, i) => { const o = a.p[i] ?? p, far = Math.hypot(o.x - p.x, o.y - p.y) > 2.5, q = this.pos.get(i)!; q.x = far ? p.x : mix(o.x, p.x, t); q.y = far ? p.y : mix(o.y, p.y, t); q.d = mixAngle(o.d, p.d, t); });
    for (const c of b.c) { const o = this.before.get(c[0]) ?? c, q = this.pos.get(c[0]); if (q) { q.x = mix(o[3], c[3], t); q.y = mix(o[4], c[4], t); q.d = mixAngle(o[5], c[5], t); } }

    // Kamera: am Handy fährt sie mit dem eigenen Schiff, sonst passt das ganze Meer aufs Bild
    const own = l.you >= 0 && !!me, top = own ? 0 : 58;
    let s = Math.min(area.w / m.w, (area.h - top) / m.h), ox = area.x + (area.w - m.w * s) / 2, oy = area.y + top + (area.h - top - m.h * s) / 2;
    if (own) {
      s = Math.max(17, Math.min(42, Math.sqrt(area.w * area.h) / 18.5));
      const p = this.pos.get(l.you)!, lead = me.on ? 1.6 : 0, wx = p.x + Math.cos(p.d) * lead, wy = p.y + Math.sin(p.d) * lead, vw = area.w / s, vh = area.h / s;
      const clampTo = (v: number, view: number, whole: number) => (view > whole + 6 ? whole / 2 : Math.max(view / 2 - 3, Math.min(whole + 3 - view / 2, v)));
      const cx = clampTo(wx, vw, m.w), cy = clampTo(wy, vh, m.h), k = this.cam.set ? 1 - Math.exp(-dt * 6) : 1;
      this.cam.x += (cx - this.cam.x) * k; this.cam.y += (cy - this.cam.y) * k; this.cam.set = true;
      ox = area.x + area.w / 2 - this.cam.x * s; oy = area.y + area.h / 2 - this.cam.y * s;
    }
    this.at = { ox, oy, s };
    const px = Math.min(26, Math.ceil(s * ratio));
    if (this.size !== px) { this.ground = null; this.size = px; }
    this.ground ??= layer(Math.round((m.w + EDGE * 2) * px), Math.round((m.h + EDGE * 2) * px), (q) => { q.scale(px, px); q.translate(EDGE, EDGE); sea(q, m); });
    const x0 = -ox / s - 3, y0 = (area.y - oy) / s - 3, x1 = (area.w - ox) / s + 3, y1 = (area.y + area.h - oy) / s + 3, inside = (p: Pos) => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1;

    this.shake = Math.max(0, this.shake - dt * 2.2);
    const q = this.shake * this.shake * 0.25;
    g.save(); g.beginPath(); g.rect(area.x, area.y, area.w, area.h); g.clip();
    g.fillStyle = "#17728c"; g.fillRect(area.x, area.y, area.w, area.h);
    g.translate(ox, oy); g.scale(s, s); g.translate(Math.sin(this.clock * 73) * q, Math.cos(this.clock * 89) * q);
    g.drawImage(this.ground, -EDGE, -EDGE, m.w + EDGE * 2, m.h + EDGE * 2);
    // Glitzern auf den Wellen
    g.strokeStyle = this.storm ? "rgba(230,250,250,.34)" : "rgba(215,248,244,.22)"; g.lineWidth = 0.07; g.beginPath();
    for (let k = 0; k < m.w * 2.2; k++) { const wx = (k * 37.7 + this.clock * (this.storm ? 1.6 : 0.5)) % m.w, wy = (k * 23.3 + Math.sin(k) * 7 + m.h) % m.h, z = Math.sin(this.clock * 1.4 + k * 1.7); if (z < 0 || wx < x0 || wx > x1 || wy < y0 || wy > y1) continue; g.moveTo(wx - z * 0.6, wy); g.quadraticCurveTo(wx, wy - z * 0.24, wx + z * 0.6, wy); }
    g.stroke();
    // Hafenbereich und Reichweite
    if (own) { const h = m.harbors[this.team(l.you)]; g.strokeStyle = me.dk ? "rgba(255,240,190,.55)" : "rgba(255,240,190,.28)"; g.lineWidth = 0.09; g.setLineDash([0.5, 0.6]); g.beginPath(); g.arc(h.x, h.y, DOCK, 0, 7); g.stroke(); g.setLineDash([]); }
    // Kielwasser
    if ((this.puff += dt) > 0.07) {
      this.puff = 0;
      b.p.forEach((p, i) => { const o = a.p[i] ?? p, v = Math.hypot(p.x - o.x, p.y - o.y), w = this.pos.get(i)!; if (!p.on || !inside(w)) return; const len = HULLS[p.hl].len / 2; if (v > 0.08) for (const side of [-1, 1]) this.wake.burst(w.x - Math.cos(w.d) * len + Math.cos(w.d + 1.57) * side * 0.25, w.y - Math.sin(w.d) * len + Math.sin(w.d + 1.57) * side * 0.25, 1, 0.5, ["rgba(233,251,247,.6)"], 0.34, p.ac ? 1.6 : 1); if (p.hp < p.mx * 0.35) { this.smoke.burst(w.x, w.y, 1, 0.8, ["rgba(50,48,46,.55)"], 0.7, 1.1); this.bits.burst(w.x, w.y, 1, 0.8, ["#ff9a3c", "#ffd36b"], 0.26, 0.4); } });
      for (const c of b.c) { const w = this.pos.get(c[0]), o = this.before.get(c[0]); if (w && o && inside(w) && Math.random() < 0.4 && Math.hypot(c[3] - o[3], c[4] - o[4]) > 0.05) this.wake.burst(w.x - Math.cos(w.d) * 0.7, w.y - Math.sin(w.d) * 0.7, 1, 0.3, ["rgba(233,251,247,.45)"], 0.24, 0.7); }
    }
    this.wake.draw(g, dt);
    for (const f of b.l) { const y = f[2] + Math.sin(this.clock * 2 + f[1]) * 0.12; g.save(); g.translate(f[1], y); g.rotate(Math.sin(this.clock * 1.3) * 0.14); disc(g, 0, 0, 1, f[3] ? "rgba(140,240,160,.25)" : "rgba(255,217,119,.28)"); box(g, -0.55, -0.42, 1.1, 0.84, 0.1, "#5b3a20"); box(g, -0.5, -0.38, 1, 0.7, 0.08, "#b8814a"); if (f[3]) { g.fillStyle = "#e8523f"; g.fillRect(-0.09, -0.27, 0.18, 0.5); g.fillRect(-0.25, -0.11, 0.5, 0.18); } else disc(g, 0, -0.02, 0.2, "#ffd34d"); g.restore(); }

    const fade = (list?: number[]) => list?.forEach((v, k) => { list[k] = Math.max(0, v - dt * 6); });
    this.kicks.forEach(fade);
    m.harbors.forEach((h, k) => harbor(g, h.x, h.y, k, TEAM[k].color, !!b.o[k], this.clock));
    m.towers.forEach((w, k) => tower(g, w.x, w.y, TEAM[w.team].color, b.f[k + 2], this.aims.get(TOWER_ID + k)?.[0] ?? (w.team ? Math.PI : 0), this.kicks.get(TOWER_ID + k)?.[0] ?? 0));
    for (const c of b.c) { const w = this.pos.get(c[0]); if (!w || !inside(w)) continue; g.save(); g.translate(w.x, w.y); troop(g, c[1], TEAM[c[2]].color, w.d); g.restore(); }
    if (own && me.on) {
      const w = this.pos.get(l.you)!, reach = Math.max(...me.sl.map((z) => GEAR[Math.floor(z / 10)].gun?.range ?? 0)) * (1 + me.sl.reduce((n, z) => n + (GEAR[Math.floor(z / 10)].range ?? 0) * LEVEL_POWER[z % 10], 0));
      g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 0.06; g.beginPath(); g.arc(w.x, w.y, reach, 0, 7); g.stroke();
      g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 0.08; g.setLineDash([0.4, 0.3]); g.lineDashOffset = -this.clock * 0.6; g.beginPath(); g.arc(w.x, w.y, HULLS[me.hl].len * 0.66, 0, 7); g.stroke(); g.setLineDash([]);
    }
    b.p.forEach((p, i) => {
      const w = this.pos.get(i)!, o = a.p[i] ?? p;
      if (!p.on || !inside(w)) return;
      g.save(); g.translate(w.x, w.y);
      if (p.rc) { g.strokeStyle = "#ffe9a8"; g.lineWidth = 0.18; g.beginPath(); g.arc(0, 0, HULLS[p.hl].len * 0.8, -1.57, -1.57 + (1 - p.rc / 3) * 6.28); g.stroke(); }
      hero(g, { hull: p.hl, sl: p.sl, color: this.color(i), own: COLOR[l.seats[i]?.color ?? 0], dir: w.d, aims: this.aims.get(i) ?? [], kicks: this.kicks.get(i) ?? [], speed: Math.hypot(p.x - o.x, p.y - o.y) * 20, iron: !!p.ac && HULLS[p.hl].ability === "eisen", frozen: !!p.sw }, this.clock);
      g.restore();
    });

    // Geschosse verfolgen ihr Ziel, genau wie auf dem Server
    for (const f of this.flights) {
      f.t += dt;
      if (f.to >= TROOP_ID ? this.after.has(f.to) : f.to >= HARBOR_ID || b.p[f.to]?.on) { const p = this.place(f.to); f.tx = p.x; f.ty = p.y; }
      const k = Math.min(1, f.t / f.dur), x = mix(f.x, f.tx, k), y = mix(f.y, f.ty, k), high = f.g === 4 || f.g === SHELL || f.g === 2 ? Math.sin(k * Math.PI) : 0, ang = Math.atan2(f.ty - f.y, f.tx - f.x);
      if (k >= 1) { this.impact(f); continue; }
      if (f.g === 5) { this.bolt(g, f.x, f.y, f.tx, f.ty, 1); continue; }
      if (high) disc(g, x + high * 0.5, y + high * 0.7, 0.2, "rgba(4,34,48,.3)");
      if (f.g === 1) { g.strokeStyle = "rgba(240,225,190,.7)"; g.lineWidth = 0.05; g.beginPath(); g.moveTo(f.x, f.y); g.lineTo(x, y); g.stroke(); g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = "#fff2cf"; g.beginPath(); g.moveTo(0.35, 0); g.lineTo(-0.2, -0.16); g.lineTo(-0.2, 0.16); g.fill(); g.restore(); continue; }
      const c = f.g < GEAR.length ? GEAR_COLOR[f.g] : shade(TEAM[f.team].color, 0.35), r = f.g === FORT ? 0.3 : f.g === 4 ? 0.28 : f.g === BALL ? 0.14 : 0.2;
      g.strokeStyle = c; g.globalAlpha = 0.4; g.lineWidth = r * 1.4; g.lineCap = "round"; g.beginPath(); g.moveTo(x - Math.cos(ang) * 0.7, y - Math.sin(ang) * 0.7); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1;
      disc(g, x, y - high * 0.6, (r + 0.05) * (1 + high * 0.6), "#1c2124"); disc(g, x, y - high * 0.6, r * (1 + high * 0.6), c);
    }
    this.flights = this.flights.filter((f) => f.t < f.dur);
    for (const z of this.arcs) { z.left -= dt; this.bolt(g, z.a[0], z.a[1], z.a[2], z.a[3], z.left / 0.18); }
    this.arcs = this.arcs.filter((z) => z.left > 0);
    this.smoke.draw(g, dt); this.bits.draw(g, dt);
    for (const r of this.rings) { r.left -= dt; const k = 1 - r.left / r.life; g.strokeStyle = r.c; g.globalAlpha = Math.max(0, 1 - k); g.lineWidth = 0.3 * (1 - k) + 0.04; g.beginPath(); g.arc(r.x, r.y, r.r * k, 0, 7); g.stroke(); }
    g.globalAlpha = 1; this.rings = this.rings.filter((r) => r.left > 0);
    g.restore();

    // ---------- Beschriftung in Bildpunkten ----------
    g.save(); g.beginPath(); g.rect(area.x, area.y, area.w, area.h); g.clip();
    const sx = (x: number) => ox + x * s, sy = (y: number) => oy + y * s;
    const bar = (x: number, y: number, w: number, h: number, v: number, c: string) => { box(g, x - w / 2 - 1.5, y - 1.5, w + 3, h + 3, 2, "rgba(8,24,32,.8)"); if (v > 0) box(g, x - w / 2, y, Math.max(2, w * v), h, 1, c); };
    for (const c of b.c) { const w = this.pos.get(c[0]); if (w && c[6] < 100 && inside(w)) bar(sx(w.x), sy(w.y) - s * (c[1] === 2 ? 1 : 0.75), s * (c[1] === 2 ? 1.5 : 0.9), Math.max(2, s * 0.1), c[6] / 100, TEAM[c[2]].color); }
    m.towers.forEach((w, k) => { if (b.f[k + 2]) bar(sx(w.x), sy(w.y) - s * 1.9, s * 2.4, Math.max(3, s * 0.16), b.f[k + 2] / 100, TEAM[w.team].color); });
    m.harbors.forEach((h, k) => bar(sx(h.x), sy(h.y) - s * 4.4, s * 5, Math.max(4, s * 0.24), b.f[k] / 100, TEAM[k].color));
    b.p.forEach((p, i) => {
      const w = this.pos.get(i)!;
      if (!p.on || !inside(w)) return;
      const x = sx(w.x), y = sy(w.y), len = HULLS[p.hl].len, wide = Math.max(34, s * 2), up = s * len * 0.5;
      // Dicht unter dem eigenen Schiff: Schild nach unten, damit es das eigene nicht verdeckt
      const mine = own && i !== l.you ? this.pos.get(l.you)! : null, low = !!mine && w.y > mine.y && Math.hypot(w.x - mine.x, w.y - mine.y) < 4;
      if (low) { bar(x, y + up + 4, wide, 5, p.hp / p.mx, p.hp < p.mx * 0.35 ? "#ff5a4a" : this.color(i)); tag(g, l.seats[i]?.name ?? "", x, y + up + 19, Math.max(12, Math.min(18, s * 0.6)), shade(this.color(i), 0.5)); return; }
      bar(x, y - up - 8, wide, 5, p.hp / p.mx, p.hp < p.mx * 0.35 ? "#ff5a4a" : i === l.you ? "#7be06a" : this.color(i));
      tag(g, i === l.you ? "Du" : l.seats[i]?.name ?? "", x, y - up - 19, Math.max(12, Math.min(18, s * 0.6)), i === l.you ? "#fff" : shade(this.color(i), 0.5));
    });
    for (const o of this.pops) { o.left -= dt; o.y -= dt * 1.1; g.globalAlpha = Math.max(0, Math.min(1, o.left * 2.5)); tag(g, o.text, sx(o.x), sy(o.y), Math.max(13, s * 0.6) * o.size, o.color); }
    g.globalAlpha = 1; this.pops = this.pops.filter((o) => o.left > 0);
    this.hud(g, area, b, own, dt);
    g.restore();
  }

  private bolt(g: G, x: number, y: number, tx: number, ty: number, alpha: number): void {
    g.save(); g.globalAlpha = Math.max(0, alpha); g.lineJoin = "round";
    for (const [w, c] of [[0.3, "rgba(160,110,255,.5)"], [0.1, "#fff"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 5; k++) g.lineTo(mix(x, tx, k / 5) + (Math.random() - 0.5) * 0.9, mix(y, ty, k / 5) + (Math.random() - 0.5) * 0.9); g.lineTo(tx, ty); g.stroke(); }
    g.restore();
  }

  private hud(g: G, area: Area, b: Snap, own: boolean, dt: number): void {
    const l = this.lobby, me = b.p[l.you], left = own ? 132 : 24, right = own ? 60 : 64, mid = area.x + (left + area.w - right) / 2, half = Math.min(own ? 170 : 420, (area.w - left - right) / 2) - 34, big = own ? 1 : 1.5;
    const secs = Math.max(0, Math.ceil(b.tm)), tall = 14 * big, y = 10;
    for (const k of [0, 1]) {
      const x = k ? mid + 32 * big : mid - 32 * big - half, v = b.f[k] / 100;
      box(g, x - 2, y - 2, half + 4, tall + 4, 3, "rgba(8,24,32,.75)"); if (v) box(g, k ? x : x + half * (1 - v), y, half * v, tall, 2, TEAM[k].color);
      const kills = b.p.reduce((n, p, i) => n + (this.team(i) === k ? p.k : 0), 0), towers = this.m.towers.reduce((n, w, i) => n + Number(w.team === k && b.f[i + 2] > 0), 0);
      if (!own) { g.font = "650 17px system-ui, sans-serif"; g.textBaseline = "middle"; g.textAlign = k ? "right" : "left"; g.fillStyle = "#eaf6f4"; g.fillText(`${TEAM[k].name}: ${towers} Türme, ${kills} versenkt`, k ? x + half : x, y + tall + 14); }
    }
    tag(g, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, mid, y + tall / 2, 15 * big, this.storm ? "#ffe08a" : "#fff", FONT);
    if (own) this.map(g, area.x + 10, area.y + 66, Math.min(132, area.w * 0.3), b);
    this.news.forEach((n, k) => { n.left -= dt; g.globalAlpha = Math.max(0, Math.min(1, n.left)); tag(g, n.text, area.x + area.w / 2, own ? area.h - 18 - (this.news.length - 1 - k) * 22 : 92 + k * 32, own ? Math.min(15, area.w / 26) : 24, shade(n.color.startsWith("#") && n.color.length === 7 ? n.color : "#ffffff", 0.35)); });
    g.globalAlpha = 1; this.news = this.news.filter((n) => n.left > 0);
    const cy = area.y + area.h * 0.4, size = Math.min(84, area.w * 0.17);
    if (b.tm < 0) { tag(g, String(Math.max(1, Math.ceil(-b.tm))), area.x + area.w / 2, cy, size * (1 + (-b.tm % 1) * 0.4), "#ffd977", FONT); if (me) tag(g, `Du segelst für ${TEAM[this.team(l.you)].name}`, area.x + area.w / 2, cy - size, Math.max(15, size * 0.32), this.color(l.you), FONT); }
    else if (me && !me.on && !b.over) tag(g, `Zurück in ${me.bk}`, area.x + area.w / 2, cy, size * 0.5, "#fff", FONT);
    else if (me && me.rc) tag(g, "Kurs auf den Hafen …", area.x + area.w / 2, cy - size * 0.9, Math.max(16, size * 0.3), "#ffe9a8", FONT);
  }
  /** Kleine Seekarte am Handy: wer hält welche Straße */
  private map(g: G, x: number, y: number, w: number, b: Snap): void {
    const { m } = this, k = w / m.w, h = m.h * k;
    this.mini ??= layer(m.w * 4, m.h * 4, (q) => { q.scale(4, 4); sea(q, m); });
    box(g, x - 2, y - 2, w + 4, h + 4, 4, "rgba(8,24,32,.8)"); g.globalAlpha = 0.85; g.drawImage(this.mini, x, y, w, h); g.globalAlpha = 1;
    for (const c of b.c) { g.fillStyle = TEAM[c[2]].color; g.fillRect(x + c[3] * k - 1, y + c[4] * k - 1, 2, 2); }
    m.towers.forEach((t, i) => { if (b.f[i + 2]) { g.fillStyle = "#10232b"; g.fillRect(x + t.x * k - 3, y + t.y * k - 3, 6, 6); g.fillStyle = TEAM[t.team].color; g.fillRect(x + t.x * k - 2, y + t.y * k - 2, 4, 4); } });
    m.harbors.forEach((t, i) => { box(g, x + t.x * k - 5, y + t.y * k - 5, 10, 10, 2, "#10232b"); box(g, x + t.x * k - 4, y + t.y * k - 4, 8, 8, 2, TEAM[i].color); });
    b.p.forEach((p, i) => { if (!p.on) return; const mine = i === this.lobby.you; disc(g, x + p.x * k, y + p.y * k, mine ? 4.5 : 3.5, mine ? "#fff" : "#10232b"); disc(g, x + p.x * k, y + p.y * k, mine ? 2.8 : 2.4, this.color(i)); });
  }

  input(c: Ctl): object {
    let { x, y } = c;
    const p = this.pos.get(this.lobby.you);
    // Am PC: Maustaste halten, das Schiff fährt zum Zeiger
    if (c.mouse?.down && !x && !y && p) { x = (c.mouse.x - this.at.ox) / this.at.s - p.x; y = (c.mouse.y - this.at.oy) / this.at.s - p.y; const l = Math.hypot(x, y); if (l < 0.8) x = y = 0; else { x /= l; y /= l; } }
    if (shop.isOpen) x = y = 0;
    const r = (v: number) => Math.round(v * 100) / 100;
    return { x: r(x), y: r(y), a: c.aEdge ? 1 : 0, b: c.bEdge ? 1 : 0 };
  }
  buttons(s: Snap) {
    const me = s.p[this.lobby?.you ?? -1];
    if (!me) return { a: "", b: "", bOn: false };
    document.querySelector("#ba")?.classList.toggle("dim", me.cd > 0 || !me.on);
    return { a: me.cd > 0 ? `${me.cd} s` : ABILITIES[HULLS[me.hl].ability].name, b: "Zum Hafen", bOn: !!me.on && !me.dk && !me.rc };
  }
  result(s: Snap, l: LobbyMsg) {
    const me = l.seats[l.you];
    return {
      title: s.win < 0 ? "Unentschieden!" : me ? (me.team === s.win ? "Ihr habt gewonnen!" : "Ihr habt verloren") : `${TEAM[s.win].name} gewinnt!`,
      text: s.win < 0 ? "Beide Flotten waren gleich stark." : s.f[1 - s.win] ? `Die Zeit ist um, ${TEAM[s.win].name} steht besser da.` : `Die Festung von ${TEAM[1 - s.win].name} ist gefallen.`,
      rows: s.p.map((p, i) => ({ i, p })).sort((x, y) => y.p.k - x.p.k || x.p.n - y.p.n).map(({ i, p }) => ({ name: `${l.seats[i]?.name ?? ""} (${HULLS[p.hl].name})`, color: this.color(i), value: `${p.k} versenkt, ${p.n}× gesunken` })),
    };
  }
}

const previews = new Map<string, HTMLCanvasElement>();
runGame<Snap>({
  id: "breitseite", title: "Breitseite", right: "buttons", view: new SeaView(),
  how: [
    "Lenk dein Schiff mit dem linken Daumen. <b>Deine Waffen schießen von selbst</b> auf alles in Reichweite.",
    "Deine Truppen segeln ständig zur gegnerischen Festung. Fahr hinter ihnen her: Türme schießen zuerst auf Truppen, dann auf dich.",
    "Versenkte Gegner bringen Gold. Oben links geht es zur <b>Werft</b>: Waffen, Ausbau und größere Rümpfe gibt es im Hafen oder während du versenkt bist.",
    "Gleiches noch einmal kaufen verbessert es bis Stufe 3. „Zum Hafen“ bringt dich nach 3 Sekunden Stillhalten heim, ein Treffer bricht ab.",
    "Sind in einer Straße alle Türme gefallen, ist die Festung angreifbar. <b>Fällt die Festung, ist die Partie gewonnen.</b> Nach gut der Hälfte der Zeit kommt Sturm auf, dann bröckeln alle Mauern.",
    "Am PC: WASD oder Maustaste halten, Leertaste für die Fähigkeit, E zum Hafen, Q für die Werft.",
  ],
  preview(option, value) {
    const m = option === "map" ? MAPS.find((q) => q.id === value) : undefined;
    if (!m) return null;
    let c = previews.get(value);
    if (!c) previews.set(value, (c = layer(200, 112, (g) => { const k = Math.max(200 / m.w, 112 / m.h); g.scale(k, k); sea(g, m); m.towers.forEach((t) => disc(g, t.x, t.y, 1.6, TEAM[t.team].color)); m.harbors.forEach((h, i) => box(g, h.x - 2.6, h.y - 3, 5.2, 6, 1, TEAM[i].color)); })));
    return c;
  },
});
