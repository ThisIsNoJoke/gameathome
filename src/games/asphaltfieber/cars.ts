// src/games/asphaltfieber/cars.ts — Welche Autos es gibt. Alle fahren gleich, nur das Aussehen unterscheidet sich.
export const CARS = [
  { id: "wiesel", name: "Wiesel", text: "Heutiges Stock Car, glatt und breit" },
  { id: "ziegel", name: "Ziegel", text: "Kantige Limousine aus den Achtzigern" },
  { id: "kondor", name: "Kondor", text: "Spitze Nase, haushoher Flügel, Siebziger" },
  { id: "packesel", name: "Packesel", text: "Pick-up mit Ladefläche" },
  { id: "komet", name: "Komet", text: "Flacher Sportwagen" },
] as const;
/** So viele davon sind Stock Cars (die ersten); Computer fahren nur diese */
export const STOCK = 4;
export const carIndex = (id: unknown): number => CARS.findIndex((c) => c.id === id);
