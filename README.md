# gameathome


+-----------------------------------+
|      Host-Smartphone (Android)    |
|  Bun 1.5 Server (HTTP + WS)       |
|  - Room-Manager & Match-State     |
|  - Authoritative Tick-Loop        |
|  - Statische Auslieferung (/tv,   |
|    /pad)                          |
+-----------------+-----------------+
                  |  LAN / Hotspot (WS + JSON/Binary)
        +---------+---------+
        |                   |
+-------v-------+   +-------v-------+
| Browser-TV /  |   | Smartphone-   |
| Desktop-Screen|   | Controller(s) |
| - Arena/Canvas|   | - D-Pad/Stick |
| - QR / Code   |   | - Buttons/    |
| - Scoreboard  |   |   Haptik      |
+---------------+   +---------------+

phone-party-server/
├── README.md
├── package.json
├── bunfig.toml
├── src/
│   ├── server.ts            # Bun.serve(), WS-Upgrade, Room-Registry, Tick-Loop
│   ├── game/
│   │   ├── engine.ts        # Authoritative Logik, Kollisionen, Runden
│   │   └── rooms.ts         # Lobby, Reconnect-Grace, Host-Bindung
│   └── protocol/
│       └── messages.ts      # Shared Types / Encoding
└── public/
    ├── tv/                  # Browser-Bildschirm (HTML/TS/Canvas)
    └── pad/                 # Smartphone-Controller (HTML/TS/Touch-UI)

    

Features
Kern-Features (MVP)
• Zero-Install-Controller: Spieler öffnen /pad?room=ABCD im mobilen Browser ohne App-Download.
• Room-Codes & QR-Join: Der TV-Screen generiert einen kurzen Code/Link ins lokale Netz (http://<phone-ip>:<port>/pad?room=...).
• Server-autoritärer Tick-Loop: Feste Update-Frequenz (z. B. 20–30 Hz) mit Input-Queue, damit Cheating/Desync minimiert wird.
• Rollen-Trennung: Eindeutige Zuordnung von screen-Sockets (Anzeige) und controller-Sockets (Eingabe) pro Room.
• Reconnect & Session-Resume: Kurzzeitiges Halten des Spieler-Slots bei WLAN-Wechsel oder Display-Lock.
• Kompaktes Binärprotokoll: Uint8Array/DataView für Bewegungsvektoren und Button-Masks statt JSON bei vielen Spielern.
• Latenz- & Jitter-Anzeige: Ping-Messung im Controller und Frame-Time-Warnung auf dem Host.
• Lokale Persistenz: Highscores/Stats optional in SQLite (bun:sqlite) oder im Speicher für schnelle Sessions.
• Hotspot-Fallback: Betrieb komplett offline im mobilen Hotspot ohne Router.


