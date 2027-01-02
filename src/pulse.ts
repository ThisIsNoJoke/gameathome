// src/pulse.ts — GEMEINSAM (Branch "basis"). Lebenszeichen aller Geräte: Wer ist wirklich noch da, und was ist zuletzt schiefgegangen?
// Der Server fragt jede Verbindung alle zwei Sekunden, public/start/live.js antwortet. Die Spiele sehen diese Nachrichten nie.
// Nötig, weil eine WebSocket minutenlang als offen gilt, obwohl das Handy gesperrt ist, das WLAN gewechselt hat oder der Browser hängt.
// Ohne Uhr und ohne Netz gebaut, damit es testbar bleibt.

/** So beginnt jede Nachricht zwischen Server und live.js. Spiele benutzen das Zeichen nicht */
export const MARK = "\u0001";
export const ASK_MS = 2_000;
/** So lange still: gilt als weg, das Spiel darf vertreten. Die Leitung bleibt noch offen, oft war es nur ein Aussetzer */
export const AWAY_MS = 5_000;
/** So lange still: Leitung trennen. Lebt das Gerät noch, verbindet es sich neu */
export const CUT_MS = 15_000;
/** Seitenwechsel und Neuladen trennen kurz, das ist kein Ausfall */
const GONE_MS = 3_000;
/** So lange bleibt ein verschwundenes Gerät in der Liste */
const FORGET_MS = 60 * 60_000;
const KEEP = 400, TEXT = 300;

export type Line = { send(data: string): unknown; terminate(): void };
export type Who = { game: string; pid: string; name: string; watch: boolean };
type Link = Who & {
  /** Antwortet auf Lebenszeichen. Seiten ohne live.js werden nie getrennt */
  able: boolean; /** Kennung dieser geladenen Seite */ page: string; device: Device | null; seen: number; away: boolean; hidden: boolean; rtt: number;
};
type Device = {
  n: number; id: string; pid: string; name: string; watch: boolean; model: string; app: boolean; game: string; fps: number;
  /** Seit wann ohne Verbindung, 0 = verbunden */ offAt: number; gone: boolean; /** Seit wann ohne Antwort, 0 = antwortet */ quietAt: number; /** Seit wann im Hintergrund, und steht es schon im Protokoll? */ hiddenAt: number; hidden: boolean; drops: number; errors: number; /** Wie oft sich ein Gerät noch melden darf, füllt sich langsam auf */ quota: number;
};
export type Entry = { at: number; who: string; text: string; bad: boolean };
export type DeviceReport = { n: number; name: string; screen: boolean; model: string; app: boolean; game: string; state: "da" | "hintergrund" | "still" | "weg"; /** Sekunden seit dem letzten Zeichen */ quiet: number; rtt: number; fps: number; drops: number; errors: number };

export class Pulse<L extends Line = Line> {
  private readonly links = new Map<L, Link>();
  private devices: Device[] = [];
  private lines: Entry[] = [];
  private count = 0;
  private asked = 0;
  private ticked = 0;
  private readonly born: number;

  /** away: Gerät antwortet gerade nicht oder ist im Hintergrund. print: Meldung für die Konsole */
  constructor(private readonly away: (line: L, on: boolean) => void, private readonly now: () => number = Date.now, private readonly print: (e: Entry) => void = () => {}) { this.born = now(); }

  open(line: L, who: Who): void {
    this.links.set(line, { ...who, able: false, page: "", device: null, seen: this.now(), away: false, hidden: false, rtt: 0 });
  }

  /** true = war ein Lebenszeichen und geht das Spiel nichts an */
  message(line: L, raw: string | Uint8Array): boolean {
    const l = this.links.get(line);
    if (l) { l.seen = this.now(); if (l.away && !l.hidden) this.turn(line, l, false); if (l.device?.quietAt) this.back(l.device); }
    if (typeof raw !== "string" || !raw.startsWith(MARK)) return false;
    if (!l || raw.length > 20_000) return true;
    let m: Record<string, unknown> | null = null;
    try { m = JSON.parse(raw.slice(1)) as Record<string, unknown> | null; } catch { return true; }
    if (!m || typeof m !== "object") return true;
    if (m.t === "hi") this.hello(line, l, m);
    const d = l.device;
    if (!d) return true;
    if (m.t === "probe") this.say(line, { t: "ping", at: this.now() });
    if (m.t === "pong") {
      const rtt = this.now() - num(m.at, 0, Infinity);
      if (rtt >= 0 && rtt < 60_000) l.rtt = l.rtt ? l.rtt * 0.7 + rtt * 0.3 : rtt;
      if (num(m.fps, 0, 500)) d.fps = num(m.fps, 0, 500);
    }
    if (typeof m.hid === "boolean" && m.hid !== l.hidden) this.hide(line, l, d, m.hid);
    if (Array.isArray(m.log)) for (const e of m.log.slice(0, 20)) this.report(d, e);
    return true;
  }

  close(line: L): void {
    const l = this.links.get(line), d = l?.device;
    this.links.delete(line);
    if (d && !this.of(d).length) d.offAt = this.now();
  }

  tick(): void {
    const now = this.now(), slept = this.ticked ? now - this.ticked : 0;
    this.ticked = now;
    if (slept > 3_000) {
      // Nicht die Handys waren still, sondern der Server stand: niemandem anlasten
      this.note("Server", `Stand ${secs(slept)} still. Bremst das Gerät Apps im Hintergrund?`, true);
      for (const l of this.links.values()) l.seen += slept;
    }
    const ask = now - this.asked >= ASK_MS - 50;
    if (ask) this.asked = now;
    for (const [line, l] of [...this.links]) {
      if (!l.able) continue;
      const quiet = now - l.seen, d = l.device!;
      if (quiet > CUT_MS) {
        this.note(tag(d), `Seit ${secs(quiet)} stumm, Leitung getrennt (${l.game})`, !l.hidden);
        line.terminate();
        continue;
      }
      if (quiet > AWAY_MS && !l.away) { if (!d.quietAt) { d.quietAt = l.seen; d.drops++; this.note(tag(d), "Antwortet nicht mehr", true); } this.turn(line, l, true); }
      if (ask) this.say(line, { t: "ping", at: now });
    }
    for (const d of this.devices) {
      d.quota = Math.min(30, d.quota + 0.2);
      if (d.offAt && !d.gone && now - d.offAt > GONE_MS) { d.gone = true; this.note(tag(d), "Weg"); }
      // Auch ein Seitenwechsel blendet die alte Seite kurz aus, das zählt nicht
      if (d.hiddenAt && !d.hidden && !d.offAt && now - d.hiddenAt > GONE_MS) { d.hidden = true; this.note(tag(d), "Handy gesperrt oder andere App offen"); }
    }
    this.devices = this.devices.filter((d) => !d.offAt || now - d.offAt < FORGET_MS);
  }

  /** who: Name des Geräts oder "Server" */
  note(who: string, text: string, bad = false): void {
    const e = { at: this.now(), who, text: clean(text), bad };
    this.lines.push(e);
    if (this.lines.length > KEEP) this.lines.shift();
    this.print(e);
  }

  /** Für /diag. Ohne pid: Sie ist der persönliche Schlüssel eines Spielers */
  status(): { now: number; up: number; devices: DeviceReport[]; log: Entry[] } {
    const now = this.now();
    return { now, up: now - this.born, log: this.lines, devices: this.devices.map((d) => {
      const links = this.of(d), game = links.find((l) => l.game !== "party") ?? links[0], quiet = game ? now - Math.max(...links.map((l) => l.seen)) : now - d.offAt;
      return {
        n: d.n, name: d.name || (d.watch ? "Bildschirm" : "Unbekannt"), screen: d.watch, model: d.model, app: d.app, game: game?.game ?? d.game, fps: Math.round(d.fps), drops: d.drops, errors: d.errors,
        state: !game ? "weg" : quiet > AWAY_MS ? "still" : links.every((l) => l.hidden) ? "hintergrund" : "da", quiet: Math.round(quiet / 1000), rtt: Math.round(Math.max(0, ...links.map((l) => l.rtt))),
      };
    }) };
  }

  private of(d: Device): Link[] { return [...this.links.values()].filter((l) => l.device === d); }
  private say(line: L, m: object): void { line.send(MARK + JSON.stringify(m)); }
  private back(d: Device): void { this.note(tag(d), `Antwortet wieder nach ${secs(this.now() - d.quietAt)}`); d.quietAt = 0; }
  private turn(line: L, l: Link, on: boolean): void { l.away = on; this.away(line, on); }

  private hello(line: L, l: Link, m: Record<string, unknown>): void {
    const now = this.now(), id = key(m.dev), page = key(m.page);
    if (!id || !page || l.device) return;
    // Dieselbe Seite hat ihre alte Leitung aufgegeben, hier merkt das sonst erst einmal niemand
    for (const [old, o] of [...this.links]) if (o !== l && o.page === page && o.game === l.game) { this.links.delete(old); old.terminate(); }
    // Nach einem Neustart der Web-App ist die Kennung neu, der Spieler aber derselbe
    let d = this.devices.find((q) => q.id === id) ?? this.devices.find((q) => q.offAt && !q.watch && !l.watch && q.pid === l.pid);
    const fresh = !d;
    if (!d) this.devices.push(d = { n: ++this.count, id, pid: l.pid, name: "", watch: l.watch, model: "", app: false, game: "", fps: 0, offAt: 0, gone: false, quietAt: 0, hiddenAt: 0, hidden: false, drops: 0, errors: 0, quota: 30 });
    const away = d.offAt ? now - d.offAt : 0, back = d.gone;
    Object.assign(d, { id, pid: l.pid, watch: l.watch, name: l.name || d.name, model: model(String(m.ua ?? "")), app: m.app === true, offAt: 0, gone: false });
    Object.assign(l, { able: true, page, device: d });
    if (back) d.quietAt = 0; else if (d.quietAt) this.back(d);
    // Jede neue Seite meldet gleich, ob sie zu sehen ist
    if (m.hid !== true) this.shown(d);
    if (fresh) this.note(tag(d), `Neu dabei: ${d.model}${d.app ? ", vom Home-Bildschirm" : ""}`);
    else if (back) this.note(tag(d), `Wieder da nach ${secs(away)}`);
    if (l.game !== "party" && l.game !== d.game) { d.game = l.game; this.note(tag(d), `Spielt ${l.game}`); }
    this.say(line, { t: "ping", at: now });
  }

  private hide(line: L, l: Link, d: Device, on: boolean): void {
    l.hidden = on;
    if (on) d.hiddenAt ||= this.now();
    else this.shown(d);
    if (l.away !== on) this.turn(line, l, on);
  }

  private shown(d: Device): void {
    if (d.hidden) this.note(tag(d), `Nach ${secs(this.now() - d.hiddenAt)} wieder im Vordergrund`);
    d.hidden = false; d.hiddenAt = 0;
  }

  private report(d: Device, e: unknown): void {
    const { text, bad } = (e ?? {}) as { text?: unknown; bad?: unknown };
    if (typeof text !== "string" || d.quota < 1) return;
    d.quota--;
    if (bad === true) d.errors++;
    this.note(tag(d), text, bad === true);
  }
}

const tag = (d: Device) => `${d.name || (d.watch ? "Bildschirm" : "Unbekannt")} (${d.n})`;
const secs = (ms: number) => `${(ms / 1000).toFixed(ms < 10_000 ? 1 : 0).replace(".", ",")} s`;
const num = (v: unknown, lo: number, hi: number) => (typeof v === "number" && v >= lo && v <= hi ? v : 0);
const key = (v: unknown) => (typeof v === "string" && /^[a-z0-9]{6,24}$/.test(v) ? v : "");
const clean = (s: string) => s.replace(/[\u0000-\u001f]+/g, " ").slice(0, TEXT);

/** „iPhone, iOS 18.1“ statt der ganzen Browserkennung */
export function model(ua: string): string {
  const ios = /(iPhone|iPad|iPod).*? OS (\d+)[_.](\d+)/.exec(ua), android = /Android (\d+)(?:[^;)]*; ([^;)]+))?/.exec(ua);
  const browser = /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Firefox|FxiOS/.test(ua) ? "Firefox" : /Edg/.test(ua) ? "Edge" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari|AppleWebKit/.test(ua) ? "Safari" : "";
  const name = ios ? `${ios[1]}, iOS ${ios[2]}.${ios[3]}` : android ? `${android[2] && !/^(K|wv|Mobile)$/.test(android[2].trim()) ? android[2].trim().slice(0, 30) : "Android"}, Android ${android[1]}` : /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "Mac" : /TV|Tizen|Web0S/i.test(ua) ? "Fernseher" : /Linux/.test(ua) ? "Linux" : "Unbekanntes Gerät";
  return browser ? `${name}, ${browser}` : name;
}
