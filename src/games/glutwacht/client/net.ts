// client/net.ts — Verbindung, Adresse und kleine Helfer für Fernseher und Handy
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q)!;
export const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } },
};
export const random = (n: number, abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789") => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");

/** busy: Gerade müsste ständig etwas kommen. Bleibt es dann 5 s still, ist die Verbindung tot, auch wenn der Browser es nicht merkt */
export function connect(query: Record<string, string>, onMessage: (m: any) => void, busy = () => false): (m: object) => void {
  let ws: WebSocket, quiet = 0;
  const open = () => {
    quiet = 0;
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(query)}`);
    ws.onopen = () => { $("#net").hidden = true; };
    ws.onmessage = (e) => { quiet = 0; onMessage(JSON.parse(e.data as string)); };
    ws.onclose = () => { $("#net").hidden = false; setTimeout(open, 1000); };
  };
  open();
  setInterval(() => {
    if (!busy() || document.hidden) { quiet = 0; return; }
    if (++quiet < 5) return;
    ws.onopen = ws.onmessage = ws.onclose = null; ws.close(); $("#net").hidden = false; open();
  }, 1000);
  return (m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); };
}
/** Adresse für andere Geräte: /join für Handys, / für den gemeinsamen Bildschirm */
export async function shareUrl(path: "/" | "/join"): Promise<string> {
  const info = (await fetch("/api/info").then((r) => r.json()).catch(() => null)) as { advertisedHost?: string } | null;
  const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  return `${location.protocol}//${local && info?.advertisedHost ? info.advertisedHost : location.host}${path}`;
}

const svg = (body: string, box = 24) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true">${body}</svg>`;
/** Reihenfolge wie GOODS: Holz, Nahrung, Stein, Fell, Lehm, Erz, Eisen */
export const GOOD_ICONS = [
  svg(`<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>`),
  svg(`<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  svg(`<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>`),
  svg(`<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>`),
  svg(`<path d="M3 18c0-5 3-6 5-9 2-2 5-2 7 0 1 3 6 4 6 9 0 2-18 2-18 0z" fill="#b4623c"/><path d="M8 10c2-2 5-2 6 0" stroke="#dd9268" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M6 17c3-1 5 1 8 0" stroke="#82411f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  svg(`<path d="M4 16l2-8 7-4 7 6-1 8-7 3-6-1z" fill="#5d6570"/><path d="M8 10l3-1 1 3-3 1zM14 8l3 2-2 2zM13 15l3-1 1 3-3 1zM7 16l2-1 1 2z" fill="#f0a05a"/>`),
  svg(`<path d="M6 10h9l6 7H3z" fill="#b9c6d2"/><path d="M6 10h9l1.500 2H5z" fill="#e8f0f6"/><path d="M3 17h18v2H3z" fill="#77848f"/>`),
];
export const FLAME = svg(`<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>`);
export const HEART = svg(`<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>`);
export const WARM = svg(`<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>`);
