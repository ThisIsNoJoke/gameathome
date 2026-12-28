// src/games/breitseite/pack.ts — Truppen dicht gepackt: 9 Byte je Boot, als Base64 im Stand. Als Zahlenliste wären es rund 28.
export type BoatRow = [id: number, kind: number, team: number, x: number, y: number, dir: number, hp: number];
const SIZE = 9, FINE = 20;

export function packBoats(rows: BoatRow[]): string {
  const b = new Uint8Array(rows.length * SIZE), v = new DataView(b.buffer);
  rows.forEach(([id, kind, team, x, y, dir, hp], k) => {
    const o = k * SIZE;
    v.setUint16(o, id); v.setUint8(o + 2, kind * 8 + team);
    v.setUint16(o + 3, Math.max(0, Math.round(x * FINE))); v.setUint16(o + 5, Math.max(0, Math.round(y * FINE)));
    v.setInt8(o + 7, Math.round(Math.atan2(Math.sin(dir), Math.cos(dir)) * FINE)); v.setUint8(o + 8, hp);
  });
  return btoa(String.fromCharCode(...b));
}
export function unpackBoats(text: string): BoatRow[] {
  const s = atob(text), v = new DataView(Uint8Array.from(s, (c) => c.charCodeAt(0)).buffer);
  return Array.from({ length: s.length / SIZE }, (_, k): BoatRow => {
    const o = k * SIZE, kt = v.getUint8(o + 2);
    return [v.getUint16(o), kt >> 3, kt & 7, v.getUint16(o + 3) / FINE, v.getUint16(o + 5) / FINE, v.getInt8(o + 7) / FINE, v.getUint8(o + 8)];
  });
}
