// ios/art/build.ts — Malt App-Symbol und Startbild neu: bun run src/games/fingerfarben/ios/art/build.ts
// Braucht einen Chromium über Playwright (nicht Teil des Repos). Nur nötig, wenn sich art.ts ändert, die Bilder sind eingecheckt.
// Die eingecheckten hat der Pinsel aus Commit 3caa5a1 gemalt. Seitdem spritzt er und mischt jeden Ton etwas anders: Neu gemalt sähe die Hand ein wenig anders aus.
import { mkdirSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";
import { createRequire } from "node:module";
import { ROOT, type Joint } from "./art";
const here = import.meta.dir, assets = `${here}/../Fingerfarben/Assets.xcassets`, page = `${here}/../../../../../public/games/fingerfarben`;
const { chromium } = createRequire(process.env.PLAYWRIGHT ?? `${here}/`)("playwright");
const out = await Bun.build({ entrypoints: [`${here}/page.ts`], target: "browser", format: "iife" });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
const b = await chromium.launch(), p = await b.newPage();
await p.setContent("<body></body>");
await p.addScriptTag({ content: await out.outputs[0].text() });
type Made = { icon: string; touch: string; sheet: string; hand: string; w: number; h: number; parts: (Joint & { x: number; y: number; w: number; h: number; px: number; py: number; url: string })[] };
const made = (await p.evaluate("made()")) as Made;
await b.close();
const chunk = (name: string, data: Buffer) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length, 0); b.write(name, 4, "latin1"); data.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, data.length + 8)), data.length + 8); return b; };
/** Der Browser schreibt nicht dazu, dass die Farben sRGB sind. Ohne das zeigen iOS-Standbild und App sie verschieden. */
const SRGB = chunk("sRGB", Buffer.from([0]));
const EXIF = Buffer.from("ffe10034" + "457869660000" + "4d4d002a00000008" + "0001" + "8769000400000001" + "0000001a" + "00000000" + "0001" + "a001000300000001" + "00010000" + "00000000", "hex");
function save(path: string, url: string): Promise<number> {
  const b = Buffer.from(url.slice(url.indexOf(",") + 1), "base64"), png = b[0] === 137, at = png ? 33 : 2;
  return Bun.write(path, Buffer.concat([b.subarray(0, at), png ? SRGB : EXIF, b.subarray(at)]));
}
async function asset(name: string, url: string): Promise<void> {
  const file = `${name}.${url.startsWith("data:image/jpeg") ? "jpg" : "png"}`, dir = `${assets}/${name}.imageset`;
  mkdirSync(dir, { recursive: true });
  await save(`${dir}/${file}`, url);
  await Bun.write(`${dir}/Contents.json`, JSON.stringify({ images: [{ filename: file, idiom: "universal" }], info: { author: "xcode", version: 1 } }));
}
/** PNG ganz ohne Transparenz: Mit lehnt der App Store das Symbol ab, und der Browser schreibt sie immer hinein */
function opaque(rgba: Buffer, size: number): Buffer {
  const row = size * 3 + 1, raw = Buffer.alloc(row * size);
  // Jede Zeile als Unterschied zur vorigen
  for (let y = 0; y < size; y++) { raw[y * row] = 2; for (let x = 0; x < size; x++) for (let j = 0; j < 3; j++) { const o = (y * size + x) * 4 + j; raw[y * row + 1 + x * 3 + j] = rgba[o] - (y ? rgba[o - size * 4] : 0); } }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head[8] = 8; head[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), SRGB, chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
await Bun.write(`${assets}/AppIcon.appiconset/icon.png`, opaque(Buffer.from(made.icon, "base64"), 1024));
await save(`${page}/icon.png`, made.touch);
await asset("StartSheet", made.sheet);
await asset("StartHand", made.hand);
for (const q of made.parts) await asset(`Start-${q.name}`, q.url);
const f = (v: number) => String(Math.round(v * 1000) / 1000);
await Bun.write(`${here}/../Fingerfarben/HandParts.swift`, `import CoreGraphics

/// Erzeugt von art/build.ts aus dem Gerüst in art/art.ts: die Teile der Hand, von hinten nach vorn, und wie sie als Dinosaurier stehen
struct HandPart {
    let name: String
    /// Lage im Elternteil, sonst in der Hand
    let frame: CGRect
    /// Gelenk, als Anteil der eigenen Größe
    let pivot: CGPoint
    /// Grad, Breite und Länge als Dinosaurier
    let turn, wide, long: Double
    /// Wächst erst beim Verwandeln
    let late: Bool
    let parent: String?

    static let size = CGSize(width: ${made.w}, height: ${made.h})
    static let wholeTurn: Double = ${f(ROOT.turn)}, wholeSize = ${f(ROOT.size)}, right = ${f(ROOT.right)}, down = ${f(ROOT.down)}
    static let all = [
${made.parts.map((q) => `        HandPart(name: "${q.name}", frame: CGRect(x: ${q.x}, y: ${q.y}, width: ${q.w}, height: ${q.h}), pivot: CGPoint(x: ${f(q.px)}, y: ${f(q.py)}), turn: ${f(q.turn)}, wide: ${f(q.wide)}, long: ${f(q.long)}, late: ${Boolean(q.late)}, parent: ${q.on ? `"${q.on}"` : "nil"}),`).join("\n")}
    ]
}
`);
// Für Vorschauen im Browser: dieselben Maße als JSON
if (process.argv[2]) await Bun.write(process.argv[2], JSON.stringify({ w: made.w, h: made.h, root: ROOT, parts: made.parts.map(({ url, ...q }) => q) }));
console.log("Hand", made.w, made.h);
