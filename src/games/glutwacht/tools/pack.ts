// tools/pack.ts — stellt aus den Winterreich-Modellen das kleine Paket für Glutwacht zusammen.
//   bun run src/games/glutwacht/tools/pack.ts
// Nur nötig, wenn sich die Auswahl unten ändert. Zur Laufzeit braucht Glutwacht nichts aus Winterreich.
const FROM = "public/games/winterreich/world/", TO = "public/games/glutwacht/world/";
const USE = ["villager", "villagerF", "villager2", "villagerF2", "villager3", "villagerF3", "a1_house", "a1_house2", "a1_depot", "tower", "w1_wall", "w1_post",
  "tree0", "tree1", "tree2", "bush", "mine1", "mine2", "rock1", "rock2", "arrow"];
const GROUNDS = 7;

const man = await Bun.file(FROM + "models.json").json();
const src = new Uint8Array(await Bun.file(FROM + "models.bin").arrayBuffer());
const chunks: Uint8Array[] = [];
let at = 0;
const put = (b: Uint8Array): number => {
  const pos = at, pad = (4 - (b.length % 4)) % 4;
  chunks.push(b.slice(), new Uint8Array(pad));
  at += b.length + pad;
  return pos;
};

const st: number = man.stride, layers: Record<string, number[]> = { big: [], small: [] };
const verts: Uint8Array[] = [], index: Uint8Array[] = [], bones: Uint8Array[] = [], models: Record<string, any> = {};
let nv = 0, ni = 0, nb = 0;
for (const name of USE) {
  const m = structuredClone(man.models[name]);
  if (!m) throw new Error(`Modell ${name} fehlt`);
  for (const p of m.parts) {
    const v = src.slice(p.v[0] * st, (p.v[0] + p.v[1]) * st), list = layers[p.arr];
    for (let i = 0; i < p.v[1]; i++) {
      const old = v[i * st + 16];
      if (!list.includes(old)) list.push(old);
      v[i * st + 16] = list.indexOf(old);
    }
    verts.push(v);
    index.push(src.slice(man.off[1] + p.i[0] * 2, man.off[1] + (p.i[0] + p.i[1]) * 2));
    p.v[0] = nv; p.i[0] = ni; delete p.l;
    nv += p.v[1]; ni += p.i[1];
  }
  if (m.a && m.bones) {
    const n = m.bones * 3 * m.a[1] * 4;
    bones.push(src.slice(man.off[2] + m.a[0] * 2, man.off[2] + (m.a[0] + n) * 2));
    m.a[0] = nb; nb += n;
  }
  models[name] = m;
}
const join = (list: Uint8Array[]) => new Uint8Array(Buffer.concat(list));
const off = [put(join(verts)), put(join(index)), put(join(bones))];
const image = ([p, n]: [number, number]) => [put(src.slice(p, p + n)), n];
const tex = {
  big: { size: man.tex.big.size, files: layers.big.map((i) => image(man.tex.big.files[i])) },
  small: { size: man.tex.small.size, files: layers.small.map((i) => image(man.tex.small.files[i])) },
  ground: { size: man.tex.ground.size, files: man.tex.ground.files.slice(0, GROUNDS).map(image) },
};
await Bun.write(TO + "models.bin", join(chunks));
await Bun.write(TO + "models.json", JSON.stringify({ stride: st, size: at, off, tex, models }));
console.log(`${USE.length} Modelle, ${layers.big.length} große und ${layers.small.length} kleine Texturen, ${(at / 1e6).toFixed(1)} MB`);

export {};
