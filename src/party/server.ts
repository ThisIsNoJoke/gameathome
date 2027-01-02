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
  away: (c, on) => session.away(c, on),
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

/** HTML-Seite ausliefern; live.js hält die Verbindungen am Leben, party.js bringt laufende Spiele wieder zurück zur Auswahl */
export async function page(path: string): Promise<Response> {
  const html = await Bun.file(path).text();
  // Ohne die erste Zeile öffnen ältere iPhones ein Symbol vom Home-Bildschirm wieder mit Browserleisten
  const home = `<meta name="apple-mobile-web-app-capable" content="yes" />${html.includes("apple-touch-icon") ? "" : `<link rel="apple-touch-icon" href="/start/icon.png" />`}`;
  return new Response(html.replace("<head>", `<head>${home}<script src="/live.js"></script><script src="/party.js"${OPEN_GAMES ? " data-open" : ""}></script>`), {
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
  // Das iPhone legt beim Speichern auf dem Home-Bildschirm diese Startadresse ab: immer der persönliche Link, nie das gerade laufende Spiel
  if (path === "/app.webmanifest") {
    const pid = url.searchParams.get("p") ?? "";
    return new Response(JSON.stringify({
      name: "Spieleabend", short_name: "Spieleabend", lang: "de", display: "standalone", scope: "/",
      start_url: /^[a-zA-Z0-9_-]{8,24}$/.test(pid) ? `/join?p=${pid}` : "/join",
      background_color: "#14463d", theme_color: "#14463d", icons: [{ src: "/start/icon.png", sizes: "180x180", type: "image/png" }],
    }), { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "no-store" } });
  }
  if (path === "/api/host" && req.method === "POST") {
    const body = (await req.json().catch(() => null)) as { ip?: unknown } | null;
    return Response.json({ ok: chooseAddress(body?.ip), advertisedHost: advertisedHost(req) });
  }
  return null;
}
