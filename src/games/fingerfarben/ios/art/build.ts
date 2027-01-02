// ios/art/build.ts — Malt App-Symbol und Startbild neu: bun run src/games/fingerfarben/ios/art/build.ts
// Braucht einen Chromium über Playwright (nicht Teil des Repos). Nur nötig, wenn sich art.ts ändert, die Bilder sind eingecheckt.
import { mkdirSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";
import { createRequire } from "node:module";
const here = import.meta.dir, assets = `${here}/../Fingerfarben/Assets.xcassets`, page = `${here}/../../../../../public/games/fingerfarben`;
const { chromium } = createRequire(process.env.PLAYWRIGHT ?? `${here}/`)("playwright");
const out = await Bun.build({ entrypoints: [`${here}/page.ts`], target: "browser", format: "iife" });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
const b = await chromium.launch(), p = await b.newPage();
await p.setContent("<body></body>");
await p.addScriptTag({ content: await out.outputs[0].text() });
type Made = { icon: string; touch: string; sheet: string; hand: string; parts: { name: string; x: number; y: number; w: number; h: number; url: string }[]; box: number[] };
const made = (await p.evaluate("made()")) as Made;
await b.close();
const save = (path: string, url: string) => Bun.write(path, Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));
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
  const part = (name: string, data: Buffer) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length, 0); b.write(name, 4, "latin1"); data.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, data.length + 8)), data.length + 8); return b; }, head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head[8] = 8; head[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part("IHDR", head), part("IDAT", deflateSync(raw, { level: 9 })), part("IEND", Buffer.alloc(0))]);
}
await Bun.write(`${assets}/AppIcon.appiconset/icon.png`, opaque(Buffer.from(made.icon, "base64"), 1024));
await save(`${page}/icon.png`, made.touch);
await asset("StartSheet", made.sheet);
await asset("StartHand", made.hand);
for (const q of made.parts) await asset(`Start-${q.name}`, q.url);
const [x, y, w, h] = made.box;
await Bun.write(`${here}/../Fingerfarben/HandParts.swift`, `import CoreGraphics

/// Erzeugt von art/build.ts: wo die Teile des Handabdrucks im Bild "StartHand" liegen, von hinten nach vorn
enum HandParts {
    static let size = CGSize(width: ${w}, height: ${h})
    static let all: [(name: String, frame: CGRect)] = [
${made.parts.map((q) => `        ("${q.name}", CGRect(x: ${q.x - x}, y: ${q.y - y}, width: ${q.w}, height: ${q.h})),`).join("\n")}
    ]
}
`);
console.log("Hand", made.box, made.parts.map((q) => `${q.name} ${q.w}x${q.h}`).join(", "));
