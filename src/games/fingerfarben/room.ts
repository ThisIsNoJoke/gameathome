// src/games/fingerfarben/room.ts — Ein Raum mit allen Blättern. Merkt sich Striche, keine Pixel.
import type { Conn } from "../types";
import { COLORS, ERASER, FREE, H, MAX_REGION, MAX_SHEET, MAX_STROKE, RAINBOW, SHEETS, SIZES, UNDO_WINDOW, SHOWS, VARIANTS, W, type MirrorMsg, type ServerMsg, type SheetId, type Stroke } from "./shared";

type Kept = Stroke & { pid: string; by: Conn };
type Sheet = { strokes: Kept[]; numbers: number; /** Zurückgenommenes, das Neueste zuletzt */ undone: Kept[]; /** Ab diesem Strich lässt sich zurücknehmen, davor ist im Browser alles eingebacken */ low: number; playing: boolean; /** Letzte Bewegung, -1 = noch keine */ variant: number; /** Schon gezeigte dieser Runde */ seen: number[] };
/** So viele Finger zugleich je Gerät */
const MAX_FINGERS = 20;

const int = (v: unknown, min: number, max: number): v is number => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;
function points(v: unknown, max: number): number[] | null {
  if (!Array.isArray(v) || !v.length || v.length % 2 || v.length > max) return null;
  if (!v.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  return v.map((n: number, i) => Math.round(Math.max(-100, Math.min((i % 2 ? H : W) + 100, n))));
}
/** Strich vom Client, geprüft */
function parse(v: unknown): Stroke | null {
  if (!v || typeof v !== "object") return null;
  const q = v as Record<string, unknown>, pts = points(q.pts, MAX_STROKE);
  if (!pts || !isId(q.id)) return null;
  if (!int(q.tex, 0, ERASER) || !int(q.color, 0, RAINBOW) || !int(q.size, 0, SIZES.length - 1) || !int(q.region, FREE, MAX_REGION)) return null;
  return { id: q.id, tex: q.tex, color: q.color, size: q.size, region: q.region, pts, done: q.done === true };
}
const isId = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9]{4,12}-\d{1,9}$/.test(v);
/** Was ein Tablet, das allein malt, dem Fernseher zeigen will, geprüft */
function mirrored(v: unknown): MirrorMsg | null {
  if (!v || typeof v !== "object") return null;
  const m = v as Record<string, unknown>;
  if (m.t === "play") return int(m.variant, 0, VARIANTS - 1) ? { t: "play", on: m.on === true, variant: m.variant } : null;
  if (m.t === "begin") { const stroke = parse(m.stroke); return stroke && { t: "begin", stroke }; }
  if (m.t === "sheet") {
    if (!SHEETS.includes(m.sheet as SheetId) || !Array.isArray(m.strokes)) return null;
    let room = MAX_SHEET;
    const strokes = m.strokes.map(parse).filter((s): s is Stroke => !!s && (room -= s.pts.length) >= 0);
    return { t: "sheet", sheet: m.sheet as SheetId, strokes };
  }
  if (!isId(m.id)) return null;
  if (m.t === "end" || m.t === "undo") return { t: m.t, id: m.id };
  const pts = m.t === "more" && points(m.pts, MAX_STROKE);
  return pts ? { t: "more", id: m.id, pts } : null;
}
const wire = ({ id, tex, color, size, region, pts, done }: Stroke): Stroke => ({ id, tex, color, size, region, pts, done });

export class Room {
  /** Auf welchem Blatt ist welches Gerät? null = hat noch keins aufgeschlagen */
  readonly conns = new Map<Conn, SheetId | null>();
  private readonly sheets = new Map<SheetId, Sheet>();
  emptyAt = 0;
  /** Tablets, die allein malen. Ihre Bilder kennt der Server nicht. */
  private readonly solos = new Set<Conn>();
  /** Das davon, das zuletzt gezaubert hat, und das, das gerade überträgt */
  private star: Conn | null = null;
  private live: Conn | null = null;
  /** Was jedes Tablet zuletzt über seine Knöpfe Zurück und Vor weiß */
  private readonly told = new Map<Conn, string>();

  constructor(readonly code: string, private readonly now: () => number = Date.now, private readonly maxSheet = MAX_SHEET, private readonly random: () => number = Math.random) {}

  join(c: Conn): void {
    this.conns.set(c, null);
    if (!c.watch) return;
    this.show(c, this.busiest() ?? "leer");
    this.direct(true);
  }

  leave(c: Conn): void {
    this.finish(c);
    this.conns.delete(c);
    this.solos.delete(c);
    this.told.delete(c);
    if (!this.conns.size) this.emptyAt = this.now();
    this.who();
  }

  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown> | null;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown> | null; } catch { return; }
    if (!m || typeof m !== "object" || c.watch || !this.conns.has(c)) return;
    if (m.t === "quit") return this.cast({ t: "quit" });
    if (m.t === "solo") {
      this.finish(c);
      this.conns.set(c, null);
      this.solos.add(c);
      if (m.wand === true) this.star = c;
      return this.who();
    }
    if (m.t === "mirror") {
      const shown = c === this.live && mirrored(m.m);
      if (shown) for (const tv of this.conns.keys()) if (tv.watch) tv.send(JSON.stringify(shown));
      return;
    }
    if (m.t === "open") {
      if (!SHEETS.includes(m.sheet as SheetId)) return;
      this.solos.delete(c);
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
      if (i < sheet.low) return;
      const [gone] = sheet.strokes.splice(i, 1);
      sheet.numbers -= gone.pts.length;
      sheet.undone.push(gone);
      if (sheet.undone.length > UNDO_WINDOW * 4) sheet.undone.shift();
      this.cast({ t: "undo", id: gone.id }, key);
      return this.steps(key);
    }
    if (m.t === "redo") {
      this.play(key, false);
      const i = sheet.undone.findLastIndex((s) => s.pid === c.pid);
      if (i < 0) return;
      const [back] = sheet.undone.splice(i, 1);
      this.push(sheet, back);
      this.cast({ t: "begin", stroke: wire(back) }, key);
      this.trim(sheet);
      return this.steps(key);
    }
    if (m.t === "clear") {
      this.play(key, false);
      this.sheets.delete(key);
      return this.spread(key, []);
    }
    const s = sheet.strokes.findLast((x) => x.id === m.id && x.by === c && !x.done);
    if (!s) return;
    if (m.t === "end") {
      s.done = true;
      this.cast({ t: "end", id: s.id }, key, c);
      this.steps(key);
    } else if (m.t === "more") {
      const pts = points(m.pts, MAX_STROKE - s.pts.length);
      if (!pts) return;
      for (const n of pts) s.pts.push(n);
      sheet.numbers += pts.length;
      this.cast({ t: "more", id: s.id, pts }, key, c);
      this.trim(sheet);
    }
  }

  /** Wie aus einem Beutel gezogen: Erst wenn alle Nummern dran waren, geht es von vorn los. Nie zweimal dieselbe hintereinander. Die typische kommt zuerst. */
  private next(key: SheetId, sheet: Sheet): number {
    if (sheet.variant < 0) return 0;
    const all = Array.from({ length: SHOWS[key] ?? VARIANTS }, (_, i) => i);
    sheet.seen.push(sheet.variant);
    let rest = all.filter((v) => !sheet.seen.includes(v));
    if (!rest.length) { sheet.seen = [sheet.variant]; rest = all.filter((v) => v !== sheet.variant); }
    return rest[Math.floor(this.random() * rest.length)];
  }

  private play(key: SheetId, on: boolean): void {
    const sheet = this.sheet(key);
    if (sheet.playing === on) return;
    sheet.playing = on;
    if (on) sheet.variant = this.next(key, sheet);
    this.cast({ t: "play", on, variant: Math.max(0, sheet.variant) }, key);
  }

  /** Für das Malen allein: Dort läuft dieser Raum im Browser, und das Album (client/album.ts) hebt die Bilder auf */
  take(key: SheetId): Stroke[] { return (this.sheets.get(key)?.strokes ?? []).map(wire); }
  /** Anderes Bild auf dasselbe Blatt legen, leer oder ein aufgehobenes. Ungültige Striche fallen weg. */
  lay(c: Conn, key: SheetId, strokes: unknown[]): void {
    const sheet = this.sheet(key);
    sheet.strokes = []; sheet.undone = []; sheet.numbers = sheet.low = 0; sheet.playing = false;
    for (const v of strokes) { this.begin(c, key, sheet, v); for (const s of sheet.strokes.slice(-1)) s.done = true; }
    this.spread(key, sheet.strokes, c);
  }
  /** Ganzes Blatt neu an alle, die es offen haben */
  private spread(key: SheetId, strokes: Stroke[], except?: Conn): void {
    this.cast({ t: "sheet", sheet: key, strokes: strokes.map(wire) }, key, except);
    for (const [c, on] of this.conns) if (on === key) this.told.delete(c);
    this.steps(key);
  }
  /** Sagt jedem Tablet auf dem Blatt, ob Zurück und Vor gerade etwas bewirken. Nur wenn sich etwas ändert. */
  private steps(key: SheetId): void {
    const sheet = this.sheet(key);
    for (const [c, on] of this.conns) {
      if (on !== key || c.watch) continue;
      const back = sheet.strokes.findLastIndex((s) => s.pid === c.pid && s.done) >= sheet.low, forth = sheet.undone.some((s) => s.pid === c.pid), now = `${back}${forth}`;
      if ((this.told.get(c) ?? "falsefalse") === now) continue;
      this.told.set(c, now);
      c.send(JSON.stringify({ t: "steps", back, forth } satisfies ServerMsg));
    }
  }
  private push(sheet: Sheet, s: Kept): void {
    sheet.strokes.push(s);
    sheet.numbers += s.pts.length;
    sheet.low = Math.max(sheet.low, sheet.strokes.length - UNDO_WINDOW);
  }

  private begin(c: Conn, key: SheetId, sheet: Sheet, v: unknown): void {
    const q = parse(v);
    if (!q) return;
    // Nach einem Funkloch schickt das Tablet angefangene Striche noch einmal ganz
    const old = sheet.strokes.findIndex((s) => s.id === q.id);
    if (old >= 0 && sheet.strokes[old].pid !== c.pid) return;
    if (sheet.strokes.filter((s) => s.by === c && !s.done).length >= MAX_FINGERS) return;
    const s: Kept = { ...q, done: false, pid: c.pid, by: c };
    if (old >= 0) { sheet.numbers += s.pts.length - sheet.strokes[old].pts.length; sheet.strokes[old] = s; }
    else {
      this.push(sheet, s);
      // Wer weitermalt, kann das Zurückgenommene nicht mehr vorholen
      sheet.undone = sheet.undone.filter((q) => q.pid !== c.pid);
    }
    this.cast({ t: "begin", stroke: wire(s) }, key, c);
    this.trim(sheet);
    this.steps(key);
  }

  /** Speicher begrenzen: Ganz alte Striche fallen weg. Wer schon malt, behält sie im Bild. */
  private trim(sheet: Sheet): void {
    while (sheet.numbers > this.maxSheet && sheet.strokes[0]?.done) { sheet.numbers -= sheet.strokes.shift()!.pts.length; sheet.low = Math.max(0, sheet.low - 1); }
  }

  private sheet(key: SheetId): Sheet {
    let s = this.sheets.get(key);
    if (!s) this.sheets.set(key, (s = { strokes: [], numbers: 0, undone: [], low: 0, playing: false, variant: -1, seen: [] }));
    return s;
  }

  private show(c: Conn, key: SheetId): void {
    const sheet = this.sheet(key);
    if (!this.count()[key]) sheet.playing = false; // alle waren weg
    this.conns.set(c, key);
    c.send(JSON.stringify({ t: "sheet", sheet: key, strokes: sheet.strokes.map(wire) } satisfies ServerMsg));
    this.told.delete(c);
    this.steps(key);
    if (sheet.playing) c.send(JSON.stringify({ t: "play", on: true, variant: Math.max(0, sheet.variant) } satisfies ServerMsg));
  }

  /** Finger, die beim Abbruch oder Blattwechsel noch lagen */
  private finish(c: Conn): void {
    const key = this.conns.get(c);
    if (!key) return;
    for (const s of this.sheet(key).strokes) if (s.by === c && !s.done) { s.done = true; this.cast({ t: "end", id: s.id }, key, c); }
    this.steps(key);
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
    this.direct();
  }

  /** Wer allein malt, ist auf dem Fernseher zu sehen, solange niemand zusammen malt. again: alles noch einmal schicken lassen */
  private direct(again = false): void {
    const tvs = [...this.conns.keys()].filter((c) => c.watch);
    if (!this.star || !this.solos.has(this.star)) this.star = [...this.solos].at(-1) ?? null;
    const next = tvs.length && !this.busiest() ? this.star : null;
    if (next === this.live && !again) return;
    if (this.live && this.live !== next) this.live.send(JSON.stringify({ t: "mirror", on: false } satisfies ServerMsg));
    this.live = next;
    if (!next) return;
    for (const tv of tvs) this.conns.set(tv, null); // hört nicht mehr auf gemeinsame Blätter
    next.send(JSON.stringify({ t: "mirror", on: true } satisfies ServerMsg));
  }

  private cast(m: ServerMsg, key?: SheetId, except?: Conn): void {
    const text = JSON.stringify(m);
    for (const [c, on] of this.conns) if (c !== except && (!key || on === key)) c.send(text);
  }
}
