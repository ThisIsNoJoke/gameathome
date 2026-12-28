// src/party/server.ts — GEMEINSAM (Branch "basis"). Bindet den Spieleabend an HTTP und WebSockets an.
import type { GameModule } from "../games/types";
import { addresses, advertisedHost, chooseAddress, PORT } from "../net";
import { Session } from "./session";

const session = new Session();
/** Zum Entwickeln (bun run dev): Spiele ohne Abstimmung direkt öffnen */
const OPEN_GAMES = process.env.OPEN_GAMES === "1";

/** Läuft intern wie ein Spiel (/ws/party), steht aber nicht in der Spieleliste */
export const party: GameModule = {
  id: "party", title: "Spieleabend", tagline: "", ready: false, tickMs: 200,
  open: (c) => session.join(c),
  message: (c, data) => session.receive(c, data),
  close: (c) => session.leave(c),
  tick: () => session.tick(),
  rooms: () => [],
};

/** Der eine Raum, in dem dieses Spiel gerade läuft, null = läuft nicht. Was Geräte als Raum mitschicken, zählt nie. */
export const roundOf = (gameId: string): string | null => session.round(gameId) ?? (OPEN_GAMES ? "TEST" : null);

/** Spielseiten gibt es nur, solange genau dieses Spiel läuft. Alte Links, Lesezeichen und Tabs führen zur Auswahl. */
export function backHome(req: Request, url: URL, gameId: string): Response | null {
  const q = url.searchParams, room = q.get("room"), pid = q.get("partyPid") ?? "";
  if (roundOf(gameId) !== null) return null;
  const player = q.get("watch") !== "1" && (room !== null || pid !== "" || /Mobi/.test(req.headers.get("user-agent") ?? ""));
  const home = !player ? "/" : /^[a-zA-Z0-9_-]{8,24}$/.test(pid) ? `/join?p=${pid}` : "/join";
  return new Response(null, { status: 302, headers: { Location: home, "Cache-Control": "no-store" } });
}

/** HTML-Seite ausliefern; party.js bringt laufende Spiele wieder zurück zur Auswahl */
export async function page(path: string): Promise<Response> {
  const html = await Bun.file(path).text();
  return new Response(html.replace("<head>", `<head><script src="/party.js"${OPEN_GAMES ? " data-open" : ""}></script>`), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

export async function handlePartyRequest(req: Request, url: URL): Promise<Response | null> {
  const path = url.pathname;
  // Unter 0.0.0.0 geöffnet: Diese Adresse taugt nicht für QR-Codes
  if (url.hostname === "0.0.0.0" && req.headers.get("upgrade") === null) {
    url.hostname = "localhost";
    return Response.redirect(url.toString(), 302);
  }
  if (path === "/api/info") {
    const list = addresses();
    return Response.json({ port: PORT, lanIp: list[0]?.ip ?? null, ipAddresses: list.map((a) => a.ip), addresses: list, advertisedHost: advertisedHost(req) });
  }
  if (path === "/api/host" && req.method === "POST") {
    const body = (await req.json().catch(() => null)) as { ip?: unknown } | null;
    return Response.json({ ok: chooseAddress(body?.ip), advertisedHost: advertisedHost(req) });
  }
  return null;
}
