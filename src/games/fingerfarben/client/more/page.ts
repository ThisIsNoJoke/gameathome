// client/more/page.ts — Bilder aus benannten Teilen: Aus einer Beschreibung werden Ausmalbild (pictures.ts) und Bühnenfigur (play/more.ts) zugleich
import { box, cloud, o, sun } from "../forms";

export type P2 = [number, number];
/** Ein Stück der Figur. Der Anfang des Namens sagt, wie es sich bewegt: bein, kopf, schwanz, ohr, arm, fluegel, rad, rotor, flosse, licht … (play/more.ts) */
export type Bit = { name: string; /** Drehpunkt */ at: P2; areas: string[]; ink?: string[]; black?: string[]; /** Hängt an diesem Teil statt an der Figur */ on?: string };
/** Wie es sich fortbewegt */
export type Gait = "walk" | "drive" | "fly" | "swim" | "sail" | "toy";
/** Was mit dem Gegenstück geschieht */
export type Plot = "ball" | "snack" | "friend" | "hat" | "sneeze" | "over" | "honk" | "load" | "lift" | "push" | "fetch" | "visit" | "chase" | "parts";
export type Page = {
  name: string; en: string; gait: Gait; plot: Plot; /** Hüpft statt zu laufen, oder hat es nie eilig */ step?: "hop" | "slow";
  /** So herum ist es gemalt: -1 schaut nach links */ faces: -1 | 1;
  /** Größe auf der Bühne */ scale: number;
  /** Wo es steht (Füße) oder schwebt (Mitte) */ at: P2;
  /** Sonne oder Mond: Mitte und Halbmesser */ sun?: [number, number, number];
  clouds?: [number, number, number][];
  /** Was sonst noch am Himmel oder ganz hinten ist, bleibt auf der Bühne dort */ far?: { at: P2; areas: string[] }[];
  hill?: string; floor: string; /** Oberkante des Bodens vorn */ level: number;
  bits: Bit[];
  /** Das Gegenstück: Ball, Futter, Freund. Drehpunkt unten. */ thing?: Bit;
  /** Hier gehört das Gegenstück auf den Kopf, ins Maul oder an den Haken */ spot?: P2;
};
export type More = { ink?: string[]; black?: string[]; on?: string };
export const bit = (name: string, at: P2, areas: string | string[], more: More = {}): Bit => ({ name, at, areas: typeof areas === "string" ? [areas] : areas, ...more });

/** Wiese, Sand, Schnee: leicht gewellte Kante */
export const ground = (y: number, wave = 30) => `M0 ${y}C400 ${y - wave} 900 ${y + wave} 1600 ${y - wave / 2}V1200H0Z`;
export const road = (y = 1005) => `M0 ${y}H1600V1200H0Z`;
export const hills = (y: number) => `M0 ${y}C260 ${y - 170} 520 ${y - 30} 800 ${y - 70}S1360 ${y - 210} 1600 ${y - 60}V1200H0Z`;
/** Bein: oben im Körper, unten rund */
export const leg = (x: number, y: number, w: number, h: number) => box(x - w / 2, y, w, h, Math.round(w * 0.42));
/** Weißes Auge mit Pupille. to: wohin es schaut */
export const eye = (x: number, y: number, r: number, to = 0, tall = 1.15) => ({ area: o(x, y, r, Math.round(r * tall)), pupil: o(x + to * r * 0.3, y + r * 0.1, Math.round(r * 0.5), Math.round(r * 0.58)) });
export const wheel = (name: string, x: number, y: number, r: number, hub = Math.round(r * 0.45), on?: string): Bit => bit(name, [x, y], [o(x, y, r), o(x, y, hub)], on ? { on } : {});

/** Reihenfolge auf dem Blatt, von hinten nach vorn. Die Nummern brauchen pictures.ts und play/more.ts gemeinsam. */
export function layers(p: Page) {
  const areas: string[] = [], ink: string[] = [], black: string[] = [];
  const put = (list: string[], into: string[]) => list.map((d) => into.push(d) - 1);
  const sky = p.sun ? put([sun(...p.sun)], areas)[0] : -1, clouds = put((p.clouds ?? []).map((c) => cloud(...c)), areas), far = (p.far ?? []).map((f) => put(f.areas, areas));
  const hill = p.hill ? put([p.hill], areas)[0] : -1, floor = put([p.floor], areas)[0];
  const lay = (b: Bit) => ({ bit: b, areas: put(b.areas, areas), ink: put(b.ink ?? [], ink), black: put(b.black ?? [], black) });
  const bits = p.bits.map(lay), thing = p.thing ? lay(p.thing) : null;
  return { areas, ink, black, sky, clouds, far, hill, floor, bits, thing };
}
