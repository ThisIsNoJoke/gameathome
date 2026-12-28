// client/video.ts — YouTube auf der Bühne. Das ist die einzige Musikquelle, die Internet braucht; geladen wird erst, wenn jemand einen Link einfügt.
// Regeln von YouTube: Der Player bleibt beim Abspielen sichtbar, mindestens 200 × 200 Pixel groß und wird von nichts verdeckt.

type Player = { cueVideoById(id: string): void; playVideo(): void; pauseVideo(): void; seekTo(s: number, ahead: boolean): void; getCurrentTime(): number; getDuration(): number; getPlayerState(): number; getVideoData?(): { title?: string; video_id?: string } };
type Api = { Player: new (el: HTMLElement, o: object) => Player };
const page = globalThis as unknown as { YT?: Api; onYouTubeIframeAPIReady?: () => void };
const PLAYING = 1, ENDED = 0, CUED = 5;

let api: Promise<Api> | null = null;
function loadApi(): Promise<Api> {
  api ??= new Promise<Api>((ok, bad) => {
    if (page.YT?.Player) return ok(page.YT);
    const s = document.createElement("script"), late = setTimeout(() => bad(new Error("Zeit abgelaufen")), 12_000);
    page.onYouTubeIframeAPIReady = () => { clearTimeout(late); ok(page.YT!); };
    s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { clearTimeout(late); bad(new Error("kein Netz")); };
    document.head.append(s);
  }).catch((e) => { api = null; throw e; });
  return api;
}
const FAIL: Record<number, string> = {
  2: "Diesen Link kennt YouTube nicht.", 5: "Der Browser kann dieses Video nicht abspielen.", 100: "Dieses Video gibt es nicht mehr oder es ist privat.",
  101: "Dieses Video gibt es nicht oder es darf nur auf YouTube selbst laufen. Nehmt eine andere Fassung.", 150: "Dieses Video gibt es nicht oder es darf nur auf YouTube selbst laufen. Nehmt eine andere Fassung.", 153: "YouTube lehnt diesen Bildschirm ab. Probiert einen anderen Browser.",
};

/** Genauer als die Abfrage selbst: YouTube meldet die Stelle nur ein paar Mal je Sekunde und immer etwas verspätet, nie zu früh. */
export class VideoClock {
  private seen: { now: number; zero: number }[] = [];
  private last = -1;
  private moved = -Infinity;
  /** now in ms, pos in Sekunden. Ergebnis: Zeitpunkt (ms), zu dem das Video bei 0 stand, null solange es steht */
  sample(now: number, pos: number, playing: boolean): number | null {
    if (!playing) { this.reset(); return null; }
    if (pos !== this.last) {
      const zero = now - pos * 1000, best = this.zero();
      if (best !== null && Math.abs(zero - best) > 700) this.seen = []; // gesprungen
      if (this.last >= 0) { this.seen.push({ now, zero }); this.moved = now; }
      this.last = pos;
      this.seen = this.seen.filter((s) => now - s.now < 4000);
    }
    // Werbung und Nachladen: angeblich läuft es, aber die Stelle rührt sich nicht
    return now - this.moved < 900 ? this.zero() : null;
  }
  reset(): void { this.seen = []; this.last = -1; this.moved = -Infinity; }
  private zero(): number | null { return this.seen.length ? Math.min(...this.seen.map((s) => s.zero)) : null; }
}

export type VideoEvents = { info(id: string, title: string): void; error(id: string, text: string): void; clock(c: { zero: number; duration: number } | null, ended: boolean): void };

export class Video {
  private player: Player | null = null;
  private wanted = ""; private known = "";
  private active = false; private since = 0; private sent = 0; private was = "";
  private readonly time = new VideoClock();
  constructor(private readonly box: HTMLElement, private readonly on: VideoEvents) { setInterval(() => this.poll(), 40); }

  async load(id: string): Promise<void> {
    if (this.wanted === id) return;
    this.wanted = id; this.known = "";
    if (this.player) return this.player.cueVideoById(id);
    let yt: Api;
    try { yt = await loadApi(); } catch { const w = this.wanted; this.wanted = ""; return this.on.error(w, "YouTube ist nicht erreichbar. Dieser Bildschirm braucht dafür Internet."); }
    if (this.player || !this.wanted) return;
    const el = document.createElement("div");
    this.box.replaceChildren(el);
    const p = new yt.Player(el, {
      width: "100%", height: "100%", host: "https://www.youtube-nocookie.com", playerVars: { playsinline: 1, rel: 0, origin: location.origin },
      events: {
        onReady: () => { this.player = p; p.cueVideoById(this.wanted); },
        onStateChange: (e: { data: number }) => { if (e.data === CUED || e.data === PLAYING) this.tell(); },
        onError: (e: { data: number }) => { const id = this.wanted; this.known = this.wanted = ""; this.on.error(id, FAIL[e.data] ?? "Dieses Video lässt sich nicht abspielen."); },
      },
    });
  }
  private tell(): void {
    if (!this.wanted || this.known === this.wanted) return;
    this.known = this.wanted;
    this.on.info(this.wanted, this.player?.getVideoData?.().title || "YouTube-Video");
  }
  /** true = von vorn abspielen, false = anhalten */
  run(on: boolean): void {
    if (this.active === on || !this.player) return;
    this.active = on; this.time.reset(); this.was = ""; this.since = performance.now();
    if (on) { this.player.seekTo(0, true); this.player.playVideo(); } else this.player.pauseVideo();
  }
  /** Läuft nach dem Start auffällig lange nicht: Browser hat das Abspielen gesperrt oder Werbung kommt */
  get stuck(): boolean { return this.active && this.was !== "an" && performance.now() - this.since > 3500; }

  private poll(): void {
    if (!this.active || !this.player) return;
    const now = performance.now(), state = this.player.getPlayerState(), zero = this.time.sample(now, this.player.getCurrentTime() || 0, state === PLAYING);
    // Direkt nach dem Start steht noch der alte Zustand „zu Ende“ drin
    const ended = state === ENDED && this.was === "an", is = zero !== null ? "an" : ended ? "ende" : "aus";
    if (is === this.was && (is !== "an" || now - this.sent < 500)) return;
    if (is !== "an" && this.was === "an") this.since = now;
    // Erst nach ein paar Messungen ist die Uhr genau genug
    if (is === "an" && this.was !== "an" && !this.steady(now)) return;
    this.was = is; this.sent = now;
    this.on.clock(zero === null ? null : { zero, duration: this.player.getDuration() || 0 }, ended);
  }
  private first = 0;
  private steady(now: number): boolean { if (now - this.first > 2500) this.first = now; return now - this.first > 1200; }
}
