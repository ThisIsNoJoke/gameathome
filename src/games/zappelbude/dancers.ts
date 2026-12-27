// src/games/zappelbude/dancers.ts — Wählbare Vortänzer. Aussehen: client/dancer.ts
export const DANCERS = [
  { id: "auto", name: "Passend zum Lied" }, { id: "hops", name: "Hops" }, { id: "flatter", name: "Flatter" }, { id: "rosti", name: "Rosti" },
  { id: "wattilda", name: "Wattilda" }, { id: "rudi", name: "Rudi" }, { id: "sepp", name: "Sepp" }, { id: "locke", name: "Locke" }, { id: "juna", name: "Juna" },
] as const;
export type DancerId = (typeof DANCERS)[number]["id"];
export const isDancer = (v: unknown): v is DancerId => DANCERS.some((d) => d.id === v);
