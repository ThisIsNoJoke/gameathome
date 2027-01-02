// src/games/breitseite/client/main.ts — Handy: das eigene Schiff von oben, die Kamera fährt mit. Bildschirm (?watch=1): das ganze Meer.
import { Bits, buzz, COLOR, layer, mix, mixAngle, runGame, shade, sound, tag, TEAM, type Area, type Ctl, type View } from "../../../kit/client";
import type { LobbyMsg } from "../../../kit/rooms";
import { ABILITIES, BAY, BEAST, BRANDER, CARGO, DIVED, DOCK, DRIFT, ERUPTION, GEAR, gearName, gearStats, GHOST, HULLS, isBig, KRAKEN, LAVA, LEVIATHAN, NEST, QUESTS, reachOf, TREASURE, TROOPS } from "../defs";
import { BALL, FORT, HARBOR_ID, ICE_ID, RAIDERS, SHELL, TOWER_ID, TROOP_ID, WILD, type Intro, type Snap } from "../engine";
import { laneAt, MAPS, siege, siegeStart, type SeaMap } from "../maps";
import { THEMES } from "../siege";
import { Foam, waves } from "./foam";
import { box, detail, disc, harbor, hero, kraken, mist, mount, QUEST_COLOR, questIcon, questSpot, sea, tower, troop, type G } from "./art";
import { craters, driftMark, emberFall, emberMark, floe, fogBanks, ghostShip, lavaPool, leviathan, prize, signs, streams, swirls } from "./nature";
import { FINE, TURN, wire, type BoatRow } from "../pack";
import { Helm } from "./helm";
import { GEAR_COLOR } from "./icons";
import { Shop } from "./shop";

const FONT = '"Alfa Slab One", system-ui, sans-serif';
type Pos = { x: number; y: number; d: number };
type Flight = { x: number; y: number; to: number; tx: number; ty: number; t: number; dur: number; g: number; team: number; /** Umkreis des Einschlags */ r: number };
/** So viel Meer wird rund um die Karte mitgezeichnet */
const EDGE = 5;
const NOWHERE: Pos = { x: 0, y: 0, d: 0 };
/** Angreifer im gemeinsamen Spiel */
const SEA = { name: "Die See", color: "#e0483c" };
/** Zoom am Handy: 1 = normal, kleiner zeigt mehr Meer. Bleibt für die nächste Partie gemerkt. */
const ZOOM_KEY = "breitseite-zoom", ZOOM_IN = 1.8;
const savedZoom = () => { try { return Math.max(0.1, Math.min(ZOOM_IN, Number(localStorage.getItem(ZOOM_KEY)) || 1)); } catch { return 1; } };
/** Wellen hinter den Schiffen: Jeder stellt sie im Menü für sein Gerät ein */
const WAVES: [string, number][] = [["aus", 0], ["dezent", 0.5], ["normal", 1], ["kräftig", 2]], WAVE_KEY = "breitseite-wellen";
try { waves.power = WAVES.find((w) => w[0] === localStorage.getItem(WAVE_KEY))?.[1] ?? 1; } catch { /* privater Modus */ }
const waveOption = {
  label: () => `Wellen: ${WAVES.find((w) => w[1] === waves.power)![0]}`,
  next: () => { const w = WAVES[(WAVES.findIndex((q) => q[1] === waves.power) + 1) % WAVES.length]; waves.power = w[1]; try { localStorage.setItem(WAVE_KEY, w[0]); } catch { /* privater Modus */ } },
};
const shop = new Shop((m) => (window as any).kit?.send(m));

class SeaView implements View<Snap> {
  private m: SeaMap = MAPS[0]; private lobby!: LobbyMsg;
  private ground: HTMLCanvasElement | null = null; private size = 0; private mini: HTMLCanvasElement | null = null;
  private pos = new Map<number, Pos>(); private before = new Map<number, number[]>(); private after = new Map<number, number[]>();
  private flights: Flight[] = []; private wake = new Bits(); private foam = new Foam(); /** Läuft je Schiff mit der Fahrt */ private phase = new Map<number, number>(); private smoke = new Bits(); private bits = new Bits();
  private rings: { x: number; y: number; r: number; left: number; life: number; c: string }[] = [];
  private arcs: { a: number[]; left: number }[] = [];
  private pops: { x: number; y: number; text: string; left: number; color: string; size: number }[] = [];
  private news: { text: string; left: number; color: string }[] = [];
  private aims = new Map<number, number[]>(); private kicks = new Map<number, number[]>();
  private clock = 0; private shake = 0; private cam = { x: 0, y: 0, set: false }; private at = { ox: 0, oy: 0, s: 1 }; private heard: Record<string, number> = {};
  private puff = 0; private boats: number[][] = []; private rows: BoatRow[] | null = null; /** Takte: gezeigter Stand, der davor, Beginn und Dauer der Truppenbewegung */ private n = 0; private was = 0; private from = 0; private span = 2; private rowsAt = 0; private helm: Helm | null = null; private storm = false;
  private together = false; private embers: { x: number; y: number; left: number; life: number }[] = []; private lava: { x: number; y: number; left: number }[] = []; /** Treibeis, das sich ankündigt: Nummer der Scholle */ private drift: { k: number; left: number }[] = []; private heat = 0; /** Kleine Strudel sind schon einmal erklärt */ private warned = false;

  private zoom = savedZoom(); private scale = 0; private base = 25; private fit = 8; private chart = { x: 0, y: 0, w: 0, h: 0 };

  /** Näher heran oder weiter weg, höchstens bis das ganze Meer zu sehen ist */
  zoomBy(f: number): void {
    this.zoom = Math.max(this.fit / this.base, Math.min(ZOOM_IN, Math.max(this.zoom, this.fit / this.base) * f));
    try { localStorage.setItem(ZOOM_KEY, this.zoom.toFixed(3)); } catch { /* privater Modus */ }
  }
  /** Tipp auf die kleine Seekarte: ganzes Meer */
  tap(x: number, y: number): void { const c = this.chart; if (c.w && x > c.x && x < c.x + c.w && y > c.y && y < c.y + c.h) this.zoomBy(0.01); }
  /** Name und Farbe eines Teams, im gemeinsamen Spiel ist Team 1 die See */
  private side(team: number): { name: string; color: string } { return this.together && team === RAIDERS ? SEA : TEAM[team]; }
  /** Farbe der Truppen, Neutrale sind dunkel */
  private flag(team: number): string { return this.side(team)?.color ?? "#4a4156"; }
  private gone(team: number, b: Snap): boolean { return !b.f[team]; }
  start(i: Intro, l: LobbyMsg): void {
    this.m = MAPS.find((q) => q.id === i.map) ?? MAPS[0]; this.together = !!i.siege; if (this.together) this.m = siege(this.m);
    this.embers = []; this.lava = []; this.drift = []; this.heat = 0; this.lobby = l; this.ground = this.mini = null; this.cam.set = false; this.scale = 0; this.storm = false;
    this.flights = []; this.rings = []; this.arcs = []; this.pops = []; this.news = []; this.wake.list = []; this.foam.clear(); this.phase.clear(); this.smoke.list = []; this.bits.list = [];
    this.boats = []; this.rows = null; this.n = this.was = this.from = this.rowsAt = 0; this.span = 2; this.helm = new Helm(this.m); this.pos.clear(); this.before.clear(); this.after.clear(); this.aims.clear(); this.kicks.clear();
    shop.hide(); shop.yard(this.m.w, this.m.h, () => layer(this.m.w * 5, this.m.h * 5, (q) => { q.scale(5, 5); sea(q, this.m); }).toDataURL()); this.warned = false;
    document.querySelector("#right")?.classList.add("two");
  }
  private team(i: number): number { return this.lobby.seats[i]?.team ?? 0; }
  /** Name am Schiff. Wer die Verbindung verloren hat, den vertritt der Computer, und das sollen alle sehen */
  private called(i: number): string { const s = this.lobby.seats[i]; return s ? (s.on ? s.name : `${s.name} (weg)`) : ""; }
  private color(i: number): string { return TEAM[this.team(i)].color; }
  /** Schaut dieser Turm oder diese Festung nach links? */
  private west(p: { x: number }): boolean { return p.x > this.m.w / 2; }
  private place(id: number): Pos {
    if (id >= TROOP_ID || id < HARBOR_ID) return this.pos.get(id) ?? NOWHERE;
    const p = id >= ICE_ID ? this.m.ice[id - ICE_ID] : id < TOWER_ID ? this.m.harbors[id - HARBOR_ID] : this.m.towers[id - TOWER_ID];
    return p ? { x: p.x, y: p.y, d: 0 } : NOWHERE;
  }
  /** Am Handy nur, was in der Nähe passiert, und nie dasselbe Geräusch im selben Moment */
  private hear(key: string, x: number, y: number, play: (v: number) => void, gap = 0.07): void {
    const you = this.lobby.you, me = this.pos.get(you), v = you < 0 || !me ? 0.55 : Math.max(0, 1 - Math.hypot(me.x - x, me.y - y) / 17);
    if (v < 0.08 || this.clock - (this.heard[key] ?? -9) < gap) return;
    this.heard[key] = this.clock; play(v);
  }

  snap(s: Snap, l: LobbyMsg, n: number): void {
    this.lobby = l;
    this.was = this.n || n - 1; this.n = n;
    // Truppen kommen nur in jedem zweiten Takt und brauchen deshalb zwei Takte von Ort zu Ort, nach ausgelassenen Ständen länger
    if (s.c !== this.rows) {
      this.rows = s.c; this.span = Math.max(2, Math.min(20, n - (this.rowsAt || n))); this.rowsAt = n; this.from = this.was;
      this.boats = s.c.map(([id, kind, team, x, y, d, hp]) => [id, kind, team, x / FINE, y / FINE, d / TURN, hp]);
      this.before = this.after; this.after = new Map(this.boats.map((c) => [c[0], c]));
    }
    s.p.forEach((p, i) => { if (!this.pos.has(i)) this.pos.set(i, { x: p.x, y: p.y, d: p.d }); });
    for (const c of this.boats) if (!this.pos.has(c[0])) this.pos.set(c[0], { x: c[3], y: c[4], d: c[5] });
    for (const id of this.pos.keys()) if (id >= TROOP_ID && !this.after.has(id) && !this.before.has(id)) this.pos.delete(id);
    const you = l.you, say = (text: string, color: string) => { if (this.news.some((q) => q.text === text && q.left > 3)) return; this.news.push({ text, left: 4, color }); if (this.news.length > 3) this.news.shift(); };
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
        this.flights.push({ x, y, to: m, tx: to.x, ty: to.y, t: 0, dur: Math.max(0.05, Number(e[4])), g, r: (n < HARBOR_ID && s.p[n].sl[slot] !== undefined ? gearStats(Math.floor(s.p[n].sl[slot] / 10), s.p[n].sl[slot] % 10).gun?.splash : undefined) ?? (g === SHELL ? 1.2 : g === FORT ? 1 : 0), team: n < HARBOR_ID ? this.team(n) : n < TOWER_ID ? n - HARBOR_ID : n < TROOP_ID ? this.m.towers[n - TOWER_ID].team : this.after.get(n)?.[2] ?? 0 });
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
        const x = m, y = Number(e[3]), kind = Number(e[4]), big = kind === 2 || kind === TREASURE || isBig(kind);
        if (kind >= GHOST) { for (let q = 0; q < 5; q++) this.blast(x + (Math.random() - 0.5) * 4, y + (Math.random() - 0.5) * 4, 3); this.shake = Math.max(this.shake, 0.8); sound("noise", 600, 35, 1.4, 0.5); say(`${TROOPS[kind].name} versenkt!`, "#ffe08a"); if (you >= 0) buzz([40, 40, 120]); }
        else if (kind === TREASURE) { this.bits.burst(x, y, 30, 6, ["#ffd34d", "#fff2b0"], 0.24, 1.2); say("Goldschiff versenkt: Beute für alle!", "#ffd977"); }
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
        sound("noise", 700, 40, 1.1, 0.5); say(`${this.side(m).name} zerstört einen Turm`, this.side(m).color);
      } else if (k === "gold") { if (n === you) { const p = this.place(n); this.pops.push({ x: p.x + (Math.random() - 0.5), y: p.y - 1.4, text: `+${m}`, left: 1, color: "#ffd977", size: m > 100 ? 1.6 : 1 }); if (m > 100) sound("square", 660, 1320, 0.16, 0.06); } }
      else if (k === "loot") { const p = this.place(n); this.pops.push({ x: p.x, y: p.y - 2, text: m === 2 ? "Strudelgold!" : m ? "Repariert" : "Treibgut", left: 1.3, color: m === 1 ? "#9ff0a8" : "#ffd977", size: m === 2 ? 1.5 : 1.1 }); if (m === 2) say(`${l.seats[n]?.name} holt das Strudelgold`, this.color(n)); if (n === you) { buzz(20); sound("square", 500, 1100, 0.14, 0.08); } }
      else if (k === "use") {
        const p = this.place(n), ab = HULLS[s.p[n].hl].ability;
        if (ab === "welle") { this.rings.push({ x: p.x, y: p.y, r: 6.5, left: 0.7, life: 0.7, c: "#e6fbff" }, { x: p.x, y: p.y, r: 5, left: 0.55, life: 0.55, c: "#8fe0ff" }); this.wake.burst(p.x, p.y, 40, 9, ["#e9fbf7", "#a6e3e0"], 0.5, 0.9, 1.5); }
        else if (ab === "heilung" || ab === "befehl") this.rings.push({ x: p.x, y: p.y, r: 9, left: 0.7, life: 0.7, c: ab === "heilung" ? "#7be06a" : "#ffb52e" });
        else this.rings.push({ x: p.x, y: p.y, r: 2.6, left: 0.4, life: 0.4, c: ab === "salve" ? "#ffb52e" : "#fff" });
        this.pops.push({ x: p.x, y: p.y - 3, text: ABILITIES[ab].name, left: 1.2, color: "#fff", size: 1 });
        this.hear("use", p.x, p.y, (v) => (ab === "welle" ? sound("noise", 500, 1600, 0.6, 0.35 * v) : sound("sawtooth", 220, 520, 0.25, 0.1 * v)));
        if (n === you) buzz(35);
      } else if (k === "spawn") { this.pos.delete(n); this.pos.set(n, { x: s.p[n].x, y: s.p[n].y, d: s.p[n].d }); if (n === you) this.cam.set = false; }
      else if (k === "no") { if (n === you) shop.say(String(e[2])); }
      else if (k === "buy") { if (n === you) shop.say(`${gearName(m, Number(e[3]))} eingebaut`, true); }
      else if (k === "hull") { const p = this.place(n); this.rings.push({ x: p.x, y: p.y, r: 3, left: 0.6, life: 0.6, c: "#ffd977" }); if (n === you) shop.say(`${HULLS[m].name} vom Stapel gelaufen`, true); }
      else if (k === "sell") { if (n === you) shop.say("Verkauft", true); }
      else if (k === "quest") { const p = this.m.bays[n], me = this.pos.get(you); if (me && Math.hypot(me.x - p.x, me.y - p.y) < 40) say(`${QUESTS[m].name}: ${QUESTS[m].text}`, QUEST_COLOR[m]); }
      else if (k === "done") {
        const p = this.m.bays[n], team = Number(e[3]);
        this.rings.push({ x: p.x, y: p.y, r: 5, left: 0.8, life: 0.8, c: QUEST_COLOR[m] }); this.bits.burst(p.x, p.y, 26, 6, [QUEST_COLOR[m], "#fff"], 0.26, 1);
        say(`${TEAM[team].name} ${QUESTS[m].done}`, TEAM[team].color); [523, 659, 880].forEach((f, i) => this.hear("done" + i, p.x, p.y, (v) => sound("square", f, f, 0.18, 0.08 * v, i * 0.09), 0.3));
      } else if (k === "cargo") { if (n === you) { say("Fracht an Bord! Bring sie zur markierten Bucht", QUEST_COLOR[CARGO]); buzz([20, 30, 20]); } }
      else if (k === "lost") { if (n === you) say("Die Fracht ist verloren", "#ffb3a3"); }
      else if (k === "storm") { this.storm = true; say("Sturm zieht auf: Mauern bröckeln, Festungen sind offen", "#ffe08a"); sound("noise", 300, 900, 1.6, 0.35); }
      else if (k === "fall") {
        const h = this.m.harbors[n]; for (let q = 0; q < 6; q++) this.blast(h.x + (Math.random() - 0.5) * 5, h.y + (Math.random() - 0.5) * 5, 4);
        sound("noise", 500, 30, 1.6, 0.5); say(`${this.side(m).name} versenkt die Festung von ${TEAM[n].name}`, this.side(m).color);
        if (you >= 0 && this.team(you) === n) { shop.toggle(false); buzz([80, 60, 160]); }
      }
      // Eigene Regeln der Karten
      else if (k === "crack") { const p = this.m.ice[n]; this.bits.burst(p.x, p.y, 26, 6, ["#eef8fb", "#9fd0e2", "#fff"], 0.4, 1); this.rings.push({ x: p.x, y: p.y, r: p.r * 1.4, left: 0.5, life: 0.5, c: "#eef8fb" }); this.hear("crack", p.x, p.y, (v) => { sound("noise", 3200, 300, 0.4, 0.4 * v); sound("triangle", 700, 90, 0.25, 0.2 * v); }); }
      else if (k === "prize") say("Im Auge des Mahlstroms liegt Gold", "#ffd977");
      else if (k === "eddy") { if (this.m.eddies.length && !this.warned) { this.warned = true; say("Kleine Strudel tauchen auf, im Auge treibt Gold", "#a9e6f0"); } this.hear("eddy", n, m, (v) => sound("noise", 260, 900, 1.1, 0.25 * v)); }
      else if (k === "tower") { const p = this.place(m), level = Number(e[3]), mates = you < 0 || this.team(n) === this.team(you); this.rings.push({ x: p.x, y: p.y, r: 3.4, left: 0.8, life: 0.8, c: "#ffd977" }); this.bits.burst(p.x, p.y, 14, 4, ["#ffd977", "#cfccbd"], 0.24, 0.8); if (n === you) shop.say(`Turm auf Stufe ${level} ausgebaut`, true); else if (mates) say(`${l.seats[n]?.name} baut einen Turm aus (Stufe ${level})`, this.color(n)); }
      else if (k === "tide") { say("Die Strömung dreht", "#a9e6f0"); if (you < 0 || this.m.streams.length) sound("noise", 300, 1100, 1.2, 0.12); }
      else if (k === "fire") { this.heat = 1; this.shake = Math.max(this.shake, 0.5); say("Der Vulkan bricht aus! Raus aus den roten Kreisen, die Lava brennt weiter", "#ff9a5c"); sound("noise", 160, 50, 1.8, 0.5); const q = this.m.craters[0]; if (q) this.bits.burst(q.x, q.y, 40, 9, ["#ff8126", "#ffd76a", "#c43d12"], 0.4, 1.4); }
      else if (k === "glut") {
        this.embers.push({ x: n, y: m, left: Number(e[3]), life: Number(e[3]) });
        const q = this.m.craters[0]; if (q) { this.heat = Math.max(this.heat, 0.45); this.bits.burst(q.x, q.y, 6, 5, ["#ff8126", "#ffd76a", "#c43d12"], 0.3, 0.9); this.hear("spit", q.x, q.y, (v) => sound("noise", 220, 90, 0.5, 0.3 * v), 0.4); }
      }
      else if (k === "drift") { if (!this.drift.length) { const q = this.m.ice[n]; say("Treibeis legt sich quer über eine Fahrrinne", "#cfeffa"); this.hear("drift", q.x, q.y, (v) => sound("noise", 1800, 500, 1.2, 0.2 * v)); } this.drift.push({ k: n, left: m }); }
      // Gegen die See
      else if (k === "wave") { const q = THEMES[m]; const c = m >= 6 ? "#ffb3a3" : "#ffe08a"; if (you < 0) say(`Welle ${n}: ${q.name}, ${q.text}`, c); else { say(`Welle ${n}: ${q.name}`, c); say(q.text[0].toUpperCase() + q.text.slice(1), c); } [196, 262, 196].forEach((f, i) => sound("sawtooth", f, f, 0.24, 0.06, i * 0.16)); if (m >= 6 && you >= 0) buzz([60, 60, 60]); }
      else if (k === "clear") { say(`Welle ${n} geschafft. Türme repariert, Gold für alle`, "#a5f0ae"); [523, 784].forEach((f, i) => sound("square", f, f, 0.16, 0.06, i * 0.1)); }
      else if (k === "built") { const p = this.place(n); this.rings.push({ x: p.x, y: p.y, r: 3, left: 0.7, life: 0.7, c: "#a5f0ae" }); say("Gefallene Türme stehen wieder", "#a5f0ae"); }
      else if (k === "away") say("Das Goldschiff ist entkommen", "#ffb3a3");
      else if (k === "boom") { this.blast(n, m, 2.2); this.hear("boom", n, m, (v) => sound("noise", 900, 50, 0.5, 0.45 * v)); }
      else if (k === "mend") { const p = this.place(n); this.rings.push({ x: p.x, y: p.y, r: 5, left: 0.6, life: 0.6, c: "#7be06a" }); }
      else if (k === "call") { const p = this.place(n); this.rings.push({ x: p.x, y: p.y, r: 4, left: 0.9, life: 0.9, c: "#82ffd6" }); this.hear("call", p.x, p.y, (v) => sound("sine", 420, 180, 0.9, 0.2 * v)); }
      else if (k === "dive") { const p = this.place(n); this.wake.burst(p.x, p.y, 24, 5, ["#e9fbf7", "#a6e3e0"], 0.4, 0.8, 1.5); this.hear("dive", p.x, p.y, (v) => sound("noise", 900, 120, 0.7, 0.3 * v)); }
      else if (k === "rise") { const x = m, y = Number(e[3]); this.rings.push({ x, y, r: 6.3, left: 0.8, life: 0.8, c: "#e6fbff" }, { x, y, r: 4.6, left: 0.6, life: 0.6, c: "#8fe0ff" }); this.wake.burst(x, y, 44, 9, ["#e9fbf7", "#a6e3e0"], 0.5, 0.9, 1.5); this.shake = Math.max(this.shake, 0.5); this.hear("rise", x, y, (v) => { sound("noise", 300, 1500, 0.6, 0.4 * v); sound("sawtooth", 90, 60, 0.8, 0.2 * v); }); }
      else if (k === "win") { shop.toggle(false); [392, 523, 659, 784].forEach((f, i) => sound("square", f, f, 0.22, 0.08, i * 0.13)); }
    }
    const me = s.p[you];
    if (me && !s.over && !this.gone(this.team(you), s)) shop.update(me, this.m.towers.flatMap((t, k) => (t.team === this.team(you) ? [{ k, x: t.x, y: t.y, hp: s.f[k + this.m.harbors.length], level: s.tl[k] }] : [])), this.color(you)); else shop.hide();
    document.body.classList.toggle("sailing", !!me && !s.over);
  }
  private blast(x: number, y: number, r: number): void {
    this.bits.burst(x, y, Math.round(8 + r * 5), 3 + r * 1.6, ["#fff2b0", "#ffb52e", "#ff6a2e"], 0.2 + r * 0.06, 0.5);
    this.smoke.burst(x, y, Math.round(3 + r * 2), 1.4, ["rgba(60,58,56,.6)", "rgba(125,120,114,.5)"], 0.5 + r * 0.25, 1.2);
    this.rings.push({ x, y, r: r * 1.2, left: 0.35, life: 0.35, c: "#fff2c0" });
  }
  private impact(f: Flight): void {
    const solid = f.to < TROOP_ID && f.to >= HARBOR_ID, r = f.r;
    if (r && f.g === 3) { this.bits.burst(f.tx, f.ty, 14, 4, ["#dff6ff", "#8fe0ff"], 0.24, 0.5); this.rings.push({ x: f.tx, y: f.ty, r, left: 0.35, life: 0.35, c: "#8fe0ff" }); }
    else if (r) { this.blast(f.tx, f.ty, r); if (f.g === 2) for (let k = 0; k < 5; k++) this.bits.burst(f.tx + (Math.random() - 0.5) * r * 1.6, f.ty + (Math.random() - 0.5) * r * 1.6, 3, 1, ["#ff7a3c", "#ffd36b"], 0.35, 0.8); this.hear("boom", f.tx, f.ty, (v) => sound("noise", 700, 60, 0.3, 0.25 * v), 0.12); }
    else if (f.g === 3) this.bits.burst(f.tx, f.ty, 7, 3, ["#dff6ff", "#8fe0ff"], 0.2, 0.4);
    else this.bits.burst(f.tx, f.ty, 4, 3.4, solid ? ["#cfccbd", "#fff"] : ["#ffd9a0", "#a9794a", "#e9fbf7"], 0.16, 0.35);
  }

  draw(g: G, area: Area, a: Snap, b: Snap, t: number, dt: number): void {
    // Offene Werft: Das Spiel rückt in den freien Teil daneben, sonst läge das eigene Schiff darunter
    const full = area, dock = document.body.classList.contains("shopping") ? document.querySelector<HTMLElement>("#shop")!.offsetWidth : 0;
    if (dock && area.w - dock >= 240) area = { ...area, x: area.x + dock, w: area.w - dock };
    this.clock += dt;
    const { m } = this, l = this.lobby, me = b.p[l.you], ratio = Math.min(2, devicePixelRatio || 1);
    // Orte zwischen zwei Ständen
    b.p.forEach((p, i) => { const o = a.p[i] ?? p, far = Math.hypot(o.x - p.x, o.y - p.y) > 2.5, q = this.pos.get(i)!; q.x = far ? p.x : mix(o.x, p.x, t); q.y = far ? p.y : mix(o.y, p.y, t); q.d = mixAngle(o.d, p.d, t); });
    const bt = Math.max(0, Math.min(1.1, (mix(this.was, this.n, t) - this.from) / this.span));
    for (const c of this.boats) { const o = this.before.get(c[0]) ?? c, q = this.pos.get(c[0]); if (q) { q.x = mix(o[3], c[3], bt); q.y = mix(o[4], c[4], bt); q.d = mixAngle(o[5], c[5], bt); } }

    // Das eigene Schiff folgt dem Daumen sofort, alle anderen sind einen Augenblick alt
    const fix = me?.on && !b.over && b.tm >= 0 ? this.helm?.at(performance.now(), dt) : null;
    if (fix) { Object.assign(this.pos.get(l.you)!, fix); if (this.helm!.jumped) { this.helm!.jumped = false; this.cam.set = false; } }

    // Kamera: am Handy fährt sie mit dem eigenen Schiff, sonst passt das ganze Meer aufs Bild
    const own = l.you >= 0 && !!me, top = own ? 0 : 40, foot = own ? 0 : this.fleetSize(area, b).h;
    let s = Math.min(area.w / m.w, (area.h - top - foot) / m.h), ox = area.x + (area.w - m.w * s) / 2, oy = area.y + top + (area.h - top - foot - m.h * s) / 2;
    if (own) {
      this.base = Math.max(17, Math.min(42, Math.sqrt(full.w * full.h) / 18.5)); this.fit = Math.min(this.base, full.w / m.w, full.h / m.h);
      // Wer ausgeschieden ist, sieht das ganze Meer
      const want = this.gone(this.team(l.you), b) ? this.fit : Math.max(this.fit, this.base * this.zoom);
      this.scale = this.scale ? this.scale + (want - this.scale) * (1 - Math.exp(-dt * 10)) : want;
      s = this.scale;
      const p = this.pos.get(l.you)!, lead = me.on ? 1.6 : 0, wx = p.x + Math.cos(p.d) * lead, wy = p.y + Math.sin(p.d) * lead, vw = area.w / s, vh = area.h / s;
      const clampTo = (v: number, view: number, whole: number) => { const rim = Math.min(3, (whole - view) / 4); return rim <= 0 ? whole / 2 : Math.max(view / 2 - rim, Math.min(whole + rim - view / 2, v)); }; // Rand wird schmaler, je mehr zu sehen ist
      const cx = clampTo(wx, vw, m.w), cy = clampTo(wy, vh, m.h), k = this.cam.set ? 1 - Math.exp(-dt * 6) : 1;
      this.cam.x += (cx - this.cam.x) * k; this.cam.y += (cy - this.cam.y) * k; this.cam.set = true;
      ox = area.x + area.w / 2 - this.cam.x * s; oy = area.y + area.h / 2 - this.cam.y * s;
    }
    this.at = { ox, oy, s }; detail(s * ratio);
    const px = Math.min(26, Math.ceil((own ? this.base : s) * ratio)); // Zoomen malt den Hintergrund nicht neu
    if (this.size !== px) { this.ground = null; this.size = px; }
    this.ground ??= layer(Math.round((m.w + EDGE * 2) * px), Math.round((m.h + EDGE * 2) * px), (q) => { q.scale(px, px); q.translate(EDGE, EDGE); sea(q, m); });
    const x0 = (area.x - ox) / s - 3, y0 = (area.y - oy) / s - 3, x1 = (area.x + area.w - ox) / s + 3, y1 = (area.y + area.h - oy) / s + 3, inside = (p: Pos) => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1;

    this.shake = Math.max(0, this.shake - dt * 2.2);
    const q = this.shake * this.shake * 0.25;
    g.save(); g.beginPath(); g.rect(area.x, area.y, area.w, area.h); g.clip();
    g.fillStyle = "#123c4c"; g.fillRect(area.x, area.y, area.w, area.h);
    g.translate(ox, oy); g.scale(s, s); g.translate(Math.sin(this.clock * 73) * q, Math.cos(this.clock * 89) * q);
    g.drawImage(this.ground, -EDGE, -EDGE, m.w + EDGE * 2, m.h + EDGE * 2);
    // Glitzern auf den Wellen
    g.strokeStyle = this.storm ? "rgba(230,250,250,.34)" : "rgba(215,248,244,.22)"; g.lineWidth = 0.07; g.beginPath();
    for (let k = 0; k < m.w * 2.2; k++) { const wx = (k * 37.7 + this.clock * (this.storm ? 1.6 : 0.5)) % m.w, wy = (k * 23.3 + Math.sin(k) * 7 + m.h) % m.h, z = Math.sin(this.clock * 1.4 + k * 1.7); if (z < 0 || wx < x0 || wx > x1 || wy < y0 || wy > y1) continue; g.moveTo(wx - z * 0.6, wy); g.quadraticCurveTo(wx, wy - z * 0.24, wx + z * 0.6, wy); }
    g.stroke();
    swirls(g, [...m.swirls, ...b.wh.map(([, x, y, r]) => ({ x, y, r }))], this.clock); if (m.streams.length) streams(g, m, this.clock, b.td ?? 0);
    this.heat = Math.max(0, this.heat - dt * 0.35); craters(g, m, this.clock, this.heat);
    if (m.craters.length && Math.random() < dt * (3 + this.heat * 20)) { const q = m.craters[0]; this.smoke.burst(q.x + (Math.random() - 0.5) * 2, q.y - 0.6, 1, 1.2, ["rgba(52,46,46,.45)", "rgba(96,84,80,.4)"], 0.55 + this.heat * 0.5, 2.2); }
    // Woher die nächste Welle kommt
    if (b.w && b.w[2] >= 0) for (const k of b.w.slice(3)) { const l = m.lanes[k], s = siegeStart(l), p = laneAt(l, s), q = laneAt(l, s - 3), a = Math.atan2(q.y - p.y, q.x - p.x); g.save(); g.translate(p.x, p.y); g.rotate(a); g.strokeStyle = SEA.color; g.lineWidth = 0.34; g.lineCap = g.lineJoin = "round"; for (let n = 0; n < 3; n++) { g.globalAlpha = 0.25 + 0.6 * Math.max(0, Math.sin(this.clock * 4 - n * 0.9)); g.beginPath(); g.moveTo(n * 1.1 - 1.6, -1); g.lineTo(n * 1.1 - 0.7, 0); g.lineTo(n * 1.1 - 1.6, 1); g.stroke(); } g.restore(); }
    // Hafenbereich und Reichweite
    if (own) { const h = m.harbors[this.team(l.you)]; g.strokeStyle = me.dk ? "rgba(255,240,190,.55)" : "rgba(255,240,190,.28)"; g.lineWidth = 0.09; g.setLineDash([0.5, 0.6]); g.beginPath(); g.arc(h.x, h.y, DOCK, 0, 7); g.stroke(); g.setLineDash([]); }
    // Kielwasser
    if ((this.puff += dt) > 0.07) {
      this.puff = 0;
      b.p.forEach((p, i) => { const o = a.p[i] ?? p, v = Math.hypot(p.x - o.x, p.y - o.y), w = this.pos.get(i)!; if (!p.on || !inside(w)) return; if (v > 0.08) this.foam.ship(i, p.hl, HULLS[p.hl].len, w, this.phase.get(i) ?? 0, !!p.ac); if (p.hp < p.mx * 0.35) { this.smoke.burst(w.x, w.y, 1, 0.8, ["rgba(50,48,46,.55)"], 0.7, 1.1); this.bits.burst(w.x, w.y, 1, 0.8, ["#ff9a3c", "#ffd36b"], 0.26, 0.4); } });
      for (const c of this.boats) { const w = this.pos.get(c[0]), o = this.before.get(c[0]); if (w && o && inside(w) && Math.hypot(c[3] - o[3], c[4] - o[4]) > 0.05) this.foam.boat(w); }
    }
    this.foam.draw(g, dt); this.wake.draw(g, dt);
    // Buchten mit Nebenaufträgen
    for (const [k, kind, team, pct, carrier] of b.q) {
      const p = m.bays[k];
      if (carrier >= 0 || !inside({ ...p, d: 0 })) continue;
      g.save(); g.translate(p.x, p.y); g.strokeStyle = QUEST_COLOR[kind]; g.globalAlpha = 0.5 + 0.2 * Math.sin(this.clock * 3); g.lineWidth = 0.1; g.setLineDash([0.6, 0.45]); g.lineDashOffset = this.clock * 0.5; g.beginPath(); g.arc(0, 0, BAY, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      questSpot(g, kind, this.clock);
      if (pct > 0) { g.strokeStyle = "rgba(8,24,32,.7)"; g.lineWidth = 0.5; g.beginPath(); g.arc(0, 0, BAY - 0.5, 0, 7); g.stroke(); g.strokeStyle = this.flag(team); g.lineWidth = 0.32; g.beginPath(); g.arc(0, 0, BAY - 0.5, -1.57, -1.57 + (pct / 100) * 6.283); g.stroke(); }
      g.restore();
    }
    b.p.forEach((p, i) => { if (p.cg < 0 || (own && i !== l.you)) return; const q = m.bays[p.cg]; g.save(); g.translate(q.x, q.y); g.strokeStyle = this.color(i); g.lineWidth = 0.2; const r = BAY - 0.6 + Math.sin(this.clock * 4) * 0.3; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.scale(1.6, 1.6); questIcon(g, CARGO, QUEST_COLOR[CARGO]); g.restore(); });
    for (const f of b.l) { if (f[3] === 2) { prize(g, f[1], f[2], this.clock); continue; } const y = f[2] + Math.sin(this.clock * 2 + f[1]) * 0.12; g.save(); g.translate(f[1], y); g.rotate(Math.sin(this.clock * 1.3) * 0.14); disc(g, 0, 0, 1, f[3] ? "rgba(140,240,160,.25)" : "rgba(255,217,119,.28)"); box(g, -0.55, -0.42, 1.1, 0.84, 0.1, "#5b3a20"); box(g, -0.5, -0.38, 1, 0.7, 0.08, "#b8814a"); if (f[3]) { g.fillStyle = "#e8523f"; g.fillRect(-0.09, -0.27, 0.18, 0.5); g.fillRect(-0.25, -0.11, 0.5, 0.18); } else disc(g, 0, -0.02, 0.2, "#ffd34d"); g.restore(); }

    const fade = (list?: number[]) => list?.forEach((v, k) => { list[k] = Math.max(0, v - dt * 6); });
    this.kicks.forEach(fade);
    b.i?.forEach((v, k) => { const q = m.ice[k]; if (v && q.x > x0 - q.r && q.x < x1 + q.r && q.y > y0 - q.r && q.y < y1 + q.r) floe(g, q.x, q.y, q.r, v, k); });
    for (const q of this.drift) { q.left -= dt; const o = m.ice[q.k]; if (q.left > 0) driftMark(g, o.x, o.y, o.r, 1 - q.left / DRIFT.warn, q.k, this.clock); }
    this.drift = this.drift.filter((q) => q.left > 0);
    for (const q of this.lava) { q.left -= dt; if (q.left > 0) lavaPool(g, q.x, q.y, LAVA.r, q.left, LAVA.lasts, this.clock); if (Math.random() < dt * 3) this.smoke.burst(q.x + (Math.random() - 0.5) * 2, q.y - 0.3, 1, 0.9, ["rgba(225,232,232,.35)", "rgba(70,62,60,.35)"], 0.45, 1.3); }
    this.lava = this.lava.filter((q) => q.left > 0);
    for (const q of this.embers) if (q.left > 0) emberMark(g, q.x, q.y, ERUPTION.r, q.left, q.life, this.clock);
    m.harbors.forEach((h, k) => h.x > x0 - 4 && h.x < x1 + 4 && h.y > y0 - 4 && h.y < y1 + 4 && harbor(g, h.x, h.y, Number(this.west(h)), this.gone(k, b) ? "#6f6d68" : TEAM[k].color, !!b.o[k] || this.gone(k, b), this.clock));
    if (Math.random() < dt * 5) m.harbors.forEach((h, k) => { if (this.gone(k, b)) this.smoke.burst(h.x + (Math.random() - 0.5) * 4, h.y + (Math.random() - 0.5) * 4, 1, 0.9, ["rgba(45,43,42,.55)"], 1.6, 2.2); });
    m.towers.forEach((w, k) => inside({ ...w, d: 0 }) && tower(g, w.x, w.y, TEAM[w.team].color, b.f[k + m.harbors.length], this.aims.get(TOWER_ID + k)?.[0] ?? (this.west(w) ? Math.PI : 0), this.kicks.get(TOWER_ID + k)?.[0] ?? 0, b.tl[k]));
    for (const c of this.boats) { const w = this.pos.get(c[0]); if (!w || !inside(w)) continue; g.save(); g.translate(w.x, w.y); if (c[1] === KRAKEN) kraken(g, this.clock); else if (c[1] === GHOST) ghostShip(g, w.d, this.clock); else if (c[1] === LEVIATHAN || c[1] === DIVED) leviathan(g, w.d, this.clock, c[1] === DIVED); else troop(g, c[1], this.flag(c[2]), w.d); g.restore(); }
    if (own && me.on) {
      const w = this.pos.get(l.you)!, reach = reachOf(me.sl);
      g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 0.06; g.beginPath(); g.arc(w.x, w.y, reach, 0, 7); g.stroke();
      g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 0.08; g.setLineDash([0.4, 0.3]); g.lineDashOffset = -this.clock * 0.6; g.beginPath(); g.arc(w.x, w.y, HULLS[me.hl].len * 0.66, 0, 7); g.stroke(); g.setLineDash([]);
    }
    b.p.forEach((p, i) => {
      const w = this.pos.get(i)!, o = a.p[i] ?? p;
      if (!p.on || !inside(w)) return;
      const speed = Math.hypot(p.x - o.x, p.y - o.y) * 20, phase = (this.phase.get(i) ?? i) + dt * (0.9 + speed * 0.9);
      this.phase.set(i, phase); g.save(); g.translate(w.x, w.y);
      if (p.fg) g.globalAlpha = own && this.team(i) !== this.team(l.you) ? 0.22 : 0.6; // im Nebel versteckt
      if (p.rc) { g.strokeStyle = "#ffe9a8"; g.lineWidth = 0.18; g.beginPath(); g.arc(0, 0, HULLS[p.hl].len * 0.8, -1.57, -1.57 + (1 - p.rc / 3) * 6.28); g.stroke(); }
      hero(g, { hull: p.hl, sl: p.sl, color: this.color(i), own: COLOR[l.seats[i]?.color ?? 0], dir: w.d, aims: this.aims.get(i) ?? [], kicks: this.kicks.get(i) ?? [], speed, phase, iron: !!p.ac && HULLS[p.hl].ability === "eisen", frozen: !!p.sw }, this.clock);
      if (p.cg >= 0) { g.translate(0, 1.6); disc(g, 0, 0, 0.62, "rgba(8,24,32,.75)"); questIcon(g, CARGO, QUEST_COLOR[CARGO]); }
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
      const c = f.g < GEAR.length ? GEAR_COLOR[f.g] : shade(this.flag(f.team), 0.35), r = f.g === FORT ? 0.3 : f.g === 4 ? 0.28 : f.g === BALL ? 0.14 : 0.2;
      g.strokeStyle = c; g.globalAlpha = 0.4; g.lineWidth = r * 1.4; g.lineCap = "round"; g.beginPath(); g.moveTo(x - Math.cos(ang) * 0.7, y - Math.sin(ang) * 0.7); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1;
      disc(g, x, y - high * 0.6, (r + 0.05) * (1 + high * 0.6), "#1c2124"); disc(g, x, y - high * 0.6, r * (1 + high * 0.6), c);
    }
    this.flights = this.flights.filter((f) => f.t < f.dur);
    for (const z of this.arcs) { z.left -= dt; this.bolt(g, z.a[0], z.a[1], z.a[2], z.a[3], z.left / 0.18); }
    this.arcs = this.arcs.filter((z) => z.left > 0);
    mist(g, m, this.clock); fogBanks(g, m, this.clock);
    for (const q of this.embers) { q.left -= dt; if (q.left > 0) emberFall(g, m.craters[0] ?? q, q.x, q.y, q.left); else { this.lava.push({ x: q.x, y: q.y, left: LAVA.lasts }); this.blast(q.x, q.y, ERUPTION.r); this.hear("ember", q.x, q.y, (v) => sound("noise", 600, 45, 0.5, 0.35 * v), 0.1); } }
    this.embers = this.embers.filter((q) => q.left > 0);
    this.smoke.draw(g, dt); this.bits.draw(g, dt);
    for (const r of this.rings) { r.left -= dt; const k = 1 - r.left / r.life; g.strokeStyle = r.c; g.globalAlpha = Math.max(0, 1 - k); g.lineWidth = 0.3 * (1 - k) + 0.04; g.beginPath(); g.arc(r.x, r.y, r.r * k, 0, 7); g.stroke(); }
    g.globalAlpha = 1; this.rings = this.rings.filter((r) => r.left > 0);
    g.restore();

    // ---------- Beschriftung in Bildpunkten ----------
    g.save(); g.beginPath(); g.rect(area.x, area.y, area.w, area.h); g.clip();
    const sx = (x: number) => ox + x * s, sy = (y: number) => oy + y * s;
    const plain = (x: number, y: number, w: number, h: number, v: number, c: string) => { g.fillStyle = "rgba(8,24,32,.8)"; g.fillRect(x - w / 2 - 1.5, y - 1.5, w + 3, h + 3); g.fillStyle = c; g.fillRect(x - w / 2, y, Math.max(2, w * v), h); };
    const bar = (x: number, y: number, w: number, h: number, v: number, c: string) => { box(g, x - w / 2 - 1.5, y - 1.5, w + 3, h + 3, 2, "rgba(8,24,32,.8)"); if (v > 0) box(g, x - w / 2, y, Math.max(2, w * v), h, 1, c); };
    for (const c of this.boats) { const w = this.pos.get(c[0]); const big = isBig(c[1]), mid = c[1] === 2 || c[1] > BRANDER; if (w && c[6] < 100 && c[1] !== DIVED && inside(w)) plain(sx(w.x), sy(w.y) - s * (big ? 1.9 : mid ? 1 : 0.75), s * (big ? 3 : mid ? 1.5 : 0.9), Math.max(2, s * 0.1), c[6] / 100, c[2] === WILD ? "#ff7d6b" : this.flag(c[2])); }
    m.towers.forEach((w, k) => { if (b.f[k + m.harbors.length]) bar(sx(w.x), sy(w.y) - s * 1.9, s * 2.4, Math.max(3, s * 0.16), b.f[k + m.harbors.length] / 100, TEAM[w.team].color); });
    m.harbors.forEach((h, k) => b.f[k] && bar(sx(h.x), sy(h.y) - s * 4.4, s * 5, Math.max(4, s * 0.24), b.f[k] / 100, TEAM[k].color));
    // Von weit oben gesehen: Aufträge deutlich beschildern
    if (!own || s < this.base * 0.7) for (const [k, kind, , , carrier] of b.q) if (carrier < 0 && !(own && Math.hypot(me.x - m.bays[k].x, me.y - m.bays[k].y) < BAY * 2)) { const x = sx(m.bays[k].x), y = sy(m.bays[k].y) - s * 2.4; this.sign(g, x, y, Math.max(8, Math.min(13, s * 0.75)), kind); if (!own) tag(g, QUESTS[kind].name, x, y + s * 5.4, 14, QUEST_COLOR[kind]); }
    b.p.forEach((p, i) => {
      const w = this.pos.get(i)!;
      if (!p.on || !inside(w) || (p.fg && own && this.team(i) !== this.team(l.you))) return;
      const x = sx(w.x), y = sy(w.y), len = HULLS[p.hl].len, wide = Math.max(34, s * 2), up = s * len * 0.5;
      // Dicht unter dem eigenen Schiff: Schild nach unten, damit es das eigene nicht verdeckt
      const mine = own && i !== l.you ? this.pos.get(l.you)! : null, low = !!mine && w.y > mine.y && Math.hypot(w.x - mine.x, w.y - mine.y) < 4;
      if (low) { bar(x, y + up + 4, wide, 5, p.hp / p.mx, p.hp < p.mx * 0.35 ? "#ff5a4a" : this.color(i)); tag(g, this.called(i), x, y + up + 19, Math.max(12, Math.min(18, s * 0.6)), shade(this.color(i), 0.5)); return; }
      bar(x, y - up - 8, wide, 5, p.hp / p.mx, p.hp < p.mx * 0.35 ? "#ff5a4a" : i === l.you ? "#7be06a" : this.color(i));
      tag(g, i === l.you ? "Du" : this.called(i), x, y - up - 19, Math.max(12, Math.min(18, s * 0.6)), i === l.you ? "#fff" : shade(this.color(i), 0.5));
    });
    if (own && me.on) this.arrow(g, area, b, sx, sy);
    for (const o of this.pops) { o.left -= dt; o.y -= dt * 1.1; g.globalAlpha = Math.max(0, Math.min(1, o.left * 2.5)); tag(g, o.text, sx(o.x), sy(o.y), Math.max(13, s * 0.6) * o.size, o.color); }
    g.globalAlpha = 1; this.pops = this.pops.filter((o) => o.left > 0);
    this.hud(g, area, b, own, dt);
    if (foot) this.fleets(g, area, b);
    g.restore();
  }

  private sign(g: G, x: number, y: number, r: number, kind: number): void { g.save(); g.translate(x, y); disc(g, 0, 0, r, "rgba(8,24,32,.82)"); g.strokeStyle = QUEST_COLOR[kind]; g.lineWidth = 2; g.stroke(); g.scale(r * 1.25, r * 1.25); questIcon(g, kind, QUEST_COLOR[kind]); g.restore(); }
  /** Zeigt am Bildrand zum Ziel der Fracht oder zum nächsten Nebenauftrag */
  private arrow(g: G, area: Area, b: Snap, sx: (x: number) => number, sy: (y: number) => number): void {
    const me = b.p[this.lobby.you], p = this.pos.get(this.lobby.you)!, bays = this.m.bays;
    const goal = me.cg >= 0 ? { at: bays[me.cg], kind: CARGO } : b.q.filter((q) => q[4] < 0).map((q) => ({ at: bays[q[0]], kind: q[1] })).sort((u, v) => Math.hypot(u.at.x - p.x, u.at.y - p.y) - Math.hypot(v.at.x - p.x, v.at.y - p.y))[0];
    if (!goal) return;
    const x = sx(goal.at.x), y = sy(goal.at.y), pad = 26;
    if (x > area.x + pad && x < area.x + area.w - pad && y > area.y + pad && y < area.y + area.h - pad) return;
    // Oben und links liegen Knopf und Seekarte, unten im Querformat die Daumen
    const wide = area.w > area.h, cx = area.x + area.w / 2, cy = area.y + area.h / 2, hw = area.w / 2 - (wide ? 190 : pad + 2), hh = area.h / 2 - (wide ? 62 : 66), dx = x - cx, dy = y - cy, k = Math.min(hw / Math.abs(dx || 1), hh / Math.abs(dy || 1)), a = Math.atan2(dy, dx);
    let u = cx + dx * k, v = cy + dy * k;
    if (!wide && u < area.x + 165 && v < area.y + 175) v = area.y + 175;
    g.save(); g.translate(u, v); g.rotate(a); g.fillStyle = QUEST_COLOR[goal.kind]; g.beginPath(); g.moveTo(25, 0); g.lineTo(13, -9); g.lineTo(13, 9); g.fill(); g.restore();
    this.sign(g, u, v, 14, goal.kind);
  }
  private bolt(g: G, x: number, y: number, tx: number, ty: number, alpha: number): void {
    g.save(); g.globalAlpha = Math.max(0, alpha); g.lineJoin = "round";
    for (const [w, c] of [[0.3, "rgba(160,110,255,.5)"], [0.1, "#fff"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 5; k++) g.lineTo(mix(x, tx, k / 5) + (Math.random() - 0.5) * 0.9, mix(y, ty, k / 5) + (Math.random() - 0.5) * 0.9); g.lineTo(tx, ty); g.stroke(); }
    g.restore();
  }

  private hud(g: G, area: Area, b: Snap, own: boolean, dt: number): void {
    const l = this.lobby, me = b.p[l.you], docked = area.x > 0, left = docked ? 12 : own ? 132 : 24, right = docked ? 12 : own ? 60 : 64, mid = area.x + (left + area.w - right) / 2, half = Math.min(own ? 170 : 420, (area.w - left - right) / 2) - 34, big = own ? 1 : 1.5;
    const secs = Math.max(0, Math.ceil(b.tm)), tall = 14 * big, y = 10;
    const n = this.m.harbors.length, clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    const life = (k: number, x: number, w: number, flip: boolean) => {
      const v = b.f[k] / 100;
      box(g, x - 2, y - 2, w + 4, tall + 4, 3, "rgba(8,24,32,.75)"); if (v) box(g, flip ? x + w * (1 - v) : x, y, w * v, tall, 2, TEAM[k].color);
      if (own && b.bn[k]) tag(g, n > 2 ? `${b.bn[k]} s` : `Krakenkraft ${b.bn[k]} s`, x + w / 2, y + tall + 12, 11, QUEST_COLOR[BEAST]);
    };
    if (b.w) this.waves(g, b, area.x + left, area.w - left - right, own && !docked ? area.x + area.w - 110 : Infinity, y, tall, big, (x, w) => life(0, x, w, false));
    else if (n === 2) { life(0, mid - 32 * big - half, half, true); life(1, mid + 32 * big, half, false); tag(g, clock, mid, y + tall / 2, 15 * big, this.storm ? "#ffe08a" : "#fff", FONT); }
    else {
      // Mehr Teams: Balken nebeneinander, die Uhr rechts daneben
      const all = Math.min(own ? 420 : 1000, area.w - left - right), x = area.x + left + (area.w - left - right - all) / 2, time = 52 * big, w = (all - time) / n - 8;
      for (let k = 0; k < n; k++) life(k, x + k * (w + 8), w, false);
      tag(g, clock, x + all - time / 2 + 4, y + tall / 2, 15 * big, this.storm ? "#ffe08a" : "#fff", FONT);
    }
    // Ist ohnehin fast alles zu sehen, stört die kleine Karte nur
    this.chart.w = 0;
    if (own && !docked && this.scale > this.fit * 1.4) { const w = Math.min(132, area.w * 0.3); this.chart = { x: area.x + 10, y: area.y + 66, w, h: (w * this.m.h) / this.m.w }; this.map(g, this.chart.x, this.chart.y, w, b); }
    this.news.forEach((n, k) => { n.left -= dt; g.globalAlpha = Math.max(0, Math.min(1, n.left)); tag(g, n.text, area.x + area.w / 2, own ? area.h - 18 - (this.news.length - 1 - k) * 22 : (b.w ? 112 : 66) + k * 32, own ? Math.min(15, (area.w * 1.7) / n.text.length) : 24, shade(n.color.startsWith("#") && n.color.length === 7 ? n.color : "#ffffff", 0.35)); });
    g.globalAlpha = 1; this.news = this.news.filter((n) => n.left > 0);
    const cy = area.y + area.h * 0.4, size = Math.min(84, area.w * 0.17);
    if (b.tm < 0) { tag(g, String(Math.max(1, Math.ceil(-b.tm))), area.x + area.w / 2, cy, size * (1 + (-b.tm % 1) * 0.4), "#ffd977", FONT); if (me) tag(g, this.together ? "Haltet die Festung!" : `Du segelst für ${TEAM[this.team(l.you)].name}`, area.x + area.w / 2, cy - size, Math.max(15, size * 0.32), this.color(l.you), FONT); }
    else if (me && !b.over && this.gone(this.team(l.you), b)) tag(g, "Eure Festung ist gefallen. Ihr schaut zu.", area.x + area.w / 2, area.y + area.h - 46, Math.min(20, area.w / 22), "#fff", FONT);
    else if (me && !me.on && !b.over) tag(g, `Zurück in ${me.bk}`, area.x + area.w / 2, cy, size * 0.5, "#fff", FONT);
    else if (me && me.rc) tag(g, "Kurs auf den Hafen …", area.x + area.w / 2, cy - size * 0.9, Math.max(16, size * 0.3), "#ffe9a8", FONT);
  }
  /** Kopfzeile gegen die See: Festung, Welle, was als Nächstes kommt, Endgegner */
  private waves(g: G, b: Snap, x: number, w: number, /** Weiter rechts liegen am Handy die Zoom-Knöpfe */ edge: number, y: number, tall: number, big: number, life: (x: number, w: number) => void): void {
    const [n, total, next] = b.w!, half = Math.min(w, 560 * big), from = x + (w - half) / 2, label = Math.min(112 * big, half * 0.46), mid = from + half / 2, secs = Math.ceil(b.tm), low = edge < Infinity && b.bn[0] ? 14 : 0;
    life(from, half - label - 8); tag(g, `Welle ${n}/${total}`, from + half - label / 2, y + tall / 2, 14 * big, "#fff", FONT);
    const soon = b.tm < 0 || b.over ? "" : next >= 0 ? `${THEMES[next].name} in ${secs} s` : "Letzte Welle!";
    if (soon) tag(g, soon, mid, y + tall + (13 + low) * big, Math.min(13 * big, half / 13), next >= 6 || next < 0 ? "#ffb3a3" : "#ffe08a");
    this.boats.filter((c) => c[1] >= GHOST).forEach((c, k) => { const u = y + tall + (28 + low) * big + k * 15 * big, wide = Math.min(from + half, edge) - from; box(g, from - 2, u - 2, wide + 4, 9 * big + 4, 3, "rgba(8,24,32,.75)"); box(g, from, u, wide * (c[6] / 100), 9 * big, 2, SEA.color); tag(g, TROOPS[c[1]].name, from + wide / 2, u + 4.5 * big, 11 * big, "#fff"); });
  }
  /** Übersicht am Fernseher: Platz für alle Schiffe, je Team eine Tafel */
  private fleetSize(area: Area, b: Snap): { h: number; u: number; cols: number; row: number } {
    const n = this.m.harbors.length, u = Math.max(0.75, Math.min(area.w / 1600, area.h / 900));
    if (area.w < 900 || area.h < 480) return { h: 0, u, cols: 1, row: 0 };
    const cols = Math.max(1, Math.floor((area.w / n - 20) / (184 * u))), most = Math.max(...this.m.harbors.map((_, t) => b.p.filter((_, i) => this.team(i) === t).length)), row = 38 * u;
    return { h: 38 * u + Math.ceil(most / cols) * row, u, cols, row };
  }
  private fleets(g: G, area: Area, b: Snap): void {
    const { h, u, cols, row } = this.fleetSize(area, b), n = this.m.harbors.length, wide = area.w / n, top = area.y + area.h - h, l = this.lobby;
    g.fillStyle = "#0d2f3e"; g.fillRect(area.x, top, area.w, h); g.textBaseline = "middle";
    const write = (t: string, x: number, y: number, size: number, c: string, align: CanvasTextAlign = "left", most?: number) => { g.font = `650 ${size * u}px system-ui, sans-serif`; g.textAlign = align; g.fillStyle = c; g.fillText(t, x, y, most); };
    this.m.harbors.forEach((_, t) => {
      const x = area.x + wide * t + 12, right = area.x + wide * (t + 1) - 12, c = TEAM[t].color, out = this.gone(t, b), mates = b.p.map((p, i) => ({ p, i })).filter(({ i }) => this.team(i) === t);
      if (t) { g.fillStyle = "#1c566d"; g.fillRect(area.x + wide * t - 1, top + 8 * u, 2, h - 16 * u); }
      const towers = this.m.towers.reduce((k, w, i) => k + Number(w.team === t && b.f[i + this.m.harbors.length] > 0), 0), boats = this.boats.filter((q) => q[2] === t).length, sunk = mates.reduce((k, { p }) => k + p.k, 0);
      g.font = `400 ${19 * u}px ${FONT}`; g.textAlign = "left"; g.fillStyle = out ? "#8fa3a8" : c; g.fillText(TEAM[t].name, x, top + 19 * u);
      const info = out ? "ausgeschieden" : `${b.bn[t] ? `Krakenkraft ${b.bn[t]} s, ` : ""}${towers} ${towers === 1 ? "Turm" : "Türme"}, ${boats} Truppen, ${sunk} versenkt`;
      const from = x + g.measureText(TEAM[t].name).width + 14; write(info, right, top + 19 * u, 15, "#cfe4e6", "right", right - from);
      const cell = (right - x) / cols;
      mates.forEach(({ p, i }, k) => {
        const cx = x + (k % cols) * cell, y = top + 38 * u + Math.floor(k / cols) * row, end = cx + cell - 12 * u, live = !!p.on;
        g.globalAlpha = live ? 1 : 0.55;
        disc(g, cx + 6 * u, y + 9 * u, 5 * u, COLOR[l.seats[i]?.color ?? 0]);
        const state = live ? HULLS[p.hl].name : out ? "" : `in ${p.bk} s`;
        write(state, end, y + 9 * u, 13, live ? "#a9cdd3" : "#ffb3a3", "right");
        const used = g.measureText(state).width; write(this.called(i), cx + 17 * u, y + 9 * u, 15, "#eef8f5", "left", end - used - 8 * u - cx - 17 * u);
        write(`${p.k}`, end, y + 25 * u, 13, "#ffd977", "right");
        box(g, cx + 17 * u, y + 22 * u, end - 22 * u - cx - 17 * u, 6 * u, 2, "#071d27"); if (live) box(g, cx + 17 * u, y + 22 * u, Math.max(2, (end - 22 * u - cx - 17 * u) * (p.hp / p.mx)), 6 * u, 2, p.hp < p.mx * 0.35 ? "#ff5a4a" : c);
        g.globalAlpha = 1;
      });
    });
  }
  /** Kleine Seekarte am Handy: wer hält welche Straße */
  private map(g: G, x: number, y: number, w: number, b: Snap): void {
    const { m } = this, k = w / m.w, h = m.h * k;
    this.mini ??= layer(m.w * 4, m.h * 4, (q) => { q.scale(4, 4); sea(q, m); signs(q, m, false); });
    box(g, x - 2, y - 2, w + 4, h + 4, 4, "rgba(8,24,32,.8)"); g.globalAlpha = 0.85; g.drawImage(this.mini, x, y, w, h); g.globalAlpha = 1;
    b.i?.forEach((v, n) => { const q = m.ice[n]; if (v) disc(g, x + q.x * k, y + q.y * k, Math.max(2, q.r * k), "#eef8fb"); });
    for (const f of b.l) if (f[3] === 2) { disc(g, x + f[1] * k, y + f[2] * k, 5, "#10232b"); disc(g, x + f[1] * k, y + f[2] * k, 3.2 + Math.sin(this.clock * 5) * 0.8, "#ffd34d"); }
    for (const q of b.wh) { disc(g, x + q[1] * k, y + q[2] * k, Math.max(1, q[3] * k), "#0a2a3e"); g.strokeStyle = "#a9e6f0"; g.lineWidth = 1; g.beginPath(); g.arc(x + q[1] * k, y + q[2] * k, Math.max(1, q[3] * k), this.clock * 3, this.clock * 3 + 4.4); g.stroke(); }
    for (const q of [...this.embers, ...this.lava]) disc(g, x + q.x * k, y + q.y * k, 2.5, "#ff6a3c");
    for (const c of this.boats) { if (c[2] === WILD) continue; const r = c[1] >= GHOST ? 3 : this.together && c[2] === RAIDERS ? 1.5 : 1; g.fillStyle = this.flag(c[2]); g.fillRect(x + c[3] * k - r, y + c[4] * k - r, r * 2, r * 2); }
    if (b.w && b.w[2] >= 0) for (const n of b.w.slice(3)) { const p = laneAt(m.lanes[n], siegeStart(m.lanes[n])); g.strokeStyle = SEA.color; g.lineWidth = 2; g.beginPath(); g.arc(x + p.x * k, y + p.y * k, 4 + Math.sin(this.clock * 4) * 1.5, 0, 7); g.stroke(); }
    m.towers.forEach((t, i) => { if (b.f[i + m.harbors.length]) { g.fillStyle = "#10232b"; g.fillRect(x + t.x * k - 3, y + t.y * k - 3, 6, 6); g.fillStyle = TEAM[t.team].color; g.fillRect(x + t.x * k - 2, y + t.y * k - 2, 4, 4); } });
    m.harbors.forEach((t, i) => { box(g, x + t.x * k - 5, y + t.y * k - 5, 10, 10, 2, "#10232b"); box(g, x + t.x * k - 4, y + t.y * k - 4, 8, 8, 2, this.gone(i, b) ? "#6f6d68" : TEAM[i].color); });
    const cargo = b.p[this.lobby.you]?.cg ?? -1;
    for (const q of b.q) if (q[4] < 0) { const p = m.bays[q[0]]; disc(g, x + p.x * k, y + p.y * k, 5, "#10232b"); g.save(); g.translate(x + p.x * k, y + p.y * k); g.scale(9, 9); questIcon(g, q[1], QUEST_COLOR[q[1]]); g.restore(); }
    if (cargo >= 0) { g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(x + m.bays[cargo].x * k, y + m.bays[cargo].y * k, 6 + Math.sin(this.clock * 5) * 1.5, 0, 7); g.stroke(); }
    b.p.forEach((p, i) => { if (!p.on || (p.fg && this.team(i) !== this.team(this.lobby.you))) return; const mine = i === this.lobby.you; disc(g, x + p.x * k, y + p.y * k, mine ? 4.5 : 3.5, mine ? "#fff" : "#10232b"); disc(g, x + p.x * k, y + p.y * k, mine ? 2.8 : 2.4, this.color(i)); });
  }

  fresh(n: number, s: Snap, now: number): void { if (this.lobby.you >= 0 && s.tm >= 0) this.helm?.server(n, s.p, this.lobby.you, s.f.slice(this.m.harbors.length), now, s.i, s.td, s.wh); }
  sent(q: number, m: object, now: number): void { const { x, y } = m as { x: number; y: number }; this.helm?.sent(q, x, y, now); }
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
    const last = s.f.slice(0, this.m.harbors.length).filter(Boolean).length < 2, two = this.m.harbors.length === 2;
    const rows = s.p.map((p, i) => ({ i, p })).sort((x, y) => y.p.k - x.p.k || x.p.n - y.p.n).map(({ i, p }) => ({ name: `${l.seats[i]?.name ?? ""} (${HULLS[p.hl].name})`, color: this.color(i), value: `${p.k} versenkt, ${p.n}× gesunken` }));
    if (s.w) return s.win === 0
      ? { title: "Die See ist bezwungen!", text: `Alle ${s.w[1]} Wellen überstanden, die Festung steht noch zu ${s.f[0]} %.`, rows }
      : { title: "Die Festung ist gefallen", text: `Ihr habt ${Math.max(0, s.w[0] - 1)} von ${s.w[1]} Wellen überstanden.`, rows };
    return {
      title: s.win < 0 ? "Unentschieden!" : me ? (me.team === s.win ? "Ihr habt gewonnen!" : "Ihr habt verloren") : `${TEAM[s.win].name} gewinnt!`,
      text: s.win < 0 ? "Beide Flotten waren gleich stark." : !last ? `Die Zeit ist um, ${TEAM[s.win].name} steht ${two ? "besser" : "am besten"} da.` : two ? `Die Festung von ${TEAM[1 - s.win].name} ist gefallen.` : `Nur die Festung von ${TEAM[s.win].name} steht noch.`,
      rows,
    };
  }
}

const previews = new Map<string, HTMLCanvasElement>();
const view = new SeaView();
runGame<Snap>({
  id: "breitseite", title: "Breitseite", right: "buttons", view: view, patch: wire.patch, option: waveOption,
  how: [
    "Lenk dein Schiff mit dem linken Daumen. <b>Deine Waffen schießen von selbst</b> auf alles in Reichweite.",
    "Deine Truppen segeln ständig zur gegnerischen Festung. Fahr hinter ihnen her: Türme schießen zuerst auf Truppen, dann auf dich.",
    "Versenkte Gegner bringen Gold. Oben links geht es zur <b>Werft</b>: Waffen, Ausbau und größere Rümpfe gibt es im Hafen oder während du versenkt bist.",
    "Gleiches noch einmal kaufen verbessert es bis Stufe 3, danach wählst du eine von zwei Meisterstufen. Schiffe baust du auf vier Wegen aus: Jagd, Panzer, Kanonen, Helfer. Unter <b>Türme</b> baust du die Türme eures Teams aus: mehr Mauer, härtere Schüsse, mehr Reichweite. Das <b>i</b> zeigt alle Einzelheiten. „Zum Hafen“ bringt dich nach 3 Sekunden Stillhalten heim, ein Treffer bricht ab.",
    "In den <b>Buchten</b> warten Nebenaufträge: Wrack bergen, Piraten versenken, Eilfracht liefern, Signalfeuer entzünden, später der Krake. Der Pfeil am Bildrand zeigt zum nächsten. Im Moor bremst der braune Morast dein Schiff.",
    "Sind in einer Straße alle Türme gefallen, ist die Festung angreifbar. <b>Fällt die Festung, ist die Partie gewonnen.</b> Nach gut der Hälfte der Zeit kommt Sturm auf, dann bröckeln alle Mauern.",
    "<b>Zoomen:</b> zwei Finger auf dem Meer auseinander- oder zusammenziehen, oder die Knöpfe + und − oben rechts. Ein Tipp auf die kleine Seekarte zeigt das ganze Meer.",
    "Auf den Karten <b>Dreispitz</b> und <b>Windrose</b> kämpfen drei oder vier Teams, jedes gegen jedes. Fällt eine Festung, scheidet ihr Team aus. Die letzte Festung gewinnt.",
    "<b>Gemeinsam gegen die See:</b> Alle verteidigen eine Festung gegen immer stärkere Wellen. Oben steht, was als Nächstes kommt, rote Pfeile zeigen, woher. Ist eine Welle versenkt, gibt es Gold und die Türme werden repariert. Nach einem Endgegner stehen gefallene Türme wieder.",
    "<b>Karten mit eigener Regel:</b> Im <b>Mahlstrom</b> liegt im Auge des Strudels immer wieder viel Gold, und das Auge schleudert dich in Fahrtrichtung weit hinaus: ein Katapult zur gegnerischen Festung oder nach Hause. Kleine Strudel entstehen immer woanders, mit Treibgut im Auge und einem kürzeren Schubs. Im <b>Packeis</b> schießt du dir Abkürzungen frei. Beim <b>Vulkan</b> raus aus den roten Kreisen. Im <b>Gezeitenstrom</b> trägt dich die Strömung und wechselt alle halbe Minute die Richtung. Im <b>Schmugglerriff</b> sieht dich im Nebel nur, wer nah ist, bis du schießt.",
    "Am PC: Mausrad zoomt, WASD oder Maustaste halten, Leertaste für die Fähigkeit, E zum Hafen, Q für die Werft.",
  ],
  preview(option, value) {
    const m = option === "map" ? MAPS.find((q) => q.id === value) : undefined;
    if (!m) return null;
    let c = previews.get(value);
    if (!c) previews.set(value, (c = layer(200, 112, (g) => { const k = Math.max(200 / m.w, 112 / m.h); g.scale(k, k); sea(g, m); signs(g, m, true); m.towers.forEach((t) => disc(g, t.x, t.y, 1.6, TEAM[t.team].color)); m.harbors.forEach((h, i) => box(g, h.x - 2.6, h.y - 3, 5.2, 6, 1, TEAM[i].color)); })));
    return c;
  },
});

// ---------- Zoom ----------
document.body.insertAdjacentHTML("beforeend", `<div id="zoom"><button data-z="0.75" aria-label="Weiter weg">−</button><button data-z="1.34" aria-label="Näher heran">+</button></div>`);
document.querySelector("#zoom")!.addEventListener("click", (e) => { const z = (e.target as HTMLElement).dataset.z; if (z) view.zoomBy(Number(z)); });
const water = document.querySelector<HTMLElement>("#view")!, fingers = new Map<number, { x: number; y: number }>();
const spread = () => { const [p, q] = [...fingers.values()]; return Math.max(20, Math.hypot(p.x - q.x, p.y - q.y)); };
water.addEventListener("pointerdown", (e) => { fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (fingers.size === 1) view.tap(e.clientX, e.clientY); });
window.addEventListener("pointermove", (e) => {
  if (!fingers.has(e.pointerId)) return;
  const was = fingers.size === 2 ? spread() : 0;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (was) view.zoomBy(spread() / was);
});
for (const end of ["pointerup", "pointercancel"] as const) window.addEventListener(end, (e) => fingers.delete(e.pointerId));
// Nach Sperre oder App-Wechsel fehlt manchmal das Loslassen
document.addEventListener("visibilitychange", () => fingers.clear());
const sailing = () => document.body.classList.contains("sailing") && !shop.isOpen && !document.querySelector("dialog[open]");
window.addEventListener("wheel", (e) => { if (sailing()) view.zoomBy(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.003)); }, { passive: true });
window.addEventListener("keydown", (e) => { if (sailing() && (e.key === "+" || e.key === "-")) view.zoomBy(e.key === "+" ? 1.2 : 1 / 1.2); });
