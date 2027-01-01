// src/games/alte-mauern/map.ts — vier Landschaften um einen alten Platz, darin acht Ruinen mit eigenem Grundriss. Jede Karte ist anders gemischt.
import { carve, type Land, noise, rng, seal, type Spot, T } from "../../kit/burg/land";

export type Style = { id: string; name: string; /** höher = mehr */ water: number; rough: number; hills: number };
export const STYLES: Style[] = [
  { id: "vierlande", name: "Vier Lande", water: 1, rough: 1, hills: 1 },
  { id: "flut", name: "Nach der Flut", water: 2.1, rough: 0.8, hills: 0.7 },
  { id: "hochland", name: "Hochland", water: 0.4, rough: 1.35, hills: 1.9 },
];
/** # altes Gemäuer, o Säule, r Schutt, . Boden, ^ Anhöhe, ~ Wasser, V Goldader (2 x 2), S Herdfeuer (2 x 2), Leerzeichen = Landschaft bleibt */
const PLANS: string[][] = [
  [ // Wachturm: rund, auf einer Anhöhe, ein Tor
    "    #####    ", "  ##^^^^##r  ", " #^^^^^^^^#r ", " #^^VV^^^^#  ", "#^^^VV^^^^^# ", "#^^^^^SS^^^# ", "#^^^^^SS^^^# ", "#^^^^^^^^^^# ", " #^^^^^^^^#  ", " r#^^^^^^#r  ", "  ###^^##r   ", "    r^^r     ",
  ],
  [ // Tempel: lange Halle, Säulenreihen, offen an beiden Enden
    " ##..#####..## ", " #...........# ", "r#.o..o.o..o.#r", "r#...........# ", " #.....SS..VV# ", "  .....SS..VV# ", " #...........# ", " #.o..o.o..o.#r", " #...........#r", " ##r#######r## ",
  ],
  [ // Schmiede: zwei Räume, Schutt vor der Tür
    "########r    ", "#......#rr   ", "#.VV...######", "#.VV........#", "#......#....#", "####.###.SS.#", " r#......SS.#", "  #......#..#", "rr..........#", " r#......#..#", "  ###..#####r", "    r..r     ",
  ],
  [ // Bergwerk: Felskessel mit zwei Adern
    "  ######### ", " ##......## ", "##.VV..VV.##", "#..VV..VV..#", "#..........#", "#r...SS...r#", "##...SS...##", " #........# ", " ##......## ", "  ##r..r##  ", "   #r..r#   ",
  ],
  [ // Kloster: Kreuzgang um den Garten, drei Türen
    "######.######", "#...........#", "#.#.#.#.#.#.#", "#...r...r...#", "#.#.......#.#", "#.....SS....#", "......SS.....", "#.#.......#.#", "#...r.VVr...#", "#.#.#.VV#.#.#", "#...........#", "#############",
  ],
  [ // Wasserburg: Graben, zwei Stege
    " ~~~~~..~~~~~~ ", "~~~####..####~~", "~~##........##~", "~~#..VV......#~", "~~#..VV...r..#~", "~~#.....SS...#~", "~~#.r...SS...#~", "~~#..........#~", "~~##........##~", "~~~#####..###~~", " ~~~~~~~..~~~~ ",
  ],
  [ // Arena: weites Rund, vier Tore
    "    ###..###    ", "  ###......###  ", " ##..........## ", " #............# ", "#.....r........#", "#..........VV..#", ".......SS..VV...", ".......SS.......", "#..............#", "#....r.........#", " #.........r..# ", " ##..........## ", "  ###......###  ", "    ###..###    ",
  ],
  [ // Archiv: schmale Gänge zwischen Regalen
    "############ ", "#..........# ", "#.####.###.#r", "#..........#r", "#.###..SS... ", "#......SS... ", "#.###......# ", "#.......VV.# ", "#.####..VV.#r", "#..........# ", "#####..##### ",
  ],
];
const turned = (p: string[], n: number): string[] => { let q = p; for (let i = 0; i < n; i++) q = Array.from({ length: q[0].length }, (_, x) => q.map((row) => row[x]).reverse().join("")); return q; };
export const sizeFor = (people: number) => (people <= 4 ? 74 : people <= 6 ? 82 : 90);

export function buildLand(style: string, people: number, seed: number): Land {
  const st = STYLES.find((s) => s.id === style) ?? STYLES[0], r = rng(seed), N = sizeFor(people), mid = N / 2;
  const tiles = new Uint8Array(N * N), zone = new Uint8Array(N * N), at = (x: number, y: number) => y * N + x;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const c = at(x, y), dx = x + 0.5 - mid, dy = y + 0.5 - mid, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + (noise(x / 8, y / 8, seed) - 0.5) * 0.9;
    // 0 Moor oben links, 1 Frost oben rechts, 2 Wüste unten rechts, 3 Dornwald unten links, 4 alter Platz
    const z = d < 7 + noise(x / 4, y / 4, seed + 7) * 3 ? 4 : a < -Math.PI / 2 || a > Math.PI ? 0 : a < 0 ? 1 : a < Math.PI / 2 ? 2 : 3;
    zone[c] = z;
    const edge = Math.min(x, y, N - 1 - x, N - 1 - y);
    if (edge < 2 + noise(x / 4, y / 4, seed + 5) * 2) { tiles[c] = z === 0 && edge < 2 ? T.Water : T.Rock; continue; }
    if (z === 4) { tiles[c] = d < 5 ? T.Road : T.Open; continue; }
    const n1 = noise(x / 6, y / 6, seed + 1), n2 = noise(x / 5 + 50, y / 5, seed + 2), n3 = noise(x / 8, y / 8 + 50, seed + 3);
    const wet = [0.3, 0.16, 0.05, 0.12][z] * st.water, rock = [0.1, 0.25, 0.2, 0.1][z] * st.rough, wood = [0.26, 0.27, 0.1, 0.42][z], hill = [0.02, 0.2, 0.2, 0.1][z] * st.hills;
    if (n1 > 1 - wet - 0.1) tiles[c] = T.Water;
    else if (z === 0 && n1 > 0.62 - wet * 0.3) tiles[c] = T.Mud;
    else if (n3 > 1 - rock - 0.1) tiles[c] = T.Rock;
    else if (n2 > 1 - wood - 0.1 && r() < (z === 2 ? 0.5 : 0.84)) tiles[c] = T.Tree;
    else if (noise(x / 9 + 20, y / 9 + 20, seed + 4) > 0.86 - hill) tiles[c] = T.Hill;
  }
  // Je Landschaft zwei Ruinen, bunt gemischt. Die Wasserburg bekommt das Moor
  const kinds = [0, 1, 2, 3, 4, 6, 7];
  for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  kinds.splice(Math.floor(r() * 2), 0, 5);
  const spots: Spot[] = [], veins: [number, number][] = [], sockets: [number, number][] = [];
  kinds.forEach((kind, n) => {
    const z = Math.floor(n / 2), a = -Math.PI + (z + 0.5) * (Math.PI / 2) + (n % 2 ? 0.4 : -0.4) + (r() - 0.5) * 0.12, R = N * (0.315 + r() * 0.05);
    const plan = turned(PLANS[kind], Math.floor(r() * 4)), h = plan.length, w = plan[0].length;
    const fit = (v: number, s: number) => Math.max(5, Math.min(N - 5 - s, Math.round(v - s / 2))), x0 = fit(mid + Math.cos(a) * R, w), y0 = fit(mid + Math.sin(a) * R, h);
    const s: Spot = { x: 0, y: 0, r: Math.max(w, h) / 2, kind, gates: [], inner: [] };
    let vein = false, seen: [number, number][] = [];
    // Ein freier Saum, damit keine Ruine zugewachsen ist
    for (let y = y0 - 2; y < y0 + h + 2; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { const c = at(x, y); if (tiles[c] >= T.Water && noise(x / 2, y / 2, seed) < 0.75) tiles[c] = T.Open; }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = plan[y][x], c = at(x0 + x, y0 + y);
      if (ch === " ") continue;
      tiles[c] = ch === "#" ? T.Wall : ch === "o" ? T.Prop : ch === "r" ? T.Rubble : ch === "^" ? T.Hill : ch === "~" ? T.Water : ch === "V" ? T.Vein : T.Open;
      if (ch === "V" && !seen.some(([p, q]) => x - p < 2 && x >= p && y - q < 2)) { veins.push([x0 + x, y0 + y]); seen.push([x, y]); }
      if (ch === "S" && !vein) { vein = true; sockets.push([x0 + x, y0 + y]); s.x = x0 + x + 1; s.y = y0 + y + 1; }
    }
    // Innen ist, was vom Herdfeuer aus erreichbar ist, ohne die Mauerlinie zu verlassen
    const inBox = (c: number) => { const x = (c % N) - x0, y = Math.floor(c / N) - y0; return x > 0 && y > 0 && x < w - 1 && y < h - 1 && plan[y][x] !== " " && plan[y][x] !== "~"; };
    const list = [at(s.x, s.y)], had = new Set(list);
    for (const c of list) for (const d of [1, N, -1, -N]) { const q = c + d; if (!had.has(q) && inBox(q) && tiles[q] < T.Water) { had.add(q); list.push(q); } }
    s.inner = list;
    spots.push(s);
  });
  // Die Tore der Landschaften in den Ecken, Straßen zum Platz und von dort zu den Ruinen
  const doors: [number, number][] = [[6, 6], [N - 7, 6], [N - 7, N - 7], [6, N - 7]], heart = at(Math.floor(mid), Math.floor(mid));
  for (const [x, y] of doors) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) tiles[at(x + i, y + j)] = T.Open;
  carve(tiles, N, heart, [...doors.map(([x, y]) => at(x, y)), ...spots.map((s) => at(s.x, s.y))], true);
  for (const s of spots) { s.inner = s.inner.filter((c) => tiles[c] < T.Water); for (const c of s.inner) if (tiles[c] === T.Road) tiles[c] = T.Open; seal(tiles, N, heart, s); }
  const starts: [number, number][] = Array.from({ length: Math.max(8, people) }, (_, i) => { const a = (i / Math.max(8, people)) * Math.PI * 2; return [mid + Math.cos(a) * 3, mid + Math.sin(a) * 3]; });
  return { w: N, h: N, tiles, zone, veins, sockets, spots, starts, doors };
}
