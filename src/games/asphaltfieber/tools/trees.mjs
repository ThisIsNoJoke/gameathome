// node trees.mjs <gebündeltes trees.js> <Zielordner>    (braucht playwright und sharp)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import sharp from "sharp";
const { chromium } = createRequire(import.meta.url)("playwright");
const [js, out] = process.argv.slice(2);
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: 800, height: 600 } });
p.on("console", (m) => console.log(m.text().slice(0, 300))); p.on("pageerror", (e) => console.log(String(e).slice(0, 500)));
await p.setContent("<body></body>"); await p.addScriptTag({ content: readFileSync(js, "utf8"), type: "module" }); await p.waitForFunction(() => window.run);
const r = await p.evaluate(() => window.run()); await b.close();
const img = async (k) => { const s = sharp(Buffer.from(r[k].split(",")[1], "base64")).ensureAlpha(), { data, info } = await s.raw().toBuffer({ resolveWithObject: true }); return { data, info }; };
// Farbe über den Rand hinaus ziehen, sonst bekommen Blätter in der Ferne dunkle Säume
function bleed({ data, info }, rest) { // rest: Farbe für alles weiter draußen, sonst der Mittelwert des Bogens
  const { width: w, height: h } = info, src = Uint8Array.from(data);
  for (let pass = 0; pass < 10; pass++) { const c = Uint8Array.from(src); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (c[i + 3]) continue; let n = 0, s = [0, 0, 0]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = (Y * w + X) * 4; if (c[j + 3]) { n++; for (let k = 0; k < 3; k++) s[k] += c[j + k]; } } if (n) { for (let k = 0; k < 3; k++) src[i + k] = s[k] / n; src[i + 3] = 1; } } }
  if (!rest) { let n = 0; rest = [0, 0, 0]; for (let i = 0; i < data.length; i += 16) if (data[i + 3] > 200) { n++; for (let k = 0; k < 3; k++) rest[k] += data[i + k]; } rest = rest.map((v) => v / n); }
  for (let i = 0; i < src.length; i += 4) { if (!src[i + 3]) for (let k = 0; k < 3; k++) src[i + k] = rest[k]; if (src[i + 3] === 1) src[i + 3] = 0; }
  return sharp(Buffer.from(src), { raw: { width: w, height: h, channels: 4 } });
}
await bleed(await img("color")).webp({ quality: 84, alphaQuality: 90, exact: true, effort: 6 }).toFile(`${out}/trees.webp`);
await bleed(await img("normal"), [128, 190, 200]).removeAlpha().resize(1024, 512).webp({ quality: 80 }).toFile(`${out}/trees-n.webp`);
await bleed(await img("top")).resize(1024, 512).webp({ quality: 82 }).toFile(`${out}/trees-top.webp`);
delete r.color; delete r.normal; delete r.top; console.log(JSON.stringify(r));
