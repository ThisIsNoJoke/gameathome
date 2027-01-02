// client/forms.ts — Formen, aus denen alle Ausmalbilder gebaut sind (pictures.ts, more/)
export const n = (v: number) => Math.round(v * 10) / 10;
/** Ellipse, wahlweise gedreht (Grad) */
export function o(x: number, y: number, rx: number, ry = rx, deg = 0): string {
  const a = deg * Math.PI / 180, dx = n(Math.cos(a) * rx), dy = n(Math.sin(a) * rx);
  return `M${n(x - dx)} ${n(y - dy)}A${rx} ${ry} ${deg} 1 1 ${n(x + dx)} ${n(y + dy)}A${rx} ${ry} ${deg} 1 1 ${n(x - dx)} ${n(y - dy)}Z`;
}
export const box = (x: number, y: number, w: number, h: number, r = 0) => r
  ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`
  : `M${x} ${y}h${w}v${h}h${-w}Z`;
export function star(x: number, y: number, r: number, inner = 0.5, tips = 5): string {
  return Array.from({ length: tips * 2 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / tips, q = i % 2 ? r * inner : r;
    return `${i ? "L" : "M"}${n(x + Math.cos(a) * q)} ${n(y + Math.sin(a) * q)}`;
  }).join("") + "Z";
}
export const heart = (x: number, y: number, s: number) => `M${x} ${y + s}C${x - s * 1.7} ${y - s * 0.1} ${x - s} ${y - s * 1.2} ${x} ${y - s * 0.4}C${x + s} ${y - s * 1.2} ${x + s * 1.7} ${y - s * 0.1} ${x} ${y + s}Z`;
/** Sonnenstrahl: unten rund und breit, nach außen schmaler */
export function ray(x: number, y: number, deg: number, from: number, to: number, wide: number): string {
  const a = deg * Math.PI / 180, l = to - from, p = (u: number, v: number) => `${n(x + Math.cos(a) * (from + l * u) - Math.sin(a) * wide * v)} ${n(y + Math.sin(a) * (from + l * u) + Math.cos(a) * wide * v)}`;
  return `M${p(0, 0)}C${p(0, 0.75)} ${p(0.12, 1)} ${p(0.35, 0.95)}C${p(0.6, 0.85)} ${p(0.98, 0.65)} ${p(1, 0)}C${p(0.98, -0.65)} ${p(0.6, -0.85)} ${p(0.35, -0.95)}C${p(0.12, -1)} ${p(0, -0.75)} ${p(0, 0)}Z`;
}
const RAYS = 8;
/** Alle Sonnen sehen gleich aus: Scheibe und acht Strahlen, zusammen eine Fläche zum Ausmalen. Die Scheibe ist das erste Stück des Pfads (figures.ts). */
export const sun = (x: number, y: number, r: number) => o(x, y, n(r * 0.84)) + ring(RAYS, (d) => ray(x, y, d + 22.5, r * 1.08, r * 1.6, r * 0.21)).join("");
export const cloud = (x: number, y: number, s: number) => `M${x - 1.5 * s} ${y + 0.6 * s}a${0.6 * s} ${0.6 * s} 0 0 1 ${0.1 * s} ${-1.2 * s}a${0.9 * s} ${0.9 * s} 0 0 1 ${1.7 * s} ${-0.4 * s}a${0.75 * s} ${0.75 * s} 0 0 1 ${1.1 * s} ${1.6 * s}Z`;
export const ring = (count: number, make: (deg: number) => string) => Array.from({ length: count }, (_, i) => make(i * 360 / count));
/** Punkt auf einem Kreis */
export const at = (x: number, y: number, r: number, deg: number): [number, number] => [n(x + Math.cos(deg * Math.PI / 180) * r), n(y + Math.sin(deg * Math.PI / 180) * r)];

/** Runde Linie durch Punkte: "x y, x y, …". Ein ! hinter einem Punkt macht dort eine Ecke. */
function through(text: string, closed: boolean): string {
  const p = text.split(",").map((s) => { const m = s.trim().match(/^(-?[\d.]+) +(-?[\d.]+)(!?)$/); if (!m) throw new Error(`Punkt ${s} in ${text}`); return { x: Number(m[1]), y: Number(m[2]), hard: m[3] === "!" }; }), N = p.length;
  const get = (i: number) => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
  // Anfasser in Richtung der Nachbarn und so lang wie das Stück: schießt auch bei ungleichen Abständen nicht über
  const handle = (i: number, way: 1 | -1) => {
    const c = get(i), a = get(i - 1), b = get(i + 1), l = Math.hypot(b.x - a.x, b.y - a.y) || 1, q = get(i + way), far = c.hard ? 0 : Math.hypot(q.x - c.x, q.y - c.y) * 0.37 * way;
    return `${n(c.x + (b.x - a.x) / l * far)} ${n(c.y + (b.y - a.y) / l * far)}`;
  };
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < (closed ? N : N - 1); i++) { const e = get(i + 1); d += `C${handle(i, 1)} ${handle(i + 1, -1)} ${e.x} ${e.y}`; }
  return closed ? `${d}Z` : d;
}
export const blob = (text: string) => through(text, true);
export const line = (text: string) => through(text, false);
