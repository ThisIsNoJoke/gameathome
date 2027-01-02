// client/shelf.ts — Fertig gemalte Bilder zum schnellen Wiederaufschlagen. Nur eine Abkürzung: Fehlt hier etwas, wird es aus den Strichen neu gemalt.
type Row = { id: string; /** Stand: Zahl der Striche und der letzte */ stamp: string; at: number; img: Blob };
const KEEP = 60, NEAR = 3;
const near = new Map<string, { stamp: string; c: HTMLCanvasElement }>();
let opened: Promise<IDBDatabase | null> | null = null;
const db = () => opened ??= new Promise((ok) => {
  try {
    const q = indexedDB.open("fingerfarben-bilder", 1);
    q.onupgradeneeded = () => q.result.createObjectStore("bilder", { keyPath: "id" }).createIndex("at", "at");
    q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => ok(null);
  } catch { ok(null); }
});
const store = async (mode: IDBTransactionMode) => (await db())?.transaction("bilder", mode).objectStore("bilder");

export const stampOf = (s: { id: string }[]): string => `${s.length}:${s[s.length - 1]?.id ?? ""}`;
/** Die letzten paar liegen griffbereit */
export const at = (id: string, stamp: string): HTMLCanvasElement | null => { const n = near.get(id); return n?.stamp === stamp ? n.c : null; };
export async function find(id: string, stamp: string): Promise<ImageBitmap | null> {
  try {
    const s = await store("readonly");
    if (!s) return null;
    const row = await new Promise<Row | undefined>((ok) => { const q = s.get(id); q.onsuccess = () => ok(q.result as Row | undefined); q.onerror = () => ok(undefined); });
    return row?.stamp === stamp ? await createImageBitmap(row.img) : null;
  } catch { return null; }
}
export function put(id: string, stamp: string, c: HTMLCanvasElement): void {
  near.delete(id); near.set(id, { stamp, c });
  while (near.size > NEAR) near.delete(near.keys().next().value!);
  c.toBlob((img) => {
    if (img) void store("readwrite").then((s) => {
      if (!s) return;
      s.put({ id, stamp, at: Date.now(), img } satisfies Row);
      const n = s.count();
      n.onsuccess = () => { let over = n.result - KEEP; if (over > 0) s.index("at").openCursor().onsuccess = (e) => { const c = (e.target as IDBRequest<IDBCursorWithValue | null>).result; if (c && over-- > 0) { c.delete(); c.continue(); } }; };
    }).catch(() => { /* kein Platz: dann eben neu malen */ });
  }, "image/jpeg", 0.94);
}
export function drop(id: string): void { near.delete(id); void store("readwrite").then((s) => s?.delete(id)).catch(() => { /* war nicht da */ }); }
