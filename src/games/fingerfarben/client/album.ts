// client/album.ts — Meine Bilder: jedes angefangene Bild bleibt liegen und lässt sich weitermalen. Nur beim Malen allein.
import { SHEETS, type SheetId, type Stroke } from "../shared";

export type Art = { id: string; sheet: SheetId; /** zuletzt gemalt */ at: number; /** kleines Vorschaubild */ thumb: string; ink: Packed[]; /** Der Zauberknopf war hier schon voll und bleibt es, auch nach dem Radieren */ magic?: boolean };
type Packed = [id: string, tex: number, color: number, size: number, region: number, pts: string];

// Punkte als Abstand zum vorigen, je Zahl ein Zeichen: Ein ganzes Bild bleibt so klein genug für den Browserspeicher
const ZERO = 2300;
const pack = (pts: number[]): string => { let s = ""; for (let i = 0; i < pts.length; i++) s += String.fromCharCode(ZERO + pts[i] - (i > 1 ? pts[i - 2] : 0)); return s; };
const unpack = (s: string): number[] => { const p: number[] = []; for (let i = 0; i < s.length; i++) p.push(s.charCodeAt(i) - ZERO + (i > 1 ? p[i - 2] : 0)); return p; };

export const strokesOf = (a: Art): Stroke[] => a.ink.map(([id, tex, color, size, region, pts]) => ({ id, tex, color, size, region, pts: unpack(pts), done: true }));

export class Album {
  readonly arts = new Map<string, Art>();
  /** Zuletzt offen: damit geht es beim nächsten Mal weiter */
  last = "";
  constructor(private readonly write: (text: string) => boolean, private readonly fresh: () => string) {}

  /** Neueste zuerst */
  get list(): Art[] { return [...this.arts.values()].sort((a, b) => b.at - a.at); }

  load(text: string): void {
    let v: unknown;
    try { v = JSON.parse(text); } catch { return; }
    // Früher gab es je Blatt genau ein Bild
    if (Array.isArray(v)) { for (const [i, e] of v.entries()) if (Array.isArray(e) && SHEETS.includes(e[0]) && Array.isArray(e[1])) this.put(this.fresh(), e[0], e[1] as Stroke[], "", i); return; }
    const { arts, last } = (v ?? {}) as { arts?: Art[]; last?: string };
    if (!Array.isArray(arts)) return;
    for (const a of arts) if (a && typeof a.id === "string" && SHEETS.includes(a.sheet) && Array.isArray(a.ink)) this.arts.set(a.id, a);
    this.last = typeof last === "string" ? last : "";
  }
  put(id: string, sheet: SheetId, strokes: Stroke[], thumb: string, at = Date.now(), magic = false): void {
    if (!strokes.length) { this.arts.delete(id); return; }
    this.arts.set(id, { id, sheet, at, thumb, ink: strokes.map((s) => [s.id, s.tex, s.color, s.size, s.region, pack(s.pts)]), ...(magic && { magic }) });
  }
  /** Was sich nicht geändert hat, wird nicht noch einmal umgewandelt: So kostet Speichern auch bei vielen Bildern kaum etwas */
  private readonly texts = new WeakMap<Art, { thumb: string; text: string }>();
  private text(a: Art): string {
    let t = this.texts.get(a);
    if (t?.thumb !== a.thumb) this.texts.set(a, (t = { thumb: a.thumb, text: JSON.stringify(a) }));
    return t!.text;
  }
  /** false: Der Speicher ist voll, der letzte Stand bleibt erhalten */
  save(): boolean { return this.write(`{"v":2,"last":${JSON.stringify(this.last)},"arts":[${[...this.arts.values()].map((a) => this.text(a)).join()}]}`); }
}
