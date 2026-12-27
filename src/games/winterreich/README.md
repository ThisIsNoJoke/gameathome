# Winterreich

Aufbau-Strategie für 1 bis 6 Spieler. Jedes Handy ist ein vollwertiger Spieler, der Fernseher kann zuschauen.

## Spielen

1. Auf dem Host-Handy (Termux): `bun run start`, dann `http://localhost:3000` öffnen und „Winterreich“ wählen.
2. „Neue Runde mit anderen“. Die anderen scannen den QR-Code im selben WLAN oder Hotspot.
3. Computergegner und Teams einstellen, starten.

Fernseher: im Browser `http://<handy-ip>:3000/g/winterreich/?room=CODE&watch=1`. Er zeigt die ganze Karte, also auch die Gegner.

## Aufbau

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Spielwerte: Kosten, Stärke, Zeiten. **Balancing passiert hier.** |
| `map.ts` | Zufallskarten, faire Startplätze |
| `path.ts` | Wegfindung |
| `sim.ts` | Spielregeln, 10 Takte pro Sekunde, ohne Browser und Server lauffähig |
| `ai.ts` | Computergegner, nutzt dieselben Befehle wie Menschen |
| `host.ts` | Lobby, Wiederverbinden, schickt jedem nur, was er sehen darf |
| `server.ts` | Anschluss an den gemeinsamen Server |
| `client/` | `main.ts` Steuerung und Oberfläche, `scene.ts` Darstellung, `models.ts` Figuren, `audio.ts` Töne |

Im Solo-Modus läuft `host.ts` direkt im Browser, deshalb gibt es nur eine Spiellogik.
Wer länger als 25 Sekunden weg ist, wird vom Computer vertreten und kann jederzeit zurückkommen.
