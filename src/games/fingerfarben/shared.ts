// src/games/fingerfarben/shared.ts — Was Server und Browser gemeinsam kennen
/** Alle Geräte malen auf demselben gedachten Blatt, darum sieht das Bild überall gleich aus */
export const W = 1600, H = 1200;

/** Gedämpft wie echte Farben aus dem Kasten */
export const COLORS = ["#c4493b", "#db8440", "#eabf4b", "#a3b955", "#56906a", "#4f9d98", "#4a82b8", "#7c69a6", "#db8b9e", "#8b6547", "#ecbd98", "#45444d"];
/** Farbe wandert mit dem Strich durch den Regenbogen */
export const RAINBOW = COLORS.length;
export const SIZES = [26, 60, 120];
export const TEXTURES = ["Glatt", "Wachsmalstift", "Glitzer", "Punkte", "Streifen", "Sterne", "Herzen", "Karo", "Wellen", "Fell", "Mauer", "Schuppen"];
export const ERASER = TEXTURES.length;
/** Echte Farbe (client/brush.ts): Der Strich folgt Richtung und Tempo des Fingers. Hinten angehängt, damit alte Bilder weiter stimmen. */
export const WATER = ERASER + 1, FINGER = ERASER + 2;
/** Diese beiden Muster stehen nicht mehr in der Leiste, echte Farbe hat ihren Platz. Alte Bilder zeigen sie weiter. */
export const RETIRED = [0, 1];

/** Blätter: Tablets auf demselben Blatt malen zusammen. Die Reihenfolge ist die der Auswahl. */
export const SHEETS = ["leer", "leer-2", "bagger", "radlader", "kipper", "mischer", "kran", "walze", "traktor", "feuerwehr", "zug", "flugzeug", "rennwagen", "rennen", "polizei", "krankenwagen", "bus", "motorrad", "monstertruck", "muellauto", "gueterzug", "hubschrauber", "taxi", "lkw", "eiswagen", "wohnmobil", "cabrio", "abschlepper", "maehdrescher", "gabelstapler", "planierraupe", "roller", "fahrrad", "strassenbahn", "mondauto", "uboot", "dampfer", "ballon", "doppeldecker", "ufo", "marienkaefer", "krake", "fisch", "wal", "delfin", "hai", "seepferdchen", "krebs", "qualle", "schmetterling", "biene", "papagei", "katze", "hund", "hase", "fuchs", "baer", "loewe", "elefant", "giraffe", "zebra", "kuh", "schwein", "schaf", "pferd", "huhn", "ente", "frosch", "maus", "igel", "affe", "panda", "krokodil", "schlange", "schnecke", "nilpferd", "eichhoernchen", "dino", "langhals", "trex", "triceratops", "flugsaurier", "schildkroete", "pinguin", "eule", "roboter", "einhorn", "drache", "monster", "geist", "teddy", "schloss", "torte", "apfelbaum", "haus", "auto", "rakete", "boot", "blume", "eis", "schneemann", "formen"] as const;
export type SheetId = (typeof SHEETS)[number];

/** So viele Bewegungen gibt es beim Zauberstab. 0 = die typische des Bilds, der Rest passt auf alle. */
export const VARIANTS = 6;
/** Bilder mit eigenen Nummern (client/shows.ts): so viele gibt es. Alle anderen haben VARIANTS. */
export const SHOWS: Partial<Record<SheetId, number>> = { bagger: 5, radlader: 3, kipper: 3, mischer: 3, walze: 3, kran: 3, traktor: 4, muellauto: 3, feuerwehr: 5, zug: 3, flugzeug: 4, rennwagen: 4, rennen: 3, polizei: 3, krankenwagen: 3, bus: 3, motorrad: 3, monstertruck: 3, gueterzug: 3, hubschrauber: 3, auto: 5, schildkroete: 3, pinguin: 3, eule: 3, roboter: 3, marienkaefer: 3, krake: 3, fisch: 5, schmetterling: 4, katze: 4, dino: 4, haus: 3, rakete: 4, boot: 3, blume: 3, eis: 4, schneemann: 3, formen: 3 };

/** Obergrenze für die Fläche eines Ausmalbilds */
export const MAX_REGION = 60;
/** Strich darf über alle Linien */
export const FREE = -2;
/** Nur unter den letzten Strichen lässt sich etwas zurücknehmen, ältere backt der Browser ins Bild ein */
export const UNDO_WINDOW = 40;
/** Zahlen (x und y einzeln gezählt) je Strich und je Blatt */
export const MAX_STROKE = 20_000, MAX_SHEET = 400_000;

export type Stroke = {
  id: string;
  tex: number;
  color: number;
  size: number;
  /** Fläche des Ausmalbilds, in der der Strich bleibt; -1 = Hintergrund, FREE = überall */
  region: number;
  /** x, y, x, y … */
  pts: number[];
  done: boolean;
};

export type ServerMsg =
  | { t: "sheet"; sheet: SheetId; strokes: Stroke[] }
  | { t: "begin"; stroke: Stroke }
  | { t: "more"; id: string; pts: number[] }
  | { t: "end"; id: string }
  | { t: "undo"; id: string }
  /** Nur an das eigene Tablet: Geht es gerade einen Schritt zurück oder vor? */
  | { t: "steps"; back: boolean; forth: boolean }
  | { t: "play"; on: boolean; variant: number }
  | { t: "who"; count: Partial<Record<SheetId, number>> }
  /** An ein Tablet, das allein malt: Fernseher schaut zu, bitte alles übertragen (oder damit aufhören) */
  | { t: "mirror"; on: boolean }
  | { t: "quit" };

/** Was ein Tablet, das allein malt, an den Fernseher weiterreicht */
export type MirrorMsg = Extract<ServerMsg, { t: "sheet" | "begin" | "more" | "end" | "undo" | "play" }>;

export type ClientMsg =
  | { t: "open"; sheet: SheetId }
  | { t: "begin"; stroke: Stroke }
  | { t: "more"; id: string; pts: number[] }
  | { t: "end"; id: string }
  | { t: "play"; on: boolean }
  /** Malt allein. wand: gerade den Zauberstab benutzt */
  | { t: "solo"; wand: boolean }
  | { t: "mirror"; m: MirrorMsg }
  | { t: "undo" } | { t: "redo" } | { t: "clear" } | { t: "quit" };
