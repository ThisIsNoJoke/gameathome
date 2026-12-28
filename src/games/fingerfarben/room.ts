// src/games/fingerfarben/room.ts — Ein Raum mit allen Blättern. Merkt sich Striche, keine Pixel.
import type { Conn } from "../types";
import { COLORS, ERASER, FREE, H, MAX_REGION, MAX_SHEET, MAX_STROKE, RAINBOW, SHEETS, SIZES, UNDO_WINDOW, VARIANTS, W, type ServerMsg, type SheetId, type Stroke } from "./shared";

type Kept = Stroke & { pid: string; by: Conn };
type Sheet = { strokes: Kept[]; numbers: number; playing: boolean; /** Letzte Bewegung, -1 = noch keine */ variant: number };
/** So viele Finger zugleich je Gerät */
const MAX_FINGERS = 20;

const int = (v: unknown, min: number, max: number): v is number => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;
function points(v: unknown, max: number): number[] | null {
  if (!Array.isArray(v) || !v.length || v.length % 2 || v.length > max) return null;
  if (!v.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  return v.map((n: number, i) => Math.round(Math.max(-100, Math.min((i % 2 ? H : W) + 100, n))));
}
const wire = ({ id, tex, color, size, region, pts, done }: Stroke): Stroke => ({ id, tex, color, size, region, pts, done });

export class Room {
  /** Auf welchem Blatt ist welches Gerät? null = hat noch keins aufgeschlagen */
  readonly conns = new Map<Conn, SheetId | null>();
  private readonly sheets = new Map<SheetId, Sheet>();
  emptyAt = 0;

  constructor(readonly code: string, private readonly now: () => number = Date.now, private readonly maxSheet = MAX_SHEET, private readonly random: () => number = Math.random) {}

  join(c: Conn): void {
    this.conns.set(c, null);
    if (c.watch) this.show(c, this.busiest() ?? "leer");
  }

  leave(c: Conn): void {
    this.finish(c);
    this.conns.delete(c);
    if (!this.conns.size) this.emptyAt = this.now();
    this.who();
  }

  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown> | null;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown> | null; } catch { return; }
    if (!m || typeof m !== "object" || c.watch || !this.conns.has(c)) return;
    if (m.t === "quit") return this.cast({ t: "quit" });
    if (m.t === "open") {
      if (!SHEETS.includes(m.sheet as SheetId)) return;
      this.finish(c);
      this.show(c, m.sheet as SheetId);
      return this.who();
    }
    const key = this.conns.get(c);
    if (!key) return;
    const sheet = this.sheet(key);
    if (m.t === "begin") return this.begin(c, key, sheet, m.stroke);
    if (m.t === "play") return this.play(key, m.on === true);
    if (m.t === "undo") {
      this.play(key, false);
      const i = sheet.strokes.findLastIndex((s) => s.pid === c.pid && s.done);
      if (i < 0 || i < sheet.strokes.length - UNDO_WINDOW) return;
      const [gone] = sheet.strokes.splice(i, 1);
      sheet.numbers -= gone.pts.length;
      return this.cast({ t: "undo", id: gone.id }, key);
    }
    if (m.t === "clear") {
      this.play(key, false);
      this.sheets.delete(key);
      return this.cast({ t: "sheet", sheet: key, strokes: [] }, key);
    }
    const s = sheet.strokes.findLast((x) => x.id === m.id && x.by === c && !x.done);
    if (!s) return;
    if (m.t === "end") {
      s.done = true;
      this.cast({ t: "end", id: s.id }, key, c);
    } else if (m.t === "more") {
      const pts = points(m.pts, MAX_STROKE - s.pts.length);
      if (!pts) return;
      for (const n of pts) s.pts.push(n);
      sheet.numbers += pts.length;
      this.cast({ t: "more", id: s.id, pts }, key, c);
      this.trim(sheet);
    }
  }

  /** Erst die typische Bewegung, danach gewürfelt, nie zweimal dieselbe. Die typische kommt öfter dran. */
  private next(last: number): number {
    if (last < 0 || (last > 0 && this.random() < 0.3)) return 0;
    const rest = Array.from({ length: VARIANTS - 1 }, (_, i) => i + 1).filter((v) => v !== last);
    return rest[Math.floor(this.random() * rest.length)];
  }

  private play(key: SheetId, on: boolean): void {
    const sheet = this.sheet(key);
    if (sheet.playing === on) return;
    sheet.playing = on;
    if (on) sheet.variant = this.next(sheet.variant);
    this.cast({ t: "play", on, variant: Math.max(0, sheet.variant) }, key);
  }

  /** Für das Malen allein: Dort läuft dieser Raum im Browser und merkt sich die Bilder auf dem Tablet */
  save(): string {
    return JSON.stringify([...this.sheets].filter(([, s]) => s.strokes.length).map(([key, s]) => [key, s.strokes.map(wire)]));
  }
  restore(c: Conn, text: string): void {
    let all: unknown;
    try { all = JSON.parse(text); } catch { return; }
    if (!Array.isArray(all)) return;
    for (const [key, strokes] of all as [SheetId, unknown[]][]) {
      if (!SHEETS.includes(key) || !Array.isArray(strokes)) continue;
      const sheet = this.sheet(key);
      for (const v of strokes) { this.begin(c, key, sheet, v); for (const s of sheet.strokes.slice(-1)) s.done = true; }
    }
  }

  private begin(c: Conn, key: SheetId, sheet: Sheet, v: unknown): void {
    if (!v || typeof v !== "object") return;
    const q = v as Record<string, unknown>, pts = points(q.pts, MAX_STROKE);
    if (!pts || typeof q.id !== "string" || !/^[a-z0-9]{4,12}-\d{1,9}$/.test(q.id)) return;
    if (!int(q.tex, 0, ERASER) || !int(q.color, 0, RAINBOW) || !int(q.size, 0, SIZES.length - 1) || !int(q.region, FREE, MAX_REGION)) return;
    // Nach einem Funkloch schickt das Tablet angefangene Striche noch einmal ganz
    const old = sheet.strokes.findIndex((s) => s.id === q.id);
    if (old >= 0 && sheet.strokes[old].pid !== c.pid) return;
    if (sheet.strokes.filter((s) => s.by === c && !s.done).length >= MAX_FINGERS) return;
    const s: Kept = { id: q.id, tex: q.tex, color: q.color, size: q.size, region: q.region, pts, done: false, pid: c.pid, by: c };
    if (old >= 0) { sheet.numbers -= sheet.strokes[old].pts.length; sheet.strokes[old] = s; } else sheet.strokes.push(s);
    sheet.numbers += pts.length;
    this.cast({ t: "begin", stroke: wire(s) }, key, c);
    this.trim(sheet);
  }

  /** Speicher begrenzen: Ganz alte Striche fallen weg. Wer schon malt, behält sie im Bild. */
  private trim(sheet: Sheet): void {
    while (sheet.numbers > this.maxSheet && sheet.strokes[0]?.done) sheet.numbers -= sheet.strokes.shift()!.pts.length;
  }

  private sheet(key: SheetId): Sheet {
    let s = this.sheets.get(key);
    if (!s) this.sheets.set(key, (s = { strokes: [], numbers: 0, playing: false, variant: -1 }));
    return s;
  }

  private show(c: Conn, key: SheetId): void {
    const sheet = this.sheet(key);
    if (!this.count()[key]) sheet.playing = false; // alle waren weg
    this.conns.set(c, key);
    c.send(JSON.stringify({ t: "sheet", sheet: key, strokes: sheet.strokes.map(wire) } satisfies ServerMsg));
    if (sheet.playing) c.send(JSON.stringify({ t: "play", on: true, variant: Math.max(0, sheet.variant) } satisfies ServerMsg));
  }

  /** Finger, die beim Abbruch oder Blattwechsel noch lagen */
  private finish(c: Conn): void {
    const key = this.conns.get(c);
    if (!key) return;
    for (const s of this.sheet(key).strokes) if (s.by === c && !s.done) { s.done = true; this.cast({ t: "end", id: s.id }, key, c); }
  }

  private count(): Partial<Record<SheetId, number>> {
    const n: Partial<Record<SheetId, number>> = {};
    for (const [c, key] of this.conns) if (key && !c.watch) n[key] = (n[key] ?? 0) + 1;
    return n;
  }

  private busiest(): SheetId | null {
    return (Object.entries(this.count()) as [SheetId, number][]).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  }

  private who(): void {
    this.cast({ t: "who", count: this.count() });
    // Der Fernseher zeigt das Blatt, an dem die meisten malen
    const most = this.busiest(), n = this.count();
    if (most) for (const [c, key] of this.conns) if (c.watch && (n[key!] ?? 0) < n[most]!) this.show(c, most);
  }

  private cast(m: ServerMsg, key?: SheetId, except?: Conn): void {
    const text = JSON.stringify(m);
    for (const [c, on] of this.conns) if (c !== except && (!key || on === key)) c.send(text);
  }
}
