// src/games/zappelbude/https.ts — Bewegungssensoren gibt es im Browser nur über HTTPS.
// Auf Wunsch eines Handys öffnet dieses Modul einen zweiten Port mit selbst erzeugtem Zertifikat,
// der alles unverändert an den normalen Server weiterreicht. Ohne openssl bleibt es beim Wischen.
import { chmodSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { connect } from "node:net";
import { homedir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:tls";
import { PORT } from "../../net";

export const HTTPS_PORT = Number(process.env.HTTPS_PORT ?? PORT + 443);
const DIR = join(process.env.GAMEATHOME_DIR ?? join(homedir(), ".gameathome"), "tls");
const YEAR = 365 * 24 * 3600_000;

async function certificate(): Promise<{ key: Buffer; cert: Buffer }> {
  const key = join(DIR, "key.pem"), cert = join(DIR, "cert.pem");
  // Aufheben, damit die Handys die Warnung nicht an jedem Spieleabend neu bestätigen müssen
  if (!existsSync(key) || !existsSync(cert) || Date.now() - statSync(cert).mtimeMs > YEAR) {
    mkdirSync(DIR, { recursive: true, mode: 0o700 });
    const p = Bun.spawn(["openssl", "req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1", "-nodes", "-days", "397",
      "-subj", "/CN=gameathome", "-addext", "subjectAltName=DNS:gameathome.local", "-addext", "extendedKeyUsage=serverAuth", "-keyout", key, "-out", cert], { stdout: "ignore", stderr: "ignore" });
    if ((await p.exited) !== 0) throw new Error("openssl konnte kein Zertifikat erzeugen");
    chmodSync(key, 0o600);
  }
  return { key: readFileSync(key), cert: readFileSync(cert) };
}

let running: Promise<number | null> | null = null;
/** Port des HTTPS-Zugangs, null wenn es auf diesem Gerät nicht geht */
export function startHttps(): Promise<number | null> {
  running ??= (async () => {
    try {
      const server = createServer(await certificate(), (outside) => {
        const inside = connect(PORT, "127.0.0.1");
        const end = () => { outside.destroy(); inside.destroy(); };
        outside.on("error", end); inside.on("error", end); outside.on("close", end); inside.on("close", end);
        outside.pipe(inside); inside.pipe(outside);
      });
      server.on("tlsClientError", () => { /* Handy hat die Warnung noch nicht bestätigt */ });
      await new Promise<void>((ok, bad) => { server.once("error", bad); server.listen(HTTPS_PORT, "0.0.0.0", () => ok()); });
      return HTTPS_PORT;
    } catch (err) {
      console.error("[zappelbude] HTTPS nicht verfügbar:", err instanceof Error ? err.message : err);
      running = null; // später noch einmal versuchen
      return null;
    }
  })();
  return running;
}
