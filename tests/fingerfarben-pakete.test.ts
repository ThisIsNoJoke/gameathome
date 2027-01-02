import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { closedSheets, FREE_SHEETS, OPEN, openSheets, planOf, PLANS, WEEKLY, weekly } from "../src/games/fingerfarben/packs";
import { STAGED } from "../src/games/fingerfarben/client/play/list";
import { SHEETS } from "../src/games/fingerfarben/shared";

const dir = "src/games/fingerfarben/ios/", read = (f: string) => readFileSync(dir + f, "utf8");

test("Ohne Abo sind nur die freien Bilder offen, mit jedem Abo alle, auch künftige", () => {
  for (const s of ["leer", "leer-2"] as const) expect(FREE_SHEETS).toContain(s);
  expect(openSheets([]).toSorted()).toEqual(FREE_SHEETS.toSorted());
  expect(closedSheets([])).toHaveLength(SHEETS.length - FREE_SHEETS.length);
  expect(openSheets(["unbekannt", "fingerfarben.alle38"])).toHaveLength(FREE_SHEETS.length);
  (SHEETS as unknown as string[]).push("neu");
  try { for (const id of [...PLANS.map((p) => p.id), OPEN]) expect(closedSheets([id])).toEqual([]); expect(closedSheets([])).toContain("neu" as never); }
  finally { (SHEETS as unknown as string[]).pop(); }
});
test("Zwei Abos: monatlich und im Jahr, das im Jahr ist günstiger", () => {
  const [year, month] = PLANS;
  expect([year.months, month.months]).toEqual([12, 1]);
  expect(year.price).toBeLessThan(month.price * 12);
  expect(planOf([month.id])).toBe(month);
  expect(planOf([OPEN])).toBeUndefined();
});
test("Bild der Woche: wechselt montags, war vorher verschlossen und hat eine neue Geschichte", () => {
  // Jedes verschlossene Bild kommt genau einmal dran. Fehlt hier ein neues, gehört es hinten in ROUND.
  expect(WEEKLY.toSorted()).toEqual(closedSheets([]).toSorted());
  for (const s of WEEKLY) expect(STAGED.has(s)).toBe(true);
  const day = (d: number, h = 12) => new Date(2027, 0, d, h).getTime(); // 4.1.2027 ist ein Montag
  expect(weekly([], day(4, 0))).toBe(weekly([], day(10, 23)));
  expect(weekly([], day(3, 23))).not.toBe(weekly([], day(4, 0)));
  expect(new Set(WEEKLY.map((_, i) => weekly([], day(4 + 7 * i)))).size).toBe(WEEKLY.length);
  for (const p of PLANS) expect(weekly([p.id])).toBeNull();
});
test("Die App kennt dieselben Kennungen, und die Testpreise stimmen überein", () => {
  const swift = read("Fingerfarben/Store.swift"), groups = JSON.parse(read("Fingerfarben.storekit")).subscriptionGroups;
  for (const p of PLANS) expect(swift).toContain(`"${p.id}"`);
  expect(groups).toHaveLength(1); // eine Gruppe, sonst könnte man beide zugleich abonnieren
  expect(groups[0].subscriptions.map((p: { productID: string; displayPrice: string }) => [p.productID, +p.displayPrice])).toEqual(PLANS.map((p) => [p.id, p.price]));
});
test("Kauf-Code steckt genau dann in der iPad-App, wenn in Xcode der Schalter SHOP an ist", () => {
  const js = read("Fingerfarben/web/app.js");
  const on = (read("Fingerfarben.xcodeproj/project.pbxproj").match(/SWIFT_ACTIVE_COMPILATION_CONDITIONS = [^;]*\bSHOP\b/g) ?? []).length;
  expect([0, 2]).toContain(on); // Debug und Release gleich
  for (const word of ["Restore subscription", "data-buy"]) expect(js.includes(word)).toBe(on > 0);
  expect(js).toContain("This app collects no data");
});
test("Das gespielte Abo kann nicht in den App Store", () => {
  const conditions = [...read("Fingerfarben.xcodeproj/project.pbxproj").matchAll(/SWIFT_ACTIVE_COMPILATION_CONDITIONS = ([^;]*);/g)].map((m) => m[1]);
  for (const c of conditions) if (/\bPROBE\b/.test(c)) expect(c).toMatch(/\bDEBUG\b/);
  expect(read("Fingerfarben.xcodeproj/xcshareddata/xcschemes/Fingerfarben.xcscheme")).toContain('<ArchiveAction buildConfiguration="Release"');
  const swift = read("Fingerfarben/Probe.swift");
  expect(swift).toMatch(/^\/\/.*\n#if PROBE\n#if !DEBUG\n#error/);
  expect(swift.trimEnd().endsWith("#endif")).toBe(true);
  expect(read("Fingerfarben/web/app.js")).not.toContain("Pretend");
});
test("Eltern lesen vor dem Abo, was danach passiert, und finden alles, was Apple verlangt", () => {
  const shop = readFileSync("src/games/fingerfarben/client/shop.ts", "utf8");
  for (const words of ["The animations end with the subscription", "Everything your child has painted stays", "renews automatically", "Restore subscription", "Manage subscription", "Terms of Use", "Privacy Policy"]) expect(shop).toContain(words);
});
test("Vor der Rechenaufgabe steht nichts vom Kaufen", () => {
  const main = readFileSync("src/games/fingerfarben/client/main.ts", "utf8");
  expect(main).not.toMatch(/say\([^)]*(kauf|buy|purchase|preis|price|\babo|subscri|renew|erneuer|€)/i);
});
