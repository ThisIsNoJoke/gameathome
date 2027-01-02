// src/games/types.ts — GEMEINSAM (Branch "basis"). Vertrag zwischen Server und Spielen.
//
// Jedes Spiel lebt in src/games/<id>/ und exportiert aus server.ts genau ein GameModule.
// Der Server kennt nur diese Schnittstelle. Ein Spiel importiert nie aus einem anderen Spiel.

/** Eine Verbindung zu einem Handy oder Bildschirm */
export type Conn = {
  /** Bleibt über Reconnects gleich (kommt aus dem Browser, siehe ?pid=) */
  readonly pid: string;
  /** Kennung der laufenden Runde. Vergibt der Server, für alle Geräte dieselbe. Nicht anzeigen, nicht in Links schreiben */
  readonly room: string;
  readonly name: string;
  /** true = Zuschauer/TV (?watch=1) */
  readonly watch: boolean;
  /** Text oder Binärdaten. Nach dem Schließen passiert einfach nichts mehr. */
  send(data: string | Uint8Array): void;
};

export type OpenRoom = { code: string; players: string[]; running: boolean };

export interface GameModule {
  /** Ordnername und URL-Teil: /g/<id>/ und /ws/<id> */
  readonly id: string;
  readonly title: string;
  /** Ein Satz für die Startseite */
  readonly tagline: string;
  /** false = erscheint auf der Startseite als "in Arbeit" */
  readonly ready: boolean;
  /** Abstand der tick()-Aufrufe in Millisekunden */
  readonly tickMs: number;
  open(conn: Conn): void;
  message(conn: Conn, data: string | Uint8Array): void;
  close(conn: Conn): void;
  tick(): void;
  /** Gerät antwortet nicht oder ist im Hintergrund (on), dann wieder da. Die Verbindung bleibt dabei offen; erst wer länger stumm ist, wird mit close() getrennt (src/pulse.ts) */
  away?(conn: Conn, on: boolean): void;
  /** Offene Räume, zum Nachsehen unter /api/games. Es gibt höchstens einen, dazu kurz den der Runde davor */
  rooms(): OpenRoom[];
}
