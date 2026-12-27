// src/games/kistenkracher/arena.ts — Spielfelder: Wände, feste Kisten, Rollkisten, Startplätze
//
// Zeichen je Feld: # Wand (unzerstörbar), x feste Kiste (sprengbar), o Rollkiste (verschiebbar),
// c Rollkiste mit Riss (der nächste Treffer zerlegt sie), Leerzeichen = Boden
export type Cell = "#" | "x" | "o" | "c" | " ";
export type Arena = { w: number; h: number; grid: Cell[]; spawns: { x: number; y: number }[] };
export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;

export function rng(seed: number): () => number {
  let s = (Math.abs(seed) % 2147483646) + 1;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Labyrinth: jeder Gang ist erreichbar, und zusätzliche Durchbrüche verhindern Sackgassen-Fallen */
function maze(a: Arena, rnd: () => number): void {
  const at = (x: number, y: number) => y * a.w + x;
  const seen = new Set<number>([at(1, 1)]), stack = [[1, 1]];
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const open = DIRS.filter(([dx, dy]) => { const u = x + dx * 2, v = y + dy * 2; return u > 0 && v > 0 && u < a.w - 1 && v < a.h - 1 && !seen.has(at(u, v)); });
    if (!open.length) { stack.pop(); continue; }
    const [dx, dy] = open[Math.floor(rnd() * open.length)];
    a.grid[at(x + dx, y + dy)] = " ";
    seen.add(at(x + dx * 2, y + dy * 2));
    stack.push([x + dx * 2, y + dy * 2]);
  }
  for (let y = 1; y < a.h - 1; y++) for (let x = 1; x < a.w - 1; x++) if ((x + y) % 2 && a.grid[at(x, y)] === "#" && rnd() < 0.5) a.grid[at(x, y)] = " ";
  // Übrige Sackgassen öffnen
  for (let y = 1; y < a.h; y += 2) for (let x = 1; x < a.w; x += 2) {
    const walls = DIRS.filter(([dx, dy]) => a.grid[at(x + dx, y + dy)] === "#");
    const inner = walls.filter(([dx, dy]) => x + dx > 0 && y + dy > 0 && x + dx < a.w - 1 && y + dy < a.h - 1);
    if (walls.length >= 3 && inner.length) { const [dx, dy] = inner[Math.floor(rnd() * inner.length)]; a.grid[at(x + dx, y + dy)] = " "; }
  }
}

export function buildArena(kind: string, players: number, seed: number): Arena {
  // Ungerade Maße, sonst geht das Raster aus Wänden und Gängen nicht auf
  const w = players > 4 ? 23 : 19, h = players > 4 ? 15 : 13, rnd = rng(seed), mx = Math.floor(w / 4) * 2 + 1, my = Math.floor(h / 4) * 2 + 1;
  const a: Arena = { w, h, grid: [], spawns: [[1, 1], [w - 2, h - 2], [w - 2, 1], [1, h - 2], [mx, 1], [mx, h - 2], [1, my], [w - 2, my]].slice(0, players).map(([x, y]) => ({ x, y })) };
  const at = (x: number, y: number) => y * w + x;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const edge = !x || !y || x === w - 1 || y === h - 1;
    a.grid.push(edge || (kind === "labyrinth" ? x % 2 === 0 || y % 2 === 0 : x % 2 === 0 && y % 2 === 0) ? "#" : " ");
  }
  if (kind === "labyrinth") maze(a, rnd);
  if (kind === "hallen") {
    // Vier Hallen mit Toren, innen nur vereinzelte Pfeiler
    for (let y = 2; y < h - 2; y += 2) for (let x = 2; x < w - 2; x += 2) if (rnd() < 0.55) a.grid[at(x, y)] = " ";
    const cx = (w - 1) / 2, cy = (h - 1) / 2;
    for (let y = 1; y < h - 1; y++) if (y !== 3 && y !== h - 4 && Math.abs(y - cy) > 1) a.grid[at(cx, y)] = "#";
    for (let x = 1; x < w - 1; x++) if (x !== 3 && x !== w - 4 && Math.abs(x - cx) > 1) a.grid[at(x, cy)] = "#";
    for (const dx of [-1, 1]) for (const dy of [-1, 1]) a.grid[at(cx + dx, cy + dy)] = " "; // sonst kann die Mitte zugemauert sein
    for (const s of a.spawns) a.grid[at(s.x, s.y)] = " ";
  }
  // Rund um die Startplätze bleibt frei: weit genug, um der ersten eigenen Bombe zu entkommen
  const keep = new Set<number>();
  for (const s of a.spawns) {
    let ring = [at(s.x, s.y)];
    keep.add(ring[0]);
    for (let d = 0; d < 3; d++) ring = ring.flatMap((c) => DIRS.map(([dx, dy]) => c + dx + dy * w)).filter((c) => a.grid[c] === " " && !keep.has(c) && keep.add(c));
  }
  a.grid.forEach((c, i) => { if (c === " " && !keep.has(i)) { const r = rnd(); if (r < 0.5) a.grid[i] = "x"; else if (r < 0.68) a.grid[i] = "o"; } });
  return a;
}
