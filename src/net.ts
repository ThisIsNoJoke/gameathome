// src/net.ts — GEMEINSAM (Branch "basis"). Unter welcher Adresse erreichen andere Geräte diesen Server?
import { networkInterfaces } from "node:os";

export const PORT = Number(process.env.PORT ?? 3000);

export type Address = { ip: string; label: string };

/** Hotspot zuerst: Wer ihn einschaltet, will ihn benutzen. Mobilfunk und VPN sind für andere Geräte nicht erreichbar. */
function classify(iface: string): { label: string; rank: number } {
  if (/^(swlan|ap|softap|wlan[1-9])/.test(iface)) return { label: "Hotspot", rank: 0 };
  if (/^(wlan|wlp|wlx)/.test(iface)) return { label: "WLAN", rank: 1 };
  if (/^(eth|en)/.test(iface)) return { label: "Netzwerk", rank: 2 };
  if (/^(rmnet|ccmni|tun|tap|ppp|wg|v4-|docker|br-|veth)/.test(iface)) return { label: "", rank: 9 };
  return { label: iface, rank: 3 };
}

/** Ausgabe von ifconfig in [Schnittstelle, IPv4] zerlegen */
export function parseIfconfig(text: string): [iface: string, ip: string][] {
  return text.split(/\n(?=\S)/).flatMap((block): [string, string][] => {
    const iface = /^([^\s:]+)/.exec(block)?.[1];
    const ip = /\binet\s+(?:addr:)?(\d+\.\d+\.\d+\.\d+)\b/.exec(block)?.[1];
    return iface && ip ? [[iface, ip]] : [];
  });
}

export function rankAddresses(found: [iface: string, ip: string][]): Address[] {
  const seen = new Set<string>();
  const all = found
    .filter(([, ip]) => !ip.startsWith("127.") && !seen.has(ip) && seen.add(ip))
    .map(([iface, ip]) => ({ ip, ...classify(iface) }))
    .sort((a, b) => a.rank - b.rank);
  return all.filter((a) => a.rank < 9).map(({ ip, label }) => ({ ip, label }));
}

function detect(): Address[] {
  try {
    const out = Bun.spawnSync({ cmd: ["ifconfig"], stdout: "pipe", stderr: "ignore" });
    const list = rankAddresses(parseIfconfig(new TextDecoder().decode(out.stdout)));
    if (list.length) return list;
  } catch {
    // ifconfig fehlt: unten geht es ohne weiter
  }
  try {
    return rankAddresses(Object.entries(networkInterfaces()).flatMap(([iface, list]) =>
      (list ?? []).filter((a) => a.family === "IPv4").map((a): [string, string] => [iface, a.address])));
  } catch {
    return []; // Android sperrt das je nach Version
  }
}

/** ADVERTISE_HOST darf mit oder ohne http:// und Port angegeben werden */
export function parseOverride(value: string | undefined, port: number): string | null {
  const host = value?.trim().replace(/^https?:\/\//, "").split("/")[0];
  if (!host) return null;
  return /:\d+$/.test(host) ? host : `${host}:${port}`;
}

let cache: { at: number; list: Address[] } = { at: -Infinity, list: [] };
export function addresses(): Address[] {
  if (Date.now() - cache.at > 3000) cache = { at: Date.now(), list: detect() };
  return cache.list;
}

/** Auf der Startseite ausgewählte Adresse; gilt für alle QR-Codes, auch in den Spielen */
let chosen: string | null = null;
export function chooseAddress(ip: unknown): boolean {
  if (!addresses().some((a) => a.ip === ip)) return false;
  chosen = ip as string;
  return true;
}

export function advertisedHost(req: Request): string {
  const list = addresses();
  if (chosen && list.some((a) => a.ip === chosen)) return `${chosen}:${PORT}`;
  const fallback = list[0] ? `${list[0].ip}:${PORT}` : new URL(req.url).host;
  return parseOverride(process.env.ADVERTISE_HOST, PORT) ?? fallback;
}
