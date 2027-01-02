// client/native.ts — Brücke zur iPad-App (ios/). Im Browser ist app = false und nichts hiervon läuft.
type Port = { postMessage(m: unknown): Promise<unknown> };
type Host = Window & { /** Ersatz-Brücke der Datei zum Mitnehmen (offline.ts) */ ffPort?: Port; webkit?: { messageHandlers?: { fingerfarben?: Port } }; ffSaved?: string; ffKeep?: (text: string) => boolean; ffOwned?: string[]; ffOwnedChanged?: (ids: string[]) => void; ffTeaser?: string };
const host = window as Host, port = host.ffPort ?? host.webkit?.messageHandlers?.fingerfarben;
/** Eine einzelne HTML-Datei im Browser: verhält sich wie die App, hat aber deren Rahmen nicht */
export const file = Boolean(host.ffPort);

export const app = Boolean(port);
export type Offer = { id: string; price: string };
export type Bought = "ok" | "pending" | "cancelled" | "failed";

/** Gekaufte Pakete. Die App meldet jede Änderung, auch Käufe von anderen Geräten und Erstattungen. */
let owned = host.ffOwned ?? [];
const listeners = new Set<() => void>();
export const ownedPacks = () => owned;
export const onOwned = (f: () => void) => { listeners.add(f); return () => listeners.delete(f); };
if (app) host.ffOwnedChanged = (ids) => { if (String(ids) === String(owned)) return; owned = ids; for (const f of listeners) f(); };

/** So zeigen sich verschlossene Bilder: "buch" (ein geschlossenes Buch zum Aufschlagen) oder "liste" (alle gleich unter den freien). Die Vorführung (offline.ts --shop) schaltet um. */
export const teaser = (): string => host.ffTeaser ?? "buch";

async function ask<T>(m: Record<string, unknown>, otherwise: T): Promise<T> {
  try { return (await port!.postMessage(m)) as T; } catch { return otherwise; }
}
export const offers = () => ask<Offer[]>({ do: "offers" }, []);
export const buy = (id: string) => ask<Bought>({ do: "buy", id }, "failed");
export const restore = () => ask<boolean>({ do: "restore" }, false);
/** Gemalte Bilder liegen als Datei in der App, nicht im Browserspeicher: den darf iOS bei Platzmangel leeren */
export const saved = () => host.ffSaved ?? "";
export function saveArt(text: string): boolean {
  // Die Datei zum Mitnehmen merkt sofort, wenn der Browserspeicher voll ist
  if (host.ffKeep) return host.ffKeep(text);
  void ask({ do: "save", text }, null);
  return true;
}

/** Teilen-Menü des iPads: speichern, Nachricht, AirDrop … */
export async function share(file: Blob, name: string): Promise<boolean> {
  const url = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(file); });
  return ask({ do: "share", name, data: url.slice(url.indexOf(",") + 1) }, false);
}
