// client/play/script.ts — Was eine Geschichte der Bühne sagt
import type { Theater } from "./theater";
import type { P2 } from "./cut";
import type { Kind, Thing } from "./thing";

/** Geschichten laufen als Generator: jedes yield ist ein Bild weiter. Wird die Hauptfigur festgehalten, wartet die Geschichte einfach. */
export type Act = Generator<void, void, void>;
export type Piece = {
  /** Nummern der Formen in pictures.ts. Ohne: unsichtbarer Halter für andere Teile. */ areas?: number[];
  /** Nur ein Stück des Pfads: bei der Sonne die Scheibe oder die Strahlen */ part?: "first" | "rest";
  /** Nur die linke oder rechte Hälfte, am Drehpunkt geteilt: faltet sich wie ein Flügel */ half?: -1 | 1;
  /** Aus Tusche statt aus Farbe: gefüllte Kleinigkeit (pictures.ts black) oder Linie (ink) als eigenes Teil */ dark?: number; line?: number; /** nur dieses Stück der Linie */ bit?: number[];
  ink?: number[]; black?: number[];
  /** Drehpunkt auf dem Blatt */ pivot: P2;
  /** Strichstärke für Teile, die später sehr groß werden */ pen?: number;
  thick?: number; on?: string; deep?: number; kind?: Kind; step?: number;
};
export type Land = {
  /** Form, deren Kante hinten steht. -1: keine, das Blatt selbst knickt nach vorn. */ ridge: number; /** so weit rutscht sie dabei nach unten, wenn sie hoch oben gemalt ist */ sink?: number;
  /** Form, mit der der Boden bemalt ist, und der Streifen davon (oben, unten) */ floor: number; /** liegt darauf, etwa Fahrbahnstreifen */ marks?: number[]; band: P2;
  /** So oft läuft der Streifen nach vorn hin und zurück. fold: Die Form selbst klappt als Boden nach vorn (Straße). */ rows?: number; fold?: boolean;
};
export type Play = {
  lead: Thing;
  /** Der kleine Film zu Beginn */ film(): Act;
  /** In jedem Bild, auch während gespielt wird */ update?(dt: number): void;
  /** Läuft gerade nichts: Soll jetzt etwas geschehen? */ watch?(): Act | null;
  /** Nach einer Weile Ruhe */ idle?(): Act;
  /** Losgelassen. true: Die Geschichte kümmert sich. */ drop?(t: Thing): boolean;
  taken?(t: Thing): void;
  /** Gelandet */ landed?(t: Thing): void;
  /** Nur angetippt */ tap?(t: Thing): Act | void;
  /** Worauf dieses Ding landet, sonst der Boden */ floor?(t: Thing): number | undefined;
};
export type Script = { pieces: Record<string, Piece>; land?: Land; /** Größe der Figuren */ scale: number; setup(st: Theater): Play };
