// client/net.ts — Verbindung mit Wiederverbinden und gemeinsamer Uhr. Alle Geräte rechnen in Serverzeit.
import type { RateMsg, State } from "../server";

export const query = new URLSearchParams(location.search);
export const watch = query.get("watch") === "1";
export const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } },
};
export const random = (n: number, abc: string) => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export type Handlers = { state(s: State): void; rate?(m: RateMsg): void; https?(port: number | null): void; open?(): void; lost?(tries: number): void };
export type Net = { send(m: object): void; /** performance.now() in Serverzeit */ server(local?: number): number; local(server: number): number };

export function connect(room: string, pid: string, name: string, on: Handlers): Net {
  let ws: WebSocket, tries = 0, samples: { rtt: number; off: number }[] = [], offset = Date.now() - performance.now();
  const send = (m: object) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };
  const ping = () => send({ t: "ping", c: performance.now() });
  const open = () => {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/zappelbude?${new URLSearchParams({ room, pid, name, ...(watch ? { watch: "1" } : {}) })}`);
    ws.onopen = () => { tries = 0; samples = []; for (let i = 0; i < 6; i++) setTimeout(ping, i * 120); on.open?.(); };
    ws.onmessage = (e) => {
      const now = performance.now(), m = JSON.parse(e.data as string);
      if (m.t === "pong") {
        samples.push({ rtt: now - m.c, off: m.s - (now + m.c) / 2 });
        if (samples.length > 12) samples.shift();
        offset = samples.reduce((a, b) => (b.rtt < a.rtt ? b : a)).off; // schnellste Antwort ist die genaueste
      }
      else if (m.t === "state") on.state(m as State);
      else if (m.t === "rate") on.rate?.(m as RateMsg);
      else if (m.t === "https") on.https?.(m.port as number | null);
    };
    ws.onclose = () => { on.lost?.(++tries); setTimeout(open, Math.min(3000, 500 * tries)); };
  };
  open();
  setInterval(ping, 2500);
  return { send, server: (l = performance.now()) => l + offset, local: (s) => s - offset };
}
