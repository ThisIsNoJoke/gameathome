// GEMEINSAM (Branch "basis"): Der Server setzt dieses Skript als erstes in jede Seite ein, Gegenstück zu src/pulse.ts.
// Es überwacht alle WebSockets der Seite, ohne dass die Spiele etwas davon merken. Der Browser meldet eine tote Leitung oft
// erst nach Minuten oder nie (iPhone nach dem Sperren, WLAN gewechselt), das Bild steht dann einfach. Hier bekommt das Spiel
// nach wenigen Sekunden sein normales "close" und verbindet sich neu. Dazu sammelt es Fehler und Hänger für /diag.
(() => {
  const MARK = "\u0001", Native = window.WebSocket;
  /** So lange darf es still sein: im Betrieb, direkt nach dem Aufwachen, beim Verbinden */
  const QUIET = 5000, WAKE = 1800, CONNECT = 6000;
  const now = () => performance.now(), rnd = () => Array.from({ length: 12 }, () => "abcdefghijkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 32)]).join("");
  const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* privater Modus */ } }, del: (k) => { try { sessionStorage.removeItem(k); } catch { /* privater Modus */ } } };
  const dev = store.get("live-dev") || rnd(), page = rnd(), lines = new Set();
  store.set("live-dev", dev);
  const app = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  let heard = now(), beat = now(), fps = 0;

  // ---------- Meldungen an den Server, überstehen Neuladen und Funkloch ----------
  let log = [];
  try { log = JSON.parse(store.get("live-log") ?? "[]"); } catch { /* beschädigt: neu anfangen */ }
  /** Nur über eine Leitung, die nachweislich noch lebt, sonst verschwindet die Meldung in der toten */
  const ready = () => [...lines].find((w) => w._pulse && w.readyState === 1 && w._limit === QUIET && now() - w._seen < 2500);
  function note(text, bad = false) { log.push({ text: String(text).slice(0, 300), bad }); log = log.slice(-20); store.set("live-log", JSON.stringify(log)); flush(); }
  function flush() { const w = log.length && ready(); if (!w) return; w._say({ t: "log", log }); log = []; store.del("live-log"); }

  // ---------- Leitungen ----------
  class Live extends Native {
    constructor(url, protocols) {
      if (protocols === undefined) super(url); else super(url, protocols);
      const u = new URL(url, location.href);
      if (u.host !== location.host) return;
      this._game = !/^\/ws\/party$/.test(u.pathname); this._seen = now(); this._limit = CONNECT; this._pulse = this._dead = this._over = false;
      lines.add(this);
      // Diese Horcher stehen vor allem, was das Spiel anmeldet, und dürfen deshalb verschlucken, was es nichts angeht
      this.addEventListener("open", (e) => { if (this._dead) return e.stopImmediatePropagation(); this._heard(); this._say({ t: "hi", dev, page, app, ua: navigator.userAgent, hid: document.hidden }); });
      this.addEventListener("message", (e) => {
        if (this._dead) return e.stopImmediatePropagation();
        this._heard();
        if (typeof e.data !== "string" || !e.data.startsWith(MARK)) return;
        e.stopImmediatePropagation();
        // Erst wer einmal gefragt wurde, kennt diesen Takt und darf Stille als Ausfall werten
        this._pulse = true;
        let m; try { m = JSON.parse(e.data.slice(1)); } catch { return; }
        if (m.t === "ping") this._say({ t: "pong", at: m.at, hid: document.hidden, fps });
        flush();
      });
      this.addEventListener("error", (e) => { if (this._dead) e.stopImmediatePropagation(); });
      this.addEventListener("close", (e) => { lines.delete(this); if (this._over) return e.stopImmediatePropagation(); this._over = true; });
    }
    get readyState() { return this._dead ? 3 : super.readyState; }
    send(data) { if (this.readyState === 1) super.send(data); }
    _say(m) { try { this.send(MARK + JSON.stringify(m)); } catch { /* Leitung schon kaputt */ } }
    _heard() { heard = this._seen = now(); this._limit = QUIET; }
    /** Der Browser hält die Leitung noch für offen. Für das Spiel ist sie ab jetzt zu */
    _kill() {
      if (this._dead) return;
      this._dead = true;
      lines.delete(this);
      try { super.close(); } catch { /* egal */ }
      this.dispatchEvent(new CloseEvent("close", { code: 4008, reason: "stumm" }));
    }
  }
  window.WebSocket = Live;

  /** Nach Sperre, App-Wechsel oder WLAN-Wechsel: nicht abwarten, sondern gleich nachfragen */
  function wake() {
    beat = heard = now();
    for (const w of lines) { w._seen = now(); if (w.readyState === 1 && w._pulse) { w._limit = WAKE; w._say({ t: "probe", hid: document.hidden }); } }
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return wake();
    store.del("live-on");
    for (const w of lines) if (w.readyState === 1) w._say({ t: "hid", hid: true });
  });
  addEventListener("pagehide", () => store.del("live-on"));
  addEventListener("pageshow", (e) => { if (e.persisted) wake(); });
  addEventListener("online", wake);

  // ---------- Steht das Bild? ----------
  let asked = 0;
  /** Zehn Bilder am Stück reichen zum Messen, dauernd mitzählen kostet nur Akku */
  function frames() {
    if (asked || document.hidden) return;
    asked = now();
    let n = 0, from = 0;
    requestAnimationFrame(function step(t) { asked = 0; if (!n++) from = t; if (n <= 10) { asked = now(); requestAnimationFrame(step); } else if (t > from) fps = Math.round(10000 / (t - from)); });
  }
  /** Ohne Adresszeile (Web-App) kann niemand selbst neu laden. Nie, wenn der Server fehlt: Dann stünde dort nur noch eine Fehlerseite */
  async function reload() {
    const ok = await Promise.race([fetch("/health", { cache: "no-store" }).then((r) => r.ok, () => false), new Promise((r) => setTimeout(r, 3000, false))]);
    if (ok) location.reload();
    return ok;
  }
  /** Von selbst höchstens zweimal in zehn Minuten, sonst lädt eine kaputte Seite endlos neu */
  function heal(why) {
    const at = Date.now(), past = (store.get("live-heal") ?? "").split(",").map(Number).filter((t) => t && at - t < 600_000);
    if (past.length > 1 || (past.length && at - past.at(-1) < 20_000)) return;
    store.set("live-heal", [...past, at].join(","));
    note(`${why}, Seite neu geladen`, true);
    void reload();
  }

  setInterval(() => {
    const t = now(), gap = t - beat;
    beat = t;
    if (document.hidden) { asked = 0; return; }
    // Die Seite selbst hing (große Modelle laden, Handy überlastet): Die Nachrichten warten noch, also erst nachfragen
    if (gap > 3500) { note(`Seite hing ${(gap / 1000).toFixed(1).replace(".", ",")} s`); asked = 0; wake(); return; }
    let dead = "";
    for (const w of [...lines]) {
      const quiet = t - w._seen;
      if (quiet < w._limit || (w.readyState === 1 && !w._pulse)) continue;
      const was = w.readyState;
      w._kill();
      if (was === 1) dead = w._limit === WAKE ? "nach dem Aufwachen" : `${Math.round(quiet / 1000)} s nichts gehört`;
    }
    if (dead && t - told > 5000) { told = t; note(`Leitung war tot, neu verbunden (${dead})`, true); }
    if (asked && t - asked > 4000) { asked = 0; heal("Bild stand still"); }
    if (++turn % 3 === 0) { frames(); store.set("live-on", String(Date.now())); }
  }, 1000);
  let turn = 0, told = -Infinity;

  // ---------- Fehler ----------
  const seen = new Map();
  let storm = [];
  function fail(err, where = "") {
    const text = `${err?.name && err?.message ? `${err.name}: ${err.message}` : String(err)}${where}`;
    if (/ResizeObserver|AbortError|NotAllowedError/.test(text)) return;
    const n = (seen.get(text) ?? 0) + 1;
    seen.set(text, n);
    if (n === 1 || n === 100) note(n > 1 ? `${text} (${n}-mal)` : text, true);
    // Bricht jedes Bild ab, steht das Spiel. Der Platz ist am Server sicher, also neu laden. Ohne Spielverbindung (Winterreich allein) ginge der Stand verloren
    const t = now();
    storm = [...storm.filter((x) => t - x < 5000), t].slice(-100);
    if (storm.length >= 80 && [...lines].some((w) => w._game && w._pulse)) { storm = []; heal("Spiel brach ständig ab"); }
  }
  addEventListener("error", (e) => {
    const el = e.target;
    if (el && el !== window && el.tagName) { const src = el.src || el.href; if (src && !src.startsWith("data:")) note(`Datei fehlt: ${new URL(src, location.href).pathname}`, true); return; }
    const stack = /([\w.-]+\.js[^:)\s]*:\d+:\d+)/.exec(e.error?.stack ?? "")?.[1];
    fail(e.error ?? e.message, ` (${stack ?? `${String(e.filename).split("/").pop()}:${e.lineno}`}, ${location.pathname})`);
  }, true);
  addEventListener("unhandledrejection", (e) => fail(e.reason, ` (${location.pathname})`));

  // Beim letzten Mal nicht ordentlich verlassen: Das Handy hat die Seite abgeschossen, meist aus Speichermangel
  const last = Number(store.get("live-on"));
  if (last) note(`Seite wurde vom Handy beendet, letztes Zeichen vor ${Math.round((Date.now() - last) / 1000)} s`, true);
  store.del("live-on");

  window.live = { note, fail, reload, /** ms, seit denen nichts mehr vom Server kam */ silence: () => now() - heard };
})();
