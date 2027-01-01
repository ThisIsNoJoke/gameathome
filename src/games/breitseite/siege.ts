// src/games/breitseite/siege.ts — Gemeinsam gegen die See: welche Welle wann kommt und woraus sie besteht. Nur Planung, gekämpft wird in engine.ts
import { BOMBER, BRANDER, GHOST, LEVIATHAN, MENDER, TREASURE } from "./defs";

/** Die Reihenfolge ist Teil des Protokolls, Neues hinten anhängen */
export const THEMES = [
  { name: "Vorhut", text: "Kutter und Mörserboote" },
  { name: "Brander", text: "explodieren an Türmen und Schiffen, früh abfangen" },
  { name: "Belagerung", text: "Bombenschiffe schießen weiter als eure Türme, fahrt hinaus" },
  { name: "Flickboote", text: "reparieren alle ringsum, zuerst versenken" },
  { name: "Goldschiff", text: "Beute für alle, wenn ihr es vor der Flucht erwischt" },
  { name: "Großangriff", text: "aus allen Richtungen zugleich" },
  { name: "Geisterschiff", text: "ruft ständig Kutter herbei" },
  { name: "Leviathan", text: "taucht ab und kommt mitten unter euch hoch" },
];
const RUSH = 5, GHOSTLY = 6, DEEP = 7;
export type Plan = { theme: number; lanes: number[]; boats: { lane: number; kind: number }[] };
/** Stärke der See: Menge der Boote und wie schnell sie von Welle zu Welle zäher werden */
export const SEAS = { leicht: { many: 0.75, grow: 0.085 }, mittel: { many: 1, grow: 0.12 }, schwer: { many: 1.5, grow: 0.19 } };
export type Force = keyof typeof SEAS;
/** So viel kostet ein Boot vom Budget der Welle: Kutter, Mörserboot, Galeone */
const COST = [1, 1.3, 4];
/** Höchstens so viele gewöhnliche Boote je Straße und Welle. Was darüber liegt, kommt als Galeonen */
const LANE_FULL = 16;

export class Tide {
  /** Nummer der Welle, die zuletzt losgeschickt wurde */
  n = 0;
  next: Plan | null;
  private bag: number[] = [];
  constructor(readonly total: number, private readonly crew: number, private readonly lanes: number, private readonly force: Force, private readonly random: () => number, /** Ausgleich für die Karte, siehe ground */ private readonly more = 1) { this.next = this.plan(1); }

  /** Rumpf und Schaden der Angreifer als Vielfaches der Grundwerte */
  strength(): number { return 1 + Math.max(0, this.n - 1) * SEAS[this.force].grow; }
  /** Endgegner sind für große Mannschaften zäher */
  bossScale(): number { return (0.4 + 0.6 * this.crew) * (0.6 + 0.4 * SEAS[this.force].many); }
  advance(): Plan { const now = this.next!; this.n++; this.next = this.n < this.total ? this.plan(this.n + 1) : null; return now; }

  private shuffle<T>(list: T[]): T[] { for (let i = list.length - 1; i > 0; i--) { const k = Math.floor(this.random() * (i + 1)); [list[i], list[k]] = [list[k], list[i]]; } return list; }
  private bosses(n: number): number[] {
    if (n === this.total) return this.total >= 20 ? [LEVIATHAN, GHOST] : [LEVIATHAN];
    if (this.total >= 20) return n === Math.round(this.total / 3) ? [GHOST] : n === Math.round((this.total * 2) / 3) ? [LEVIATHAN] : [];
    return n === Math.ceil(this.total / 2) ? [GHOST] : [];
  }
  private plan(n: number): Plan {
    const bosses = this.bosses(n);
    if (!this.bag.length) this.bag = this.shuffle([1, 2, 3, 4, RUSH]);
    const theme = bosses.length ? (bosses[0] === GHOST ? GHOSTLY : DEEP) : n < 3 ? 0 : this.bag.pop()!;
    // Kleine Mannschaften können nicht überall sein: anfangs wenige Straßen, später mehr
    const wide = theme === RUSH ? this.lanes : Math.min(this.lanes, 1 + Math.floor(this.crew / 2) + Number(n > this.total / 2));
    const lanes = this.shuffle(Array.from({ length: this.lanes }, (_, k) => k)).slice(0, Math.min(wide, n < 2 ? Math.max(1, this.lanes - 1) : wide));
    let budget = (2.3 + 2.3 * this.crew) * (1 + 0.06 * (n - 1)) * SEAS[this.force].many * this.more * (bosses.length ? 0.6 : 1);
    const boats: Plan["boats"] = [], put = (kind: number, lane = lanes[boats.length % lanes.length]) => void boats.push({ lane, kind });
    bosses.forEach((kind, k) => put(kind, lanes[k % lanes.length]));
    const some = (kind: number, count: number, cost: number) => { for (let k = 0; k < Math.max(1, Math.round(count)); k++) { put(kind); budget -= cost; } };
    if (theme === 1) some(BRANDER, (budget * 0.55) / 1.4, 1.4);
    if (theme === 2) some(BOMBER, (budget * 0.5) / 4, 4);
    if (theme === 3) some(MENDER, (budget * 0.3) / 2.5, 2.5);
    if (theme === 4) put(TREASURE);
    // Der Rest: je später, desto mehr Galeonen
    const heavy = Math.min(0.6, n * 0.03), basics = Math.min(LANE_FULL * lanes.length, Math.max(lanes.length, Math.round(budget / (COST[0] * (1 - heavy) + COST[2] * heavy))));
    for (let k = 0; k < basics && budget > 0; k++) {
      const left = budget / (basics - k), kind = left > COST[2] || this.random() < heavy ? 2 : k % 4 === 3 ? 1 : 0;
      put(kind, lanes[k % lanes.length]); budget -= COST[kind];
    }
    // Flickboote und Endgegner fahren nicht voran
    const late = (kind: number) => Number(kind === MENDER || kind === TREASURE || kind === GHOST || kind === LEVIATHAN);
    return { theme, lanes, boats: boats.sort((a, b) => late(a.kind) - late(b.kind)) };
  }
}
/** So viele Wellen für die eingestellte Dauer in Minuten */
export const waveCount = (minutes: number): number => Math.round(minutes * 1.25);
/** Eine einzige Straße hält eine größere Mannschaft leicht, mit wenigen Türmen wird es schwer */
export const ground = (lanes: number, towers: number, crew: number): number => (lanes === 1 && crew > 2 ? 1.45 : 1) * (towers < lanes * 2 ? 0.7 : 1);
