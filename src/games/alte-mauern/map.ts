// src/games/alte-mauern/map.ts — eine untergegangene Stadt in vier Vierteln: Prachtstraßen, Forum, Stadtmauer, Häuserreste und acht große Ruinen mit eigenem Grundriss.
// Jedes Viertel hat sich die Natur anders zurückgeholt: Moor, Frost, Wüste, Dornwald. Jede Karte ist anders gemischt.
import { carve, type Land, noise, rng, seal, type Spot, T } from "../../kit/burg/land";

export type Style = { id: string; name: string; /** höher = mehr */ water: number; rough: number; hills: number };
export const STYLES: Style[] = [
  { id: "vierlande", name: "Vier Lande", water: 1, rough: 1, hills: 1 },
  { id: "flut", name: "Nach der Flut", water: 2.1, rough: 0.8, hills: 0.7 },
  { id: "hochland", name: "Hochland", water: 0.4, rough: 1.35, hills: 1.9 },
];
/** Bodenbelag auf freien Kacheln (Land.deco) */
export const enum Floor { None = 0, Street = 1, Room = 2, Mosaic = 3 }
/** Bauart auf Mauern und Säulen (Land.deco) */
export const enum Build { House = 0, City = 1, Tower = 2, Hall = 3, Shelf = 4, Arcade = 5, Column = 6 }
/** Große Einzelstücke (Land.relics) */
export const enum Relic { Head = 0, Hand = 1, Obelisk = 2, Statue = 3, Aqueduct = 4, Gate = 5, Furnace = 6, Fountain = 7 }
/** # altes Gemäuer, B Regal, C Säule des Kreuzgangs, F Ofen, X Standbild, o Säule, r Schutt, . Boden, ^ Anhöhe, ~ Wasser, V Goldader (2 x 2), S Herdfeuer (2 x 2), Leerzeichen = Landschaft bleibt */
const PLANS: string[][] = [
  [ // Wachturm: rund, auf einer Anhöhe, ein Tor
    "    #####    ", "  ##^^^^##r  ", " #^^^^^^^^#r ", " #^^VV^^^^#  ", "#^^^VV^^^^^# ", "#^^^^^SS^^^# ", "#^^^^^SS^^^# ", "#^^^^^^^^^^# ", " #^^^^^^^^#  ", " r#^^^^^^#r  ", "  ###^^##r   ", "    r^^r     ",
  ],
  [ // Tempel: lange Halle, Säulenreihen, offen an beiden Enden
    " ##..#####..## ", " #...........# ", "r#.o..o.o..o.#r", "r#...........# ", " #X....SS..VV# ", "  .....SS..VV# ", " #...........# ", " #.o..o.o..o.#r", " #...........#r", " ##r#######r## ",
  ],
  [ // Schmiede: zwei Räume, Schutt vor der Tür
    "########r    ", "#......#rr   ", "#.VV...######", "#.VV........#", "#F.....#....#", "####.###.SS.#", " r#......SS.#", "  #......#..#", "rr..........#", " r#......#..#", "  ###..#####r", "    r..r     ",
  ],
  [ // Bergwerk: Felskessel mit zwei Adern
    "  ######### ", " ##......## ", "##.VV..VV.##", "#..VV..VV..#", "#..........#", "#r...SS...r#", "##...SS...##", " #........# ", " ##......## ", "  ##r..r##  ", "   #r..r#   ",
  ],
  [ // Kloster: Kreuzgang um den Garten, drei Türen
    "######.######", "#...........#", "#.C.C.C.C.C.#", "#...r...r...#", "#.C.......C.#", "#.....SS....#", "......SS.....", "#.C.......C.#", "#...r.VVr...#", "#.C.C.VVC.C.#", "#...........#", "#############",
  ],
  [ // Wasserburg: Graben, zwei Stege
    " ~~~~~..~~~~~~ ", "~~~####..####~~", "~~##........##~", "~~#..VV......#~", "~~#..VV...r..#~", "~~#.....SS...#~", "~~#.r...SS...#~", "~~#..........#~", "~~##........##~", "~~~#####..###~~", " ~~~~~~~..~~~~ ",
  ],
  [ // Arena: weites Rund, vier Tore
    "    ###..###    ", "  ###......###  ", " ##..........## ", " #............# ", "#.....r........#", "#..........VV..#", ".......SS..VV...", ".......SS.......", "#..............#", "#....r.........#", " #.........r..# ", " ##..........## ", "  ###......###  ", "    ###..###    ",
  ],
  [ // Archiv: schmale Gänge zwischen Regalen
    "############ ", "#..........# ", "#.BBBB.BBB.#r", "#..........#r", "#.BBB..SS... ", "#......SS... ", "#.BBB......# ", "#.......VV.# ", "#.BBBB..VV.#r", "#..........# ", "#####..##### ",
  ],
];
const turned = (p: string[], n: number): string[] => { let q = p; for (let i = 0; i < n; i++) q = Array.from({ length: q[0].length }, (_, x) => q.map((row) => row[x]).reverse().join("")); return q; };
export const sizeFor = (people: number) => (people <= 4 ? 74 : people <= 6 ? 82 : 90);

export function buildLand(style: string, people: number, seed: number): Land {
  const st = STYLES.find((s) => s.id === style) ?? STYLES[0], r = rng(seed), N = sizeFor(people), mid = N / 2;
  const tiles = new Uint8Array(N * N), zone = new Uint8Array(N * N), deco = new Uint8Array(N * N), relics: [number, number, number, number][] = [], at = (x: number, y: number) => y * N + x;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const c = at(x, y), dx = x + 0.5 - mid, dy = y + 0.5 - mid, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + (noise(x / 8, y / 8, seed) - 0.5) * 0.9;
    // 0 Moor oben links, 1 Frost oben rechts, 2 Wüste unten rechts, 3 Dornwald unten links, 4 alter Platz
    const z = d < 7 + noise(x / 4, y / 4, seed + 7) * 3 ? 4 : a < -Math.PI / 2 || a > Math.PI ? 0 : a < 0 ? 1 : a < Math.PI / 2 ? 2 : 3;
    zone[c] = z;
    const edge = Math.min(x, y, N - 1 - x, N - 1 - y);
    if (edge < 2 + noise(x / 4, y / 4, seed + 5) * 2) { tiles[c] = z === 0 && edge < 2 ? T.Water : T.Rock; continue; }
    if (z === 4) { tiles[c] = d < 7.5 ? T.Road : T.Open; if (d < 7.5) deco[c] = d < 3.4 ? Floor.Mosaic : Floor.Street; continue; }
    const n1 = noise(x / 6, y / 6, seed + 1), n2 = noise(x / 5 + 50, y / 5, seed + 2), n3 = noise(x / 8, y / 8 + 50, seed + 3);
    const wet = [0.3, 0.16, 0.05, 0.12][z] * st.water, rock = [0.03, 0.13, 0.08, 0.03][z] * st.rough, wood = [0.26, 0.27, 0.1, 0.42][z], hill = [0.02, 0.2, 0.2, 0.1][z] * st.hills;
    if (n1 > 1 - wet - 0.1) tiles[c] = T.Water;
    else if (z === 0 && n1 > 0.62 - wet * 0.3) tiles[c] = T.Mud;
    else if (n3 > 1 - rock - 0.1) tiles[c] = T.Rock;
    else if (n2 > 1 - wood - 0.1 && r() < (z === 2 ? 0.5 : 0.84)) tiles[c] = T.Tree;
    else if (noise(x / 9 + 20, y / 9 + 20, seed + 4) > 0.86 - hill) tiles[c] = T.Hill;
  }
  const put = (c: number, t: T, d = 0) => { tiles[c] = t; deco[c] = d; };
  // Stadtmauer vor dem Gebirge, mit Lücken
  for (let i = 4; i < N - 4; i++) for (const [x, y] of [[i, 4], [i, N - 5], [4, i], [N - 5, i]]) if (noise(x / 5, y / 5, seed + 9) > 0.3) put(at(x, y), T.Wall, Build.City);
  // Zwei Prachtstraßen kreuzen sich am Forum: vier Kacheln breit, an den Seiten Säulen, an einer läuft ein Aquädukt entlang
  const m0 = Math.floor(mid), water = Math.floor(r() * 4);
  for (let side = 0; side < 4; side++) for (let i = 7; i < m0 - 4; i++) for (let j = -3; j <= 2; j++) {
    const along = side < 2 ? m0 - 1 - i : m0 + i, x = side % 2 ? along : m0 + j, y = side % 2 ? m0 + j : along, c = at(x, y), edge = j === -3 || j === 2;
    if (!edge) { put(c, T.Road, Floor.Street); continue; }
    if (tiles[c] >= T.Water) put(c, T.Open); if ((i - 8) % 3 || i > m0 - 8) continue;
    if (side === water && j === -3) { put(c, T.Prop); relics.push([x + 0.5, y + 0.5, Relic.Aqueduct, side % 2]); }
    else { const q = r(); if (q < 0.72) put(c, T.Prop, Build.Column); else if (q < 0.9) put(c, T.Rubble); }
  }
  // Am Ende jeder Straße ein Stadttor, am Forum vier Standbilder
  for (let side = 0; side < 4; side++) { const e = side < 2 ? 6 : N - 7, along = side % 2 === 1; for (const j of [-3, 2]) put(along ? at(e, m0 + j) : at(m0 + j, e), T.Prop); relics.push(along ? [e + 0.5, m0, Relic.Gate, 1] : [m0, e + 0.5, Relic.Gate, 0]); }
  for (const [i, j, k] of [[-6, -6, Relic.Statue], [5, -6, Relic.Obelisk], [-6, 5, Relic.Obelisk], [5, 5, Relic.Statue]]) { put(at(m0 + i, m0 + j), T.Prop); relics.push([m0 + i + 0.5, m0 + j + 0.5, k, i < 0 ? 0 : 2]); }
  // Je Landschaft zwei Ruinen, bunt gemischt. Die Wasserburg bekommt das Moor
  const kinds = [0, 1, 2, 3, 4, 6, 7];
  for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  kinds.splice(Math.floor(r() * 2), 0, 5);
  const flat = (kind: number) => kind === 1 || kind === 4 || kind === 7;
  /** Reste der Wohnviertel: kleine Häuser mit Türen, dazu umgestürzte Kolosse. Ringsum bleibt immer eine Kachel frei, damit nichts zugestellt ist */
  const houses = () => {
    const used: [number, number, number, number][] = [], room = (x0: number, y0: number, w: number, h: number) => x0 > 6 && y0 > 6 && x0 + w < N - 6 && y0 + h < N - 6 && Math.hypot(Math.max(0, Math.abs(x0 + w / 2 - mid) - w / 2), Math.max(0, Math.abs(y0 + h / 2 - mid) - h / 2)) > 9
      && (x0 > m0 + 3 || x0 + w < m0 - 3) && (y0 > m0 + 3 || y0 + h < m0 - 3)
      && !spots.some((s) => { const dx = Math.max(x0 - s.x, 0, s.x - x0 - w), dy = Math.max(y0 - s.y, 0, s.y - y0 - h); return Math.hypot(dx, dy) < s.r + 1.6; })
      && ![[6, 6], [N - 7, 6], [N - 7, N - 7], [6, N - 7]].some(([a, b]) => Math.hypot(Math.max(x0 - a, 0, a - x0 - w), Math.max(y0 - b, 0, b - y0 - h)) < 5)
      && !used.some(([a, b, p, q]) => x0 < a + p + 1 && a < x0 + w + 1 && y0 < b + q + 1 && b < y0 + h + 1);
    const clear = (x0: number, y0: number, w: number, h: number) => { used.push([x0, y0, w, h]); for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) { const c = at(x, y); if (tiles[c] >= T.Water || tiles[c] === T.Hill) put(c, T.Open); } };
    // Erst die Kolosse, die brauchen Platz
    for (const k of [Relic.Head, Relic.Hand, Relic.Head, Relic.Fountain]) for (let n = 0; n < 60; n++) { const x = 8 + Math.floor(r() * (N - 18)), y = 8 + Math.floor(r() * (N - 18)); if (!room(x, y, 2, 2)) continue; clear(x, y, 2, 2); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put(at(x + i, y + j), T.Prop); relics.push([x + 1, y + 1, k, Math.floor(r() * 4)]); break; }
    for (let n = 0; n < N * 9; n++) {
      const w = 4 + Math.floor(r() * 5), h = 4 + Math.floor(r() * 4), x0 = 7 + Math.floor(r() * (N - 14 - w)), y0 = 7 + Math.floor(r() * (N - 14 - h)); if (!room(x0, y0, w, h)) continue;
      clear(x0, y0, w, h);
      // Türen: eine sichere, oft eine zweite. Wo das Rauschen hoch ist, ist die Wand ganz eingestürzt
      const ring: [number, number][] = []; for (let x = 0; x < w; x++) ring.push([x, 0], [x, h - 1]); for (let y = 1; y < h - 1; y++) ring.push([0, y], [w - 1, y]);
      const split = w > 6 ? 3 + Math.floor(r() * (w - 6)) : -1, gap = 1 + Math.floor(r() * (h - 2)), way = 1 + Math.floor(r() * (w - 2)), door = way === split ? way - 1 : way, low = r() < 0.5 ? 0 : h - 1, back = r() < 0.5 ? 1 + Math.floor(r() * (h - 2)) : -1;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const q = r(); put(at(x0 + x, y0 + y), x === split && y !== gap ? T.Wall : q < 0.05 ? T.Tree : q < 0.12 ? T.Rubble : T.Open, x === split && y !== gap ? Build.House : Floor.Room); }
      for (const [x, y] of ring) { if ((y === low && x === door) || (x === w - 1 && y === back)) { put(at(x0 + x, y0 + y), T.Open, Floor.Room); continue; } const q = noise((x0 + x) / 2.6, (y0 + y) / 2.6, seed + 11); put(at(x0 + x, y0 + y), q > 0.24 ? T.Wall : q > 0.17 ? T.Rubble : T.Open, q > 0.24 ? Build.House : Floor.None); }
    }
  };
  const spots: Spot[] = [], veins: [number, number][] = [], sockets: [number, number][] = [];
  kinds.forEach((kind, n) => {
    const z = Math.floor(n / 2), a = -Math.PI + (z + 0.5) * (Math.PI / 2) + (n % 2 ? 0.4 : -0.4) + (r() - 0.5) * 0.12, R = N * (0.315 + r() * 0.05);
    const spin = Math.floor(r() * 4), plan = turned(PLANS[kind], spin), h = plan.length, w = plan[0].length;
    const fit = (v: number, s: number) => Math.max(5, Math.min(N - 5 - s, Math.round(v - s / 2))), x0 = fit(mid + Math.cos(a) * R, w), y0 = fit(mid + Math.sin(a) * R, h);
    const s: Spot = { x: 0, y: 0, r: Math.max(w, h) / 2, kind, gates: [], inner: [] };
    let vein = false, seen: [number, number][] = [];
    // Ein freier Saum, damit keine Ruine zugewachsen ist
    for (let y = y0 - 2; y < y0 + h + 2; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { const c = at(x, y); if (tiles[c] >= T.Water && tiles[c] !== T.Prop && noise(x / 2, y / 2, seed) < 0.75) put(c, T.Open); }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = plan[y][x], c = at(x0 + x, y0 + y);
      if (ch === " ") continue;
      const flat = kind === 3 || kind === 0 ? Floor.None : Floor.Room, style = [Build.Tower, Build.Hall, Build.House, Build.House, Build.House, Build.Tower, Build.Arcade, Build.Hall][kind];
      if (ch === "#") put(c, T.Wall, style); else if (ch === "B") put(c, T.Wall, Build.Shelf); else if (ch === "C" || ch === "o") put(c, T.Prop, Build.Column); else if (ch === "r") put(c, T.Rubble, flat);
      else if (ch === "F" || ch === "X") { put(c, T.Prop); relics.push([x0 + x + 0.5, y0 + y + 0.5, ch === "F" ? Relic.Furnace : Relic.Statue, spin]); }
      else if (ch === "^" || ch === "~") put(c, ch === "^" ? T.Hill : T.Water); else if (ch === "V") put(c, T.Vein); else put(c, T.Open, flat);
      if (ch === "V" && !seen.some(([p, q]) => x - p < 2 && x >= p && y - q < 2)) { veins.push([x0 + x, y0 + y]); seen.push([x, y]); }
      if (ch === "S" && !vein) { vein = true; sockets.push([x0 + x, y0 + y]); s.x = x0 + x + 1; s.y = y0 + y + 1; }
    }
    // Innen ist, was vom Herdfeuer aus erreichbar ist, ohne die Mauerlinie zu verlassen
    const inBox = (c: number) => { const x = (c % N) - x0, y = Math.floor(c / N) - y0; return x > 0 && y > 0 && x < w - 1 && y < h - 1 && plan[y][x] !== " " && plan[y][x] !== "~"; };
    const list = [at(s.x, s.y)], had = new Set(list);
    for (const c of list) for (const d of [1, N, -1, -N]) { const q = c + d; if (!had.has(q) && inBox(q) && tiles[q] < T.Water) { had.add(q); list.push(q); } }
    s.inner = list;
    if (flat(kind)) for (let y = -3; y < 3; y++) for (let x = -3; x < 3; x++) { const c = at(s.x + x, s.y + y); if (tiles[c] === T.Open && deco[c] === Floor.Room && Math.hypot(x + 0.5, y + 0.5) < 3) deco[c] = Floor.Mosaic; }
    spots.push(s);
  });
  houses();
  // Die Tore der Landschaften in den Ecken, Straßen zum Platz und von dort zu den Ruinen
  const doors: [number, number][] = [[6, 6], [N - 7, 6], [N - 7, N - 7], [6, N - 7]], heart = at(Math.floor(mid), Math.floor(mid));
  for (const [x, y] of doors) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) tiles[at(x + i, y + j)] = T.Open;
  const was = tiles.slice(); carve(tiles, N, heart, [...doors.map(([x, y]) => at(x, y)), ...spots.map((s) => at(s.x, s.y))], true);
  for (let c = 0; c < N * N; c++) if (tiles[c] !== was[c]) deco[c] = tiles[c] === T.Road ? deco[c] || Floor.Street : 0;
  for (const s of spots) { s.inner = s.inner.filter((c) => tiles[c] < T.Water); for (const c of s.inner) if (tiles[c] === T.Road) tiles[c] = T.Open; seal(tiles, N, heart, s); }
  const starts: [number, number][] = Array.from({ length: Math.max(8, people) }, (_, i) => { const a = (i / Math.max(8, people)) * Math.PI * 2; return [mid + Math.cos(a) * 3, mid + Math.sin(a) * 3]; });
  return { w: N, h: N, tiles, zone, veins, sockets, spots, starts, doors, deco, /* Wo eine Ruine in die Straße ragt, entfällt das Einzelstück */ relics: relics.filter(([x, y, k, turn]) => (k === Relic.Gate ? [-3, 2] : [0]).every((o) => { const c = at(Math.floor(x) + (turn % 2 ? 0 : o), Math.floor(y) + (turn % 2 ? o : 0)); return tiles[c] === T.Prop && !deco[c]; })) };
}
