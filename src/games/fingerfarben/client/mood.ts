// client/mood.ts — Was die laufende Nummer den Körperteilen zuruft (Kopf, Flügel, Kugeln …). Vor jeder Figur neu gesetzt.
export type Mood = {
  /** Kopf: Neigung und Blick statt des üblichen Nickens */ nod?: number; look?: number;
  /** Beine: 0 = steht, 1 = läuft */ walk?: number;
  /** Flügel: Winkel statt des üblichen Schlags */ wings?: number;
  /** Triebwerk: Länge der Flamme */ fire?: number;
  /** Eiskugeln und Kirsche: links, rechts, oben. Versatz [x, y] */ scoops?: [number, number][];
  /** Kran: Ausleger drehen, Laufkatze (0 = außen bis 1 = am Turm), Last senken */ jib?: number; cart?: number; drop?: number;
  /** Oberwagen des Baggers dreht zusätzlich */ turn?: number;
};
export const mood: Mood = {};
export const calm = (): void => { for (const k of Object.keys(mood)) delete mood[k as keyof Mood]; };
