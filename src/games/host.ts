// src/games/host.ts — GEMEINSAM (Branch "basis"). Verbindet HTTP und WebSockets mit den Spielen.
import type { Server, ServerWebSocket } from "bun";
import { Pulse } from "../pulse";
import { backHome, handlePartyRequest, page, party, roundOf } from "../party/server";
import { GAMES } from "./registry";
import type { Conn, GameModule } from "./types";

export type GameSocketData = { game: GameModule; pid: string; room: string; name: string; watch: boolean; conn?: Conn };

const MIME: Record<string, string> = {
  html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json",
  svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", webp: "image/webp", woff2: "font/woff2",
  mp3: "audio/mpeg", ogg: "audio/ogg", glb: "model/gltf-binary",
};

async function file(path: string): Promise<Response> {
  const f = Bun.file(path);
  if (!(await f.exists())) return new Response("Nicht gefunden", { status: 404 });
  if (path.endsWith(".html")) return page(path);
  return new Response(f, { headers: { "Content-Type": MIME[path.slice(path.lastIndexOf(".") + 1)] ?? "application/octet-stream", "Cache-Control": "no-cache" } });
}

/** null = Anfrage gehört nicht zu den Spielen, der Rest von server.ts ist zuständig */
export async function handleGameRequest<T>(req: Request, url: URL, srv: Server<T>): Promise<Response | undefined | null> {
  const path = url.pathname;
  const handled = await handlePartyRequest(req, url);
  if (handled) return handled;
  if (path === "/") return file("./public/start/index.html");
  // Mit Code: Links aus der Zeit, als es mehrere Sessions gab
  if (/^\/join(\/[A-Za-z0-9]{4})?\/?$/.test(path)) return file("./public/start/join.html");
  if (path === "/party.js" || path === "/live.js") return file(`./public/start${path}`);
  if (path === "/diag") return new Response(Bun.file("./public/start/diag.html"), { headers: { "Cache-Control": "no-cache" } });
  if (path === "/api/diag") return Response.json(pulse.status(), { headers: { "Cache-Control": "no-store" } });
  const asset = /^\/start\/([a-z0-9-]+(?:\/[a-z0-9-]+)?\.[a-z0-9]+)$/.exec(path);
  if (asset) return file(`./public/start/${asset[1]}`);
  if (path === "/api/games") {
    return Response.json(GAMES.map((g) => ({ id: g.id, title: g.title, tagline: g.tagline, ready: g.ready, rooms: g.rooms() })));
  }

  const ws = /^\/ws\/([a-z0-9-]+)$/.exec(path);
  if (ws) {
    const game = ws[1] === party.id ? party : GAMES.find((g) => g.id === ws[1]);
    if (!game) return new Response("Unbekanntes Spiel", { status: 404 });
    const q = url.searchParams;
    // Den Raum bestimmt der Server: Alle spielen in derselben Runde, egal welchen Link sie benutzt haben
    const room = game === party ? "HAUS" : roundOf(game.id), pid = q.get("pid") ?? "";
    if (room === null) return new Response("Dieses Spiel läuft gerade nicht", { status: 409 });
    if (!/^[a-zA-Z0-9_-]{4,24}$/.test(pid)) return new Response("pid fehlt", { status: 400 });
    const data: GameSocketData = { game, room, pid, name: (q.get("name") ?? "").trim().slice(0, 14), watch: q.get("watch") === "1" };
    return srv.upgrade(req, { data: data as T } as never) ? undefined : new Response("WebSocket fehlgeschlagen", { status: 400 });
  }

  const g = /^\/g\/([a-z0-9-]+)(\/.*)?$/.exec(path);
  if (g) {
    if (!GAMES.some((x) => x.id === g[1])) return new Response("Unbekanntes Spiel", { status: 404 });
    if (!g[2]) return Response.redirect(`${path}/${url.search}`, 302);
    const rel = g[2].slice(1) || "index.html";
    if (rel.includes("..") || !/^[a-zA-Z0-9._/-]+$/.test(rel)) return new Response("Nicht gefunden", { status: 404 });
    return (rel.endsWith(".html") && backHome(req, url, g[1])) || file(`./public/games/${g[1]}/${rel}`);
  }
  return null;
}

const live = new Set<ServerWebSocket<unknown>>();
/** Verbindungen aus einer beendeten Runde trennen, sonst spielt dort jemand allein weiter */
function sweep(): void { for (const ws of live) { const d = ws.data as GameSocketData; if (d.game !== party && roundOf(d.game.id) !== d.room) ws.close(4001, "Runde beendet"); } }

const isGame = (d: unknown): d is GameSocketData => !!d && typeof d === "object" && "game" in d;

/** Wer ist wirklich noch da? Gilt für alle Verbindungen, auch die von Orb Rush (src/server.ts) */
export const pulse = new Pulse<ServerWebSocket<unknown>>(
  (ws, on) => { const d = ws.data; if (isGame(d)) guard(d.game, () => d.game.away?.(d.conn!, on)); },
  Date.now,
  (e) => console.log(`${new Date(e.at).toLocaleTimeString("de-DE")} ${e.bad ? "!" : " "} ${e.who}: ${e.text}`),
);

/** Fehler in einem Spiel dürfen weder den Server noch das andere Spiel mitreißen */
function guard(game: GameModule, fn: () => void): void {
  try { fn(); } catch (err) { oops(game.id, err); }
}
/** Derselbe Fehler käme sonst in jedem Takt und spülte alles andere aus dem Protokoll */
const known = new Map<string, number>();
export function oops(where: string, err: unknown): void {
  const text = `Fehler in ${where}: ${err instanceof Error ? `${err.message} ${/\(?([^\s(]+:\d+:\d+)\)?/.exec(err.stack ?? "")?.[1]?.split("/").pop() ?? ""}` : String(err)}`, n = (known.get(text) ?? 0) + 1;
  if (known.size > 200) known.clear();
  known.set(text, n);
  if (n > 1 && n % 1000) return;
  console.error(`[${where}]`, err);
  pulse.note("Server", n > 1 ? `${text} (${n}-mal)` : text, true);
}

export function openGameSocket(ws: ServerWebSocket<unknown>): boolean {
  const d = ws.data;
  if (!isGame(d)) return false;
  d.conn = {
    pid: d.pid, room: d.room, name: d.name, watch: d.watch,
    send: (data) => { if (ws.readyState === 1) ws.send(data); },
  };
  live.add(ws);
  pulse.open(ws, { game: d.game.id, pid: d.pid, name: d.name, watch: d.watch });
  guard(d.game, () => d.game.open(d.conn!));
  return true;
}

export function messageGameSocket(ws: ServerWebSocket<unknown>, raw: string | Uint8Array): boolean {
  const d = ws.data;
  if (!isGame(d)) return false;
  guard(d.game, () => d.game.message(d.conn!, raw));
  return true;
}

export function closeGameSocket(ws: ServerWebSocket<unknown>): boolean {
  const d = ws.data;
  if (!isGame(d)) return false;
  live.delete(ws);
  guard(d.game, () => d.game.close(d.conn!));
  return true;
}

export function startGames(): void {
  setInterval(() => { sweep(); pulse.tick(); }, 1000);
  for (const g of [...GAMES, party]) steady(g.tickMs, () => guard(g, () => g.tick()));
}

/** Wie setInterval, aber ohne nachzugehen: Kommt der Server kurz nicht dran (Android bremst Apps im Hintergrund), holt er bis zu vier Takte nach */
function steady(ms: number, tick: () => void): void {
  let due = performance.now() + ms;
  const run = () => {
    for (let n = 0; n < 4 && performance.now() >= due - 0.5; n++) { tick(); due += ms; }
    if (performance.now() > due) due = performance.now() + ms;
    setTimeout(run, Math.max(1, due - performance.now()));
  };
  setTimeout(run, ms);
}
