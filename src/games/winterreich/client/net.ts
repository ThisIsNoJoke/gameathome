// client/net.ts — Verbindung zum Raum: über WLAN (WebSocket) oder direkt im Gerät (Solo)
import { GameHost, RTS_TICK_MS } from "../host";

export type Link = { send(m: object): void; close(): void; local: boolean; host?: GameHost };
type Handler = (m: Record<string, unknown> & { t: string }) => void;

function stored(key: string, make: () => string): string {
  try { const v = localStorage.getItem(key); if (v) return v; const n = make(); localStorage.setItem(key, n); return n; } catch { return make(); }
}
const randomId = () => Array.from({ length: 12 }, () => "abcdefghijkmnpqrstuvwxyz23456789"[(Math.random() * 32) | 0]).join("");
export const pid = stored("wr-pid", randomId);
export const roomCode = () => Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[(Math.random() * 32) | 0]).join("");

export function online(room: string, name: string, watch: boolean, on: Handler, status: (ok: boolean) => void): Link {
  let ws: WebSocket | null = null, closed = false, timer = 0;
  const url = () => `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/winterreich?${new URLSearchParams({ room, pid: watch ? "tv" + pid : pid, name, watch: watch ? "1" : "0" })}`;
  const open = () => {
    clearTimeout(timer);
    if (closed) return;
    ws = new WebSocket(url());
    ws.onopen = () => status(true);
    ws.onmessage = (e) => on(JSON.parse(e.data as string));
    ws.onclose = () => { if (closed) return; status(false); timer = setTimeout(open, 1200) as unknown as number; };
  };
  // Handy aus dem Standby: sofort neu verbinden statt auf den Timeout zu warten
  const wake = () => { if (!document.hidden && ws && ws.readyState > 1) open(); };
  document.addEventListener("visibilitychange", wake);
  open();
  return {
    local: false,
    send: (m) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); },
    close: () => { closed = true; clearTimeout(timer); document.removeEventListener("visibilitychange", wake); ws?.close(); },
  };
}

/** Lokaler Raum im selben Gerät. watch=true für die lebende Kulisse auf der Startseite */
export function local(name: string, watch: boolean, on: Handler): Link {
  const host = new GameHost("SOLO");
  host.scenery = watch;
  host.join("me", name, watch, (s) => on(JSON.parse(s)));
  let at = performance.now();
  const loop = setInterval(() => {
    const now = performance.now();
    if (now - at > 1000) at = now - RTS_TICK_MS; // war im Hintergrund: nicht nachholen
    while (now - at >= RTS_TICK_MS) { at += RTS_TICK_MS; host.tick(); }
  }, 25);
  return { local: true, host, send: (m) => host.receive("me", JSON.stringify(m)), close: () => clearInterval(loop) };
}
