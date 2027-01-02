import { expect, test } from "bun:test";
import { Album } from "../src/games/fingerfarben/client/album";
import { Filled } from "../src/games/fingerfarben/client/filled";
import { ERASER, FREE, WATER, type Stroke } from "../src/games/fingerfarben/shared";

// Ein Blatt mit einer einzigen großen Figur in der Mitte
const inside = (x: number, y: number) => x > 400 && x < 1200 && y > 300 && y < 900 ? 0 : -1;
let n = 0;
const line = (y: number, region: number, x0 = 0, x1 = 1600, tex = WATER): Stroke => ({ id: `s${n++}`, tex, color: 1, size: 2, region, pts: [x0, y, x1, y], done: true });
const fill = (region: number, from = 0, to = 1200, tex = WATER) => Array.from({ length: Math.ceil((to - from) / 100) }, (_, i) => line(from + 50 + i * 100, region, 0, 1600, tex));
function sheet(strokes: Stroke[] = []): Filled { const f = new Filled(inside); f.open(strokes, false); while (!f.ready) f.tick(50); return f; }
const count = (f: Filled) => { while (!f.ready) f.tick(50); return f.level; };

test("Zauberknopf: voll ist er, wenn ungefähr die Hälfte ausgemalt ist", () => {
  expect(sheet().level).toBe(0);
  const some = sheet(fill(FREE, 0, 300)).level, more = sheet(fill(FREE, 0, 500)).level;
  expect(some).toBeGreaterThan(0.1); expect(more).toBeGreaterThan(some); expect(more).toBeLessThan(1);
  expect(sheet(fill(FREE, 0, 800)).level).toBe(1);
});
test("Zauberknopf: die ganze Figur genügt auch ohne Himmel, der Himmel allein nicht", () => {
  expect(sheet(fill(0)).level).toBe(1);
  expect(sheet(fill(-1)).level).toBeLessThan(1);
});
test("Zauberknopf: zweimal über dieselbe Stelle zählt einmal, Radieren und Zurücknehmen zählen wieder ab", () => {
  const f = sheet(), a = line(600, FREE), b = line(600, FREE);
  f.add(a); const once = count(f); f.add(b); expect(count(f)).toBe(once);
  f.add(line(600, FREE, 0, 1600, ERASER)); expect(count(f)).toBe(0);
  const g = sheet([a]); g.remove(a.id); expect(count(g)).toBe(0);
});
test("Zauberknopf: ein Strich zählt schon, während der Finger noch malt", () => {
  const f = sheet(), s: Stroke = { ...line(600, FREE, 0, 100), done: false };
  f.add(s); const start = count(f);
  s.pts.push(1500, 600); expect(f.ready).toBe(false); expect(count(f)).toBeGreaterThan(start);
});
test("Zauberknopf: der Hinweis zeigt auf eine leere Stelle in der Figur", () => {
  const [x, y] = sheet(fill(FREE, 0, 600)).gap();
  expect(inside(x, y)).toBe(0); expect(y).toBeGreaterThan(600);
});
test("Zauberknopf: Was wach war, bleibt im Album wach", () => {
  let saved = ""; const a = new Album((t) => { saved = t; return true; }, () => "neu"), s = [line(100, FREE)];
  a.put("eins", "dino", s, "", 1, true); a.put("zwei", "dino", s, "", 2); a.save();
  const b = new Album(() => true, () => "neu"); b.load(saved);
  expect(b.arts.get("eins")!.magic).toBe(true); expect(b.arts.get("zwei")!.magic).toBeUndefined();
});
