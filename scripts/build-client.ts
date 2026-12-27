// scripts/build-client.ts — GEMEINSAM (Branch "basis").
// Bündelt src/games/<id>/client/main.ts nach public/games/<id>/app.js.
//   bun run build:client               alle Spiele
//   bun run build:client winterreich   nur eins
// Die Ergebnisse werden mit eingecheckt, damit das Host-Handy nichts bauen muss.
import { readdirSync, existsSync } from "node:fs";

const only = process.argv[2];
for (const id of readdirSync("src/games", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  if (only && id !== only) continue;
  const entry = `src/games/${id}/client/main.ts`;
  if (!existsSync(entry)) continue;
  const out = await Bun.build({ entrypoints: [entry], target: "browser", minify: true, naming: "app.js", outdir: `public/games/${id}` });
  if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
  console.log(`${id}: ${Math.round(out.outputs[0].size / 1024)} KB`);
}
