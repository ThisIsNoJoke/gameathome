// src/kit/delta.ts — GEMEINSAM. Nur übertragen, was sich seit dem letzten Stand geändert hat.
// Regeln: Ein Feld mit null ist weggefallen (Stände enthalten selbst kein null). Listen aus Objekten oder Listen mit gleicher
// Länge werden je Eintrag verglichen und kommen als {Index: Änderung}, alle anderen Listen werden im Ganzen ersetzt.
type Json = unknown;
/** So überträgt ein Spiel seine Stände binär: patch(a, diff(a, b)) ergibt wieder b, a bleibt unverändert */
export type Wire<S> = { diff(a: S, b: S): Uint8Array; patch(a: S, d: Uint8Array): S };
/** Binärer Stand auf der Leitung: vier Byte Taktnummer, dann die Änderung */
export function frame(n: number, body: Uint8Array): Uint8Array { const out = new Uint8Array(body.length + 4); new DataView(out.buffer).setUint32(0, n); out.set(body, 4); return out; }
export function unframe(data: ArrayBuffer | Uint8Array): { n: number; d: Uint8Array } {
  const b = data instanceof Uint8Array ? data : new Uint8Array(data);
  return { n: new DataView(b.buffer, b.byteOffset).getUint32(0), d: b.subarray(4) };
}
type Dict = Record<string, Json>;
const nested = (v: Json): v is object => typeof v === "object" && v !== null;
const rows = (v: Json): v is Json[] => Array.isArray(v) && v.length > 0 && v.every(nested);

/** undefined = nichts geändert */
export function diff(a: Json, b: Json): Json {
  if (a === b) return undefined;
  if (Array.isArray(b)) {
    if (!rows(a) || !rows(b) || a.length !== b.length) return JSON.stringify(a) === JSON.stringify(b) ? undefined : b;
  } else if (!nested(a) || !nested(b) || Array.isArray(a)) return b;
  const out: Dict = {}, was = a as Dict, now = b as Dict;
  let some = false;
  for (const k in now) { if (now[k] === undefined) continue; const d = diff(was[k], now[k]); if (d !== undefined) { out[k] = d; some = true; } }
  for (const k in was) if (was[k] !== undefined && now[k] === undefined) { out[k] = null; some = true; }
  return some ? out : undefined;
}

/** Gegenstück zu diff. Der alte Stand bleibt unverändert, Gleiches wird geteilt: Stände also nie verändern. */
export function patch<T>(a: T, d: Json): T {
  if (d === undefined) return a;
  if (!nested(d) || Array.isArray(d) || !nested(a)) return d as T;
  const out = (Array.isArray(a) ? [...a] : { ...a }) as Dict;
  for (const [k, v] of Object.entries(d)) if (v === null) delete out[k]; else out[k] = patch(out[k], v);
  return out as T;
}
