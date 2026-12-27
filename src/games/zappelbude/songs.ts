// src/games/zappelbude/songs.ts — Eigene Lieder als Noten. Der Klang entsteht in client/synth.ts, alles selbst komponiert.

export type Song = {
  id: string; title: string; style: string; bpm: number; bars: number;
  /** Grundton als MIDI-Nummer (Bass) */
  root: number;
  /** Akkorde je Takt: Abstand zum Grundton und Dreiklang */
  chords: readonly (readonly [number, "dur" | "moll"])[];
  kit: "disco" | "elektro" | "polka" | "grusel";
  /** 16 Sechzehntel: Bass (Abstand zum Akkordton, null = Pause) */
  bass: readonly (number | null)[];
  /** Melodien für Strophe und Refrain, je zwei oder vier Takte mit 16 Sechzehnteln: Abstand zum Grundton + 24, "." = Pause, "-" = halten */
  verse: string; chorus: string;
  lead: "saege" | "rechteck" | "akkordeon" | "geist";
  swing: number;
};
const _ = null;

export const SONGS: readonly Song[] = [
  { id: "zuckerwatte", title: "Zuckerwatte", style: "Disco", bpm: 118, bars: 40, root: 33, kit: "disco", swing: 0.08,
    chords: [[0, "moll"], [5, "dur"], [-2, "dur"], [3, "dur"]],
    bass: [0, _, 12, _, 0, _, 12, 0, _, 0, 12, _, 0, _, 12, 10],
    verse: "0 . 3 . 5 . 7 - . . 5 3 . 0 . . | 5 . 5 . 3 . 0 - . . . . 3 5 3 . | 2 . 2 . 5 . 7 - . . 5 2 . -2 . . | 3 - - . 7 - - . 10 - - . 7 . 5 .",
    chorus: "12 - . 12 . 10 7 . 10 - . 7 . 5 . . | 12 - . 12 . 10 9 . 5 - - . . . 7 9 | 10 - . 10 . 9 7 . 5 - . 7 . 2 . . | 3 - 5 - 7 - 10 - 7 - - - . . 10 .",
    lead: "saege" },
  { id: "autoscooter", title: "Autoscooter", style: "Elektro", bpm: 128, bars: 44, root: 29, kit: "elektro", swing: 0,
    chords: [[0, "moll"], [0, "moll"], [-4, "dur"], [-2, "dur"]],
    bass: [_, _, 0, 0, _, _, 0, 0, _, _, 0, 0, _, 12, 0, 0],
    verse: "0 . . 0 . . 3 . 0 . . 0 . 7 . . | 0 . . 0 . . 3 . 5 . 3 . 0 . . . | -4 . . -4 . . 0 . 3 . . 3 . 8 . . | -2 . . -2 . . 2 . 5 . 7 . 5 . 2 .",
    chorus: "12 . 12 15 . 12 . 19 . 17 . 15 12 . 15 . | 12 . 12 15 . 12 . 10 . 12 . . . . . . | 8 . 8 12 . 15 . 20 . 19 . 15 12 . 15 . | 10 . 10 14 . 17 . 19 - 17 - 14 - 10 . .",
    lead: "rechteck" },
  { id: "karussell", title: "Karussellpolka", style: "Bumm-Tschak", bpm: 132, bars: 44, root: 36, kit: "polka", swing: 0,
    chords: [[0, "dur"], [0, "dur"], [7, "dur"], [0, "dur"], [5, "dur"], [0, "dur"], [7, "dur"], [0, "dur"]],
    bass: [0, _, _, _, _, _, _, _, 7, _, _, _, _, _, _, _],
    verse: "12 . 16 . 19 . 16 . 12 . 16 . 19 - - . | 21 . 19 . 16 . 19 . 16 . 12 . 16 - - . | 14 . 17 . 19 . 17 . 14 . 11 . 14 - - . | 16 . 14 . 12 . 11 . 12 - - . . . . .",
    chorus: "24 - - 23 24 - 19 - 16 - 19 - 24 - - - | 24 - - 23 24 - 28 - 26 - 24 - 19 - - - | 23 - - 21 23 - 19 - 17 - 19 - 23 - - - | 24 . 23 . 21 . 19 . 16 . 19 . 12 - - .",
    lead: "akkordeon" },
  { id: "geisterbahn", title: "Geisterbahn", style: "Gruselfunk", bpm: 102, bars: 36, root: 31, kit: "grusel", swing: 0.18,
    chords: [[0, "moll"], [0, "moll"], [1, "dur"], [-5, "dur"]],
    bass: [0, _, _, 0, _, _, 12, _, 0, _, 10, _, 7, 6, 5, 3],
    verse: ". . 12 - 13 - 12 - . . 7 - 6 - 7 - | . . . . . . . . 0 . 3 . 6 . 7 . | . . 13 - 15 - 13 - . . 8 - 7 - 8 - | 7 - - - 6 - - - 7 - - - 11 - - -",
    chorus: "12 - - 11 12 - . 15 - - 12 - 7 - . . | 12 - - 11 12 - . 18 - 17 - 15 - 12 . . | 13 - - 12 13 - . 17 - - 13 - 8 - . . | 14 - - 13 14 - . 11 - 7 - 6 7 - - .",
    lead: "geist" },
];
export const SONG: ReadonlyMap<string, Song> = new Map(SONGS.map((s) => [s.id, s]));

/** Takt i gehört zum Refrain? Passt zu den Achtergruppen des Tanzes (zwei Takte Vorspiel). */
export const isChorus = (bar: number): boolean => bar >= 2 && ((bar - 2) >> 3) % 2 === 1;

export type Note = { step: number; len: number; note: number };
/** Melodietext in Noten zerlegen */
export function parseMelody(text: string): Note[] {
  const out: Note[] = [];
  text.replace(/\|/g, " ").trim().split(/\s+/).forEach((c, step) => {
    if (c === "-") { if (out.length) out[out.length - 1].len++; }
    else if (c !== ".") out.push({ step, len: 1, note: Number(c) });
  });
  return out;
}
