// client/eyes.ts — Kampf durch die Augen eines Kämpfers, auf dem Fernseher.
// Der Server schickt nur den Ausschnitt um ihn herum, ohne zu sagen, wo das ist (siehe ../battle.ts).
// Die Landschaft dazu ist erfunden, damit niemand die Stelle an Wald oder Gold erkennt.
import { EYE_EVERY, FIELD, type FightMsg } from "../battle";
import { TEAM_COLORS, TICK_RATE, unitName, UNITS, type UnitType } from "../defs";
import type { Scene } from "./scene";
import type { State, VUnit } from "./state";
import type { Television } from "./tv";

const HOME = document.body;
/** Kennung des erfundenen Geländes */
const LAND = 7_000_001;

export class Eyes {
  open = false;
  private field = 0;
  private hero = 0;
  private ut: UnitType = "spear";
  private at = { x: 0, z: 0, yaw: 0 };
  /** Lage des Kopfs zum Körper, geglättet, damit das Bild nicht wackelt */
  private head: { ahead: number; side: number; up: number } | null = null;
  private dt = 0;
  /** Feld → Baum */
  private trees = new Map<number, number>();
  private dead = 0;
  private hit = 0;
  private hitAt = 0;
  private lid = 0;
  private readonly red: HTMLElement;
  private readonly black: HTMLElement;
  private readonly label: HTMLElement;

  constructor(private readonly scene: Scene, private readonly S: State, private readonly tv: Television, private readonly canvas: HTMLElement) {
    this.red = tv.eyes.querySelector(".hit")!; this.black = tv.eyes.querySelector(".lid")!; this.label = tv.eyes.querySelector("p")!;
  }

  /** Meldet, ob sich an Gebäuden etwas geändert hat */
  show(m: FightMsg): boolean {
    const { S, scene } = this, now = performance.now(), fresh = !this.open || m.field !== this.field;
    if (!this.open) { this.open = true; this.tv.eyes.prepend(this.canvas); scene.u.uFogOn.value = 0; }
    if (fresh) {
      this.field = m.field;
      const nodes = wilds(m.seed), terrain = "0".repeat(FIELD * FIELD);
      const { players, stats, tick } = S;
      S.start({ t: "start", mv: m.mv, peace: 0, you: -1, size: FIELD, terrain, nodes, starts: [], players, explored: "", seed: m.seed });
      S.stats = stats; S.tick = tick;
      S.lag = EYE_EVERY * (1000 / TICK_RATE) + 15;
      // Das Gelände selbst ist immer dasselbe: neu berechnen würde bei jedem Schnitt stocken
      if (scene.seed !== LAND) scene.loadMap(FIELD, terrain, [], nodes, LAND); else scene.plant(nodes);
      this.trees = new Map(nodes.map(([id, , x, y]) => [y * FIELD + x, id]));
    }
    const here = new Set(m.e.map((a) => a[0])), r = [...S.units.keys(), ...S.buildings.keys()].filter((id) => !here.has(id));
    const built = fresh || r.some((id) => S.buildings.has(id)) || m.e.some((a) => a[1] === 1 && !same(S, a));
    S.apply({ t: "s", k: S.tick, e: m.e, r, n: [], v: [], b: [], pl: S.stats, pause: S.pause }, now);
    // Wo etwas steht oder jemand läuft, wächst kein erfundener Baum
    const clear = (x: number, y: number, r: number) => {
      for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) {
        const id = this.trees.get(j * FIELD + i);
        if (id !== undefined) { this.trees.delete(j * FIELD + i); scene.removeNode(id); }
      }
    };
    if (built) for (const b of S.buildings.values()) clear(b.x, b.y, b.size / 2 + 0.6);
    for (const u of S.units.values()) clear(u.tx + Math.cos(u.tdir) * 1.5, u.ty + Math.sin(u.tdir) * 1.5, 1.4);
    if (fresh || m.hero !== this.hero) {
      this.hero = m.hero; this.ut = m.ut as UnitType; this.dead = this.hit = 0; this.lid = 1;
      const u = S.units.get(m.hero), me = S.players[m.o], color = TEAM_COLORS[me.color];
      if (u) { this.at = { x: u.x, z: u.y, yaw: u.dir }; }
      this.head = null;
      this.tv.eyes.style.setProperty("--c", color);
      this.label.textContent = `${unitName(this.ut, S.stats[m.o]?.[0] ?? 1)} von ${me.name} gegen ${S.players[m.foe]?.name ?? "?"}`;
      this.place(1.2, 0, 0);
    }
    return built;
  }

  /** Eigene Schüsse kommen aus der Hand. Liefert true, wenn das Ereignis damit erledigt ist */
  event(v: (string | number)[]): boolean {
    const u = this.S.units.get(this.hero);
    if (v[0] !== "shot" || !u || UNITS[this.ut].siege) return false;
    const [, x0, y0, x1, y1, kind, dur] = v as number[];
    if (Math.hypot(x0 - u.tx, y0 - u.ty) > 0.05) return false;
    this.scene.shoot(x0 + Math.cos(u.dir) * 0.5, y0 + Math.sin(u.dir) * 0.5, x1, y1, kind, dur, (this.head?.up ?? 1.2) - 0.08);
    return true;
  }

  /** Wer einem direkt vor der Nase steht, würde das ganze Bild verdecken */
  hides(u: VUnit): boolean { return this.open && Math.hypot(u.x - this.at.x, u.y - this.at.z) < 0.4; }

  /** Der eigene Körper: das normale Spielmodell, die Kamera sitzt in seinem Kopf */
  body(u: VUnit, age: number, clip: string, p: number): boolean {
    if (!this.open || u.id !== this.hero) return false;
    const turn = Math.atan2(Math.sin(u.dir - this.at.yaw), Math.cos(u.dir - this.at.yaw));
    this.at.yaw += turn * Math.min(1, this.dt * 5); // ruhiger als die Figur von oben
    this.at.x = u.x; this.at.z = u.y;
    const now = this.scene.self(u.t, age, u.x, u.y, this.at.yaw, this.S.players[u.o].color, clip, p, this.S.players[u.o].faction), h = (this.head ??= { ...now }), k = Math.min(1, this.dt * 7);
    h.ahead += (now.ahead - h.ahead) * k; h.side += (now.side - h.side) * k; h.up += (now.up - h.up) * k;
    this.place(h.up, this.ut === "elephant" ? -0.32 : -0.2 + u.walk * 0.09, 0);
    return true;
  }

  frame(now: number, dt: number): void {
    if (!this.open) return;
    this.dt = dt;
    const u = this.S.units.get(this.hero);
    if (u) {
      if (u.hurt > this.hitAt + 900) { this.hitAt = u.hurt; this.hit = 0.6; this.scene.shake = Math.max(this.scene.shake, 0.18); }
    } else {
      // Gefallen: umkippen und Augen zu
      this.dead += dt;
      const k = Math.min(1, this.dead / 0.7) ** 2, h = this.head?.up ?? 1.2;
      this.hit = Math.max(this.hit, k * 0.8);
      if (this.dead > 0.8) this.lid = Math.min(1, (this.dead - 0.8) / 0.6);
      this.place(h + (0.22 - h) * k, -0.2 + k * 0.25, k * 1.15);
    }
    this.hit = Math.max(0, this.hit - dt * 2.2);
    if (!this.dead) this.lid = Math.max(0, this.lid - dt * 2.5);
    this.red.style.opacity = this.hit.toFixed(2); this.black.style.opacity = this.lid.toFixed(2);
  }

  close(): void {
    if (!this.open) return;
    this.S.units.clear(); // sonst kämpft das Standbild hörbar weiter
    this.open = false; this.hero = 0;
    HOME.prepend(this.canvas);
    this.scene.look(null);
  }

  private place(h: number, pitch: number, roll: number): void {
    const { x, z, yaw } = this.at, a = (this.head?.ahead ?? 0) + 0.05, b = this.head?.side ?? 0, c = Math.cos(yaw), q = Math.sin(yaw);
    this.scene.look({ x: x + c * a - q * b, z: z + q * a + c * b, h, yaw, pitch, roll });
    this.scene.placeCamera();
  }
}

function same(S: State, a: number[]): boolean { const b = S.buildings.get(a[0]); return !!b && b.tx === a[4] && b.ty === a[5] && b.lvl === a[10] && Math.floor(b.prog * 100 + 0.5) === a[7]; }

/** Erfundener Wald rund um den Kampfplatz */
function wilds(seed: number): number[][] {
  let s = (seed % 2147483646) + 1;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, out: number[][] = [], c = FIELD / 2;
  for (let y = 1; y < FIELD - 1; y++) for (let x = 1; x < FIELD - 1; x++) {
    const d = Math.hypot(x - c, y - c), dense = d < 9 ? 0 : d < 17 ? 0.02 : 0.05 + Math.min(0.17, (d - 17) * 0.016);
    if (rnd() < dense) out.push([out.length + 1, 0, x, y]);
  }
  return out;
}
