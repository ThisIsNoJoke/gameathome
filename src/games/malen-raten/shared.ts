// src/games/malen-raten/shared.ts — was Server und Browser beide kennen. Keine Begriffe hier hinein.
export const W = 1200, H = 900;
export const COLORS = 12, WIDTHS = 4;
/** Ablauf eines Zuges: 3-2-1, Begriff zeigen, malen, auflösen */
export const READY_MS = 3_000, SHOW_MS = 5_000;
export const OPTIONS = {
  rounds: { label: "Runden", values: [["1", "1"], ["2", "2"], ["3", "3"]], standard: "2" },
  time: { label: "Zeit zum Malen", values: [["30", "30 s"], ["45", "45 s"], ["60", "60 s"]], standard: "45" },
  words: { label: "Begriffe", values: [["leicht", "Leicht"], ["gemischt", "Gemischt"], ["schwer", "Schwer"]], standard: "gemischt" },
} as const;
export type OptionKey = keyof typeof OPTIONS;
export const CATS = {
  tiere: "Tiere", essen: "Essen und Trinken", natur: "Pflanzen und Natur", wetter: "Wetter und Weltall", wohnen: "Haus und Wohnen", kleidung: "Kleidung und Mode", verkehr: "Fahrzeuge und Verkehr",
  orte: "Orte und Gebäude", berufe: "Berufe und Menschen", sport: "Sport", musik: "Musik und Kunst", technik: "Werkzeug und Technik", schule: "Schule und Büro", freizeit: "Spielzeug und Freizeit",
  feste: "Feste und Bräuche", fantasie: "Märchen und Fantasie", koerper: "Körper und Gesundheit", tun: "Tätigkeiten", gefuehle: "Gefühle und Zustände", sprueche: "Redensarten",
} as const;
export type Cat = keyof typeof CATS;

/** ["s", Farbe, Breite, x, y, …] Strich, ["p", x, y, …] Fortsetzung, ["f", Farbe, x, y] Füllen, ["x"] alles weg, ["u"] zurück */
export type Ink = [string, ...number[]];
export type Phase = "lobby" | "ready" | "show" | "draw" | "reveal" | "end";
export type StateMsg = {
  t: "state"; code: string; phase: Phase; you: number; boss: boolean; settings: Record<OptionKey, string>; cats: Cat[]; round: number; rounds: number; left: number; total: number;
  players: { name: string; color: number; score: number; gain: number; on: boolean; got: boolean }[]; drawer: number; word: string; mask: string;
  /** Kategorie des Begriffs, sehen alle */
  cat: Cat | ""; swap: boolean; waiting: boolean;
};
