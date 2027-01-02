import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { ALL, closedSheets, FREE_SHEETS, gain, openSheets, PACKS } from "../src/games/fingerfarben/packs";
import { SHEETS } from "../src/games/fingerfarben/shared";

test("Jedes Ausmalbild steckt in genau einem Paket, leere Blätter sind immer gratis", () => {
  expect(PACKS.flatMap((p) => p.sheets).toSorted()).toEqual(SHEETS.filter((s) => !s.startsWith("leer")).toSorted());
  for (const s of ["leer", "leer-2"] as const) expect(FREE_SHEETS).toContain(s);
  expect(new Set(FREE_SHEETS).size).toBe(FREE_SHEETS.length);
});
test("Käufe schalten genau ihr Paket frei, Alles schaltet alles frei", () => {
  const free = FREE_SHEETS.length;
  expect(openSheets([])).toHaveLength(free);
  expect(closedSheets([])).toHaveLength(SHEETS.length - free);
  for (const p of PACKS) expect(openSheets([p.id])).toHaveLength(free + gain(p).length);
  expect(openSheets([ALL])).toEqual([...SHEETS]);
  expect(closedSheets([ALL])).toEqual([]);
  expect(openSheets(["unbekannt"])).toHaveLength(free);
});
test("Die App kennt dieselben Kennungen", () => {
  const ids = [...PACKS.map((p) => p.id), ALL], dir = "src/games/fingerfarben/ios/";
  const swift = readFileSync(`${dir}Fingerfarben/Store.swift`, "utf8"), kit = JSON.parse(readFileSync(`${dir}Fingerfarben.storekit`, "utf8"));
  for (const id of ids) expect(swift).toContain(`"${id}"`);
  expect(kit.products.map((p: { productID: string }) => p.productID)).toEqual(ids);
});
test("Kauf-Code steckt genau dann in der iPad-App, wenn in Xcode der Schalter SHOP an ist", () => {
  const dir = "src/games/fingerfarben/ios/", js = readFileSync(`${dir}Fingerfarben/web/app.js`, "utf8");
  const on = (readFileSync(`${dir}Fingerfarben.xcodeproj/project.pbxproj`, "utf8").match(/SWIFT_ACTIVE_COMPILATION_CONDITIONS = [^;]*\bSHOP\b/g) ?? []).length;
  expect([0, 2]).toContain(on); // Debug und Release gleich
  for (const word of ["Restore purchases", "data-buy"]) expect(js.includes(word)).toBe(on > 0);
  expect(js).toContain("This app collects no data");
});
test("Vor der Rechenaufgabe steht nichts vom Kaufen", () => {
  const main = readFileSync("src/games/fingerfarben/client/main.ts", "utf8");
  expect(main).not.toMatch(/say\([^)]*(kauf|buy|purchase|preis|price|€)/i);
});
