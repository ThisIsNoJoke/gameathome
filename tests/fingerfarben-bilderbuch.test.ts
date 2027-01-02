import { expect, test } from "bun:test";
import { Album } from "../src/games/fingerfarben/client/album";
import { arrange, fits, inSeason, isNew, KINDS, NEW_DAYS, SEASONS, shelves, type Season } from "../src/games/fingerfarben/order";
import { SHEETS, type SheetId, type Stroke } from "../src/games/fingerfarben/shared";

const day = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);
const winter: Season = { id: "winter", from: [11, 20], to: [1, 6], sheets: ["schneemann"] };

test("Ohne Neues und ohne Saison bleibt die gewohnte Reihenfolge", () => {
  expect(arrange([...SHEETS], day(2027, 5, 1))).toEqual([...SHEETS]);
});

test("Neue Bilder stehen gleich nach den leeren Blättern, das neueste zuerst, und nach drei Wochen wieder an ihrem Platz", () => {
  const since = { eule: "2027-02-01", haus: "2027-02-08" };
  expect(arrange([...SHEETS], day(2027, 2, 9), since).slice(0, 5)).toEqual(["leer", "leer-2", "haus", "eule", "bagger"]);
  expect(isNew("eule", day(2027, 1, 31), since)).toBe(false);
  expect(isNew("eule", new Date(2027, 1, 1, 0, 5), since)).toBe(true);
  expect(isNew("eule", day(2027, 2, NEW_DAYS), since)).toBe(true);
  expect(isNew("eule", day(2027, 2, NEW_DAYS + 1), since)).toBe(false);
  expect(arrange([...SHEETS], day(2027, 4, 1), since)).toEqual([...SHEETS]);
});

test("Bilder der Jahreszeit rücken in ihrer Zeit nach vorn, auch über Silvester", () => {
  for (const [d, yes] of [[day(2027, 11, 19), false], [day(2027, 11, 20), true], [day(2027, 12, 31), true], [day(2028, 1, 6), true], [day(2028, 1, 7), false]] as const) {
    expect(inSeason(winter, d)).toBe(yes);
    expect(arrange([...SHEETS], d, {}, [winter])[2]).toBe(yes ? "schneemann" : "bagger");
  }
});

test("Jedes Bild gehört zu genau einem Knopf, ein leerer Jahreszeitenknopf fehlt", () => {
  for (const s of SHEETS) expect(KINDS.filter((k) => fits(s, k)).length).toBe(s.startsWith("leer") ? 0 : 1);
  expect(shelves(SEASONS.map((q) => ({ ...q, sheets: [] })))).toEqual(KINDS);
  expect(shelves([winter])).toEqual([...KINDS, "winter"]);
  expect(SHEETS.filter((s: SheetId) => fits(s, "winter", [winter]))).toEqual(["schneemann"]);
});

test("Eigene Bilder: das zuletzt gemalte zuerst", () => {
  const a = new Album(() => true, () => "x"), s = [{ id: "s", tex: 13, color: 1, size: 1, region: 0, pts: [1, 2], done: true }] as Stroke[];
  a.put("alt", "eule", s, "", 1); a.put("neu", "haus", s, "", 2);
  expect(a.list.map((q) => q.id)).toEqual(["neu", "alt"]);
  a.put("alt", "eule", s, "", 3);
  expect(a.list.map((q) => q.id)).toEqual(["alt", "neu"]);
});
