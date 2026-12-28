// src/games/breitseite/pack.ts — Stände binär gepackt. Was sich ständig bewegt (Schiffe, Truppen, Schüsse), geht als Tabelle ganzer
// Zahlen über die Leitung: je Zeile ein Byte, das die geänderten Spalten nennt, dann nur deren Unterschiede, meist ein Byte je Wert.
// Ein fahrender Kutter braucht so rund 4 Byte, einer im Gefecht 1 bis 2. Seltenes (Käufe, Türme, Aufträge) hängt als Text hinten dran.
import { diff, patch, type Wire } from "../../kit/delta";
import type { HeroView, Snap } from "./engine";

/** Ganze Zahlen bis 32 Bit, vorn die Kennung, höchstens sieben weitere Spalten */
export type Row = readonly number[];
/** x und y in 1/FINE Einheiten, dir in 1/TURN, hp in Prozent */
export type BoatRow = readonly [id: number, kind: number, team: number, x: number, y: number, dir: number, hp: number];
export const FINE = 20, TURN = 40;
const GONE = 128;

/** Kleine Zahlen brauchen ein Byte, größere mehr; Vorzeichen steckt im untersten Bit */
class Writer {
  readonly out: number[] = [];
  put(v: number): void { let z = ((v << 1) ^ (v >> 31)) >>> 0; while (z > 127) { this.out.push((z & 127) | 128); z >>>= 7; } this.out.push(z); }
  /** Zeilen behalten ihre Reihenfolge, neue stehen immer am Ende */
  rows(was: readonly Row[], now: readonly Row[]): void {
    let k = 0;
    for (const a of was) {
      const b = now[k];
      if (!b || b[0] !== a[0]) { this.out.push(GONE); continue; }
      k++;
      const at = this.out.push(0) - 1;
      for (let c = 1; c < b.length; c++) if (a[c] !== b[c]) { this.out[at] |= 1 << (c - 1); this.put(b[c] - a[c]); }
    }
    this.put(now.length - k);
    for (; k < now.length; k++) for (const v of now[k]) this.put(v);
  }
}
class Reader {
  private i = 0;
  constructor(private readonly b: Uint8Array) {}
  take(): number { let z = 0, shift = 0, b = 0; do { b = this.b[this.i++]; z |= (b & 127) << shift; shift += 7; } while (b & 128); return (z >>> 1) ^ -(z & 1); }
  /** width: Spalten je Zeile samt Kennung. was bleibt unverändert */
  rows(was: readonly Row[], width: number): Row[] {
    const rows: Row[] = [];
    for (const a of was) {
      const mask = this.b[this.i++];
      if (mask & GONE) continue;
      rows.push(mask ? a.map((v, c) => (c && mask & (1 << (c - 1)) ? v + this.take() : v)) : a);
    }
    for (let n = this.take(); n > 0; n--) rows.push(Array.from({ length: width }, () => this.take()));
    return rows;
  }
  rest(): Uint8Array { return this.b.subarray(this.i); }
}
export function packRows(was: readonly Row[], now: readonly Row[]): Uint8Array { const w = new Writer(); w.rows(was, now); return Uint8Array.from(w.out); }
export const unpackRows = (was: readonly Row[], data: Uint8Array, width: number): Row[] => new Reader(data).rows(was, width);

const cent = (v: number) => Math.round(v * 100);
const heroRow = (h: HeroView, i: number): Row => [i, cent(h.x), cent(h.y), cent(h.d), cent(h.v), h.q, h.hp, h.au];
const calm = ({ x, y, d, v, q, hp, au, ...rest }: HeroView) => rest;
type Event = Snap["ev"][number];
const isShot = (e: Event) => e[0] === "s";

/** Reihenfolge: Restzeit, Schiffe, Truppen (falls neu), Schüsse, dann Seltenes als Text: r = Geändertes, e = übrige Ereignisse */
export const wire: Wire<Snap> = {
  diff(a, b) {
    const { p: pa, c: ca, ev: _, tm: ta, ...ra } = a, { p: pb, c: cb, ev, tm, ...rb } = b, w = new Writer();
    w.put(Math.round((tm - ta) * 10));
    w.rows(pa.map(heroRow), pb.map(heroRow));
    // Truppen werden nur in jedem zweiten Takt neu gesammelt: dieselbe Liste heißt nichts Neues
    w.put(Number(ca !== cb)); if (ca !== cb) w.rows(ca, cb);
    w.rows([], ev.filter(isShot).map(([, from, to, g, left, slot]) => [from, to, g, cent(left as number), slot] as number[]));
    const e = ev.filter((q) => !isShot(q)), r = diff({ ...ra, p: pa.map(calm) }, { ...rb, p: pb.map(calm) });
    const text = r === undefined && !e.length ? [] : new TextEncoder().encode(JSON.stringify({ r, e: e.length ? e : undefined }));
    const out = new Uint8Array(w.out.length + text.length);
    out.set(w.out); out.set(text, w.out.length);
    return out;
  },
  patch(a, d) {
    const q = new Reader(d), tm = Math.round(a.tm * 10 + q.take()) / 10, rows = q.rows(a.p.map(heroRow), 8), c = q.take() ? q.rows(a.c, 7) as unknown as BoatRow[] : a.c;
    const shots = q.rows([], 5).map(([from, to, g, left, slot]): Event => ["s", from, to, g, left / 100, slot]), text = q.rest();
    const { r, e = [] } = text.length ? JSON.parse(new TextDecoder().decode(text)) as { r?: unknown; e?: Event[] } : {}, s = patch(a, r);
    return {
      ...s, tm, c, ev: [...shots, ...e],
      p: s.p.map((h, i) => { const [, x, y, dir, v, seq, hp, au] = rows[i]; return { ...h, x: x / 100, y: y / 100, d: dir / 100, v: v / 100, q: seq, hp, au }; }),
    };
  },
};
