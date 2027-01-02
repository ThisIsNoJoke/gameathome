// client/native.ts — Brücke zur iPad-App (ios/). Im Browser ist app = false und nichts hiervon läuft.
type Port = { postMessage(m: unknown): Promise<unknown> };
type Host = Window & { /** Ersatz-Brücke: Datei zum Mitnehmen (offline.ts) und Testfassung (ios/probe.ts) */ ffPort?: Port; /** Testfassung: so weit ist die Uhr für das Bild der Woche vorgestellt */ ffAhead?: number; webkit?: { messageHandlers?: { fingerfarben?: Port } }; ffSaved?: string; ffKeep?: (text: string) => boolean; ffOwned?: string[]; ffOwnedChanged?: (ids: string[]) => void };
const host = window as Host, port = host.ffPort ?? host.webkit?.messageHandlers?.fingerfarben;
/** Eine einzelne HTML-Datei im Browser: verhält sich wie die App, hat aber deren Rahmen nicht */
export const file = Boolean(host.ffPort) && !host.webkit?.messageHandlers?.fingerfarben;
/** Hier ist das Abo womöglich nur gespielt */
export const pretend = Boolean(host.ffPort);
/** Uhr für das Bild der Woche */
export const clock = () => Date.now() + (host.ffAhead ?? 0);

export const app = Boolean(port);
/** month: bei einem Jahresabo der Preis auf den Monat umgerechnet */
export type Offer = { id: string; price: string; month?: string };
export type Bought = "ok" | "pending" | "cancelled" | "failed";

/** Laufendes Abo. Die App meldet jede Änderung, auch Abos von anderen Geräten, das Ende und Erstattungen. */
let owned = host.ffOwned ?? [];
const listeners = new Set<() => void>();
export const ownedPacks = () => owned;
export const onOwned = (f: () => void) => { listeners.add(f); return () => listeners.delete(f); };
if (app) host.ffOwnedChanged = (ids) => { if (String(ids) === String(owned)) return; owned = ids; for (const f of listeners) f(); };

async function ask<T>(m: Record<string, unknown>, otherwise: T): Promise<T> {
  try { return (await port!.postMessage(m)) as T; } catch { return otherwise; }
}
export const offers = () => ask<Offer[]>({ do: "offers" }, []);
export const buy = (id: string) => ask<Bought>({ do: "buy", id }, "failed");
export const restore = () => ask<boolean>({ do: "restore" }, false);
/** Abo ändern oder kündigen: Apples eigene Ansicht */
export const manage = () => ask<boolean>({ do: "manage" }, false);
/** Nutzungsbedingungen im Browser des iPads. Die Adresse steht fest in der App. */
export const terms = () => void ask({ do: "terms" }, null);
/** Die Bilder sind zu sehen: Das Startbild darf gehen */
export const shown = () => void ask({ do: "shown" }, null);
/** Das Kind tippt schon: Was noch darüber läuft, macht sofort Platz */
export const hurry = () => void ask({ do: "hurry" }, null);
/** Gemalte Bilder liegen als Datei in der App, nicht im Browserspeicher: den darf iOS bei Platzmangel leeren */
export const saved = () => host.ffSaved ?? "";
export function saveArt(text: string): boolean {
  // Die Datei zum Mitnehmen merkt sofort, wenn der Browserspeicher voll ist
  if (host.ffKeep) return host.ffKeep(text);
  void ask({ do: "save", text }, null);
  return true;
}

/** Teilen-Menü des iPads: speichern, Nachricht, AirDrop … rate: Hat es geklappt, darf die App danach die Eltern um eine Bewertung bitten (Bridge.swift). */
export async function share(file: Blob, name: string, rate = false): Promise<boolean> {
  const url = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(file); });
  return ask({ do: "share", name, rate, data: url.slice(url.indexOf(",") + 1) }, false);
}
