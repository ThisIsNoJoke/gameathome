// src/party/server.ts — GEMEINSAM (Branch "basis"). Bindet den Spieleabend an HTTP und WebSockets an.
import type { GameModule } from "../games/types";
import { addresses, advertisedHost, chooseAddress, PORT } from "../net";
import { Sessions } from "./sessions";

const sessions = new Sessions();

/** Läuft intern wie ein Spiel (/ws/party), steht aber nicht in der Spieleliste */
export const party: GameModule = {
  id: "party", title: "Spieleabend", tagline: "", ready: false, tickMs: 200,
  open: (c) => sessions.join(c),
  message: (c, data) => sessions.receive(c, data),
  close: (c) => sessions.leave(c),
  tick: () => sessions.tick(),
  rooms: () => [],
};

/** HTML-Seite ausliefern; party.js bringt laufende Spiele wieder zurück zur Auswahl */
export async function page(path: string): Promise<Response> {
  const html = await Bun.file(path).text();
  return new Response(html.replace("<head>", '<head><script src="/party.js"></script>'), {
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
  if (path === "/api/sessions") {
    if (req.method !== "POST") return Response.json(sessions.overview());
    const code = sessions.create();
    return code ? Response.json({ code }) : Response.json({ error: "Zu viele Sessions offen" }, { status: 429 });
  }
  return null;
}
