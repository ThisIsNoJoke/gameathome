// GEMEINSAM (Branch "basis"): Der Server setzt dieses Skript in jede Spielseite ein.
// Es hält die Verbindung zur Runde und bringt alle nach einer Abstimmung zurück zur Auswahl,
// ebenso jeden, der so lange weg war, dass sein Platz verfallen ist. Außerdem zeigt es, wer gerade fehlt und ob die eigene Verbindung steht.
(() => {
  if (/^\/(join|$)/.test(location.pathname)) { try { sessionStorage.removeItem("inParty"); } catch { /* egal */ } return; }
  const q = new URLSearchParams(location.search), dev = "open" in document.currentScript.dataset;
  const screen = q.get("watch") === "1" || /^\/tv/.test(location.pathname);
  // Alte Links tragen noch einen Raumcode. Den gibt es nicht mehr, alle spielen in derselben Runde
  if (q.has("room")) { q.delete("room"); history.replaceState(null, "", `${location.pathname}?${q}`); }
  let pid = q.get("partyPid"), here = q.has("party");
  try {
    // Manche Spiele kürzen ihre Adresse, deshalb zusätzlich im Tab merken
    if (here) sessionStorage.setItem("inParty", pid ?? "");
    here ||= sessionStorage.getItem("inParty") !== null;
    pid ||= sessionStorage.getItem("inParty") || localStorage.getItem("partyPid");
    // Winterreich liest den Namen aus dem Speicher
    if (q.has("party") && q.get("name")) localStorage.setItem("wr-name", q.get("name"));
  } catch { /* privater Modus */ }
  if (dev && !here) return;
  // Wer den QR-Code im Spiel scannt, hat noch keinen Platz in der Runde: erst nach dem Namen fragen
  if (!screen && !pid) { location.replace("/join"); return; }

  const home = screen ? "/" : `/join?p=${encodeURIComponent(pid)}`;
  const id = screen ? "tv" + Math.random().toString(36).slice(2, 12).padEnd(8, "0") : pid;
  // Links der Spiele auf "/" meinen am Handy die Auswahl, nicht die Ansicht für den Fernseher
  addEventListener("click", (e) => {
    if (screen || e.target.closest?.("a")?.getAttribute("href") !== "/") return;
    e.preventDefault();
    location.href = home;
  }, true);
  let ws, state = null, askedBy = 0, askEnd = 0;
  /** Wer fehlt seit wann, und wurde es schon gesagt? Kurze Aussetzer bleiben unerwähnt */
  const missing = new Map(), met = new Set(), MISS_MS = 4000;
  const idOf = (m) => m.name + m.color, lost = (m) => !m.on || m.away;

  // Das iPhone kennt Vollbild nur für Videos. Ohne Leisten geht es dort nur vom Home-Bildschirm aus.
  // Gespeichert wird der persönliche Link: Die Seite vom Home-Bildschirm hat einen eigenen Speicher und wüsste sonst nicht, wer man ist.
  const iphone = !screen && /iPhone|iPod/.test(navigator.userAgent), alone = navigator.standalone === true;
  if (iphone && !alone) {
    document.head.append(Object.assign(document.createElement("link"), { rel: "manifest", href: `/app.webmanifest?p=${encodeURIComponent(pid)}` }));
    /** Spiele zeigen damit statt ihres Vollbild-Knopfs die Anleitung */
    window.howFull = () => { $("#box").hidden = true; $("#how").hidden = false; };
  }

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
    :host { all: initial; }
    * { box-sizing: border-box; font-family: system-ui, sans-serif; }
    [hidden] { display: none !important; }
    #tab { position: fixed; left: 0; top: 50%; margin-top: -28px; width: 20px; height: 56px; padding: 0; border: 0; border-radius: 0 10px 10px 0; background: #0a2a24a6; color: #fff6e3; box-shadow: inset -1px 1px 1px #ffffff80, inset -1px -1px 1px #ffffff40; opacity: .7; font-size: 16px; z-index: 99998; cursor: pointer; }
    #tab b { position: absolute; right: -9px; top: -9px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: #f2b134; color: #2a2118; font-size: 13px; line-height: 20px; }
    #tab:has(b:not([hidden])) { opacity: 1; }
    #toast { position: fixed; left: 50%; top: calc(140px + env(safe-area-inset-top)); transform: translateX(-50%); width: max-content; max-width: 90vw; padding: 7px 16px; border-radius: 99px; background: #0a2a24e0; color: #fff6e3; font-size: 15px; font-weight: 700; pointer-events: none; z-index: 99997; }
    @media (orientation: landscape) and (max-height: 460px) { #toast { top: 60px; } }
    #dead { position: fixed; inset: 0; margin: auto; width: min(88vw, 360px); height: max-content; padding: 20px; border-radius: 24px; background: #0d332cf5; color: #fff6e3; box-shadow: 0 14px 44px #0009; z-index: 100000; font-size: 16px; line-height: 1.4; }
    #who { margin: 0 0 12px; font-size: 15px; } #who:empty { display: none; }
    #box, #how { position: fixed; left: 50%; top: 14px; transform: translateX(-50%); width: min(92vw, 400px); background: linear-gradient(145deg, #ffffff2e, #ffffff08 45%, #ffffff14), #0a2a24b3; -webkit-backdrop-filter: blur(12px) saturate(1.6); backdrop-filter: blur(12px) saturate(1.6); color: #fff6e3; border-radius: 28px; padding: 20px; box-shadow: inset 1.5px 1.5px 1px -.5px #ffffffb0, inset -1.5px -1.5px 1px -.5px #ffffff66, 0 14px 44px #0009; z-index: 99999; font-size: 16px; line-height: 1.4; }
    p { margin: 0 0 12px; font-weight: 600; }
    button.b { font-size: 16px; font-weight: 800; border: 0; border-radius: 99px; padding: 12px 18px; flex: 1 0 auto; background: #ffffff2b; box-shadow: inset 1px 1px 1px #ffffff80, inset -1px -1px 1px #ffffff40; color: inherit; cursor: pointer; }
    #how { max-height: calc(100% - 28px); overflow: auto; } #how ol { margin: 0 0 14px; padding-left: 1.3em; } #how li { margin: 0 0 6px; }
    @media (orientation: landscape) and (max-height: 460px) { #how { width: min(92vw, 620px); padding: 14px 20px; font-size: 15px; } #how p { margin-bottom: 6px; } #how ol { margin-bottom: 8px; } }
    #row { display: flex; flex-wrap: wrap; gap: 10px; }
    #yes { background: #d9481f; color: #fff; }
    @media (prefers-reduced-transparency: reduce) { #tab, #box, #how { background: #0d332c; } }
  </style><button id="tab" aria-label="Zurück zur Spielauswahl">‹<b hidden></b></button>
  <div id="toast" role="status" hidden></div>
  <div id="dead" role="alert" hidden><p></p><button class="b" id="again">Seite neu laden</button></div>
  <div id="box" role="dialog" hidden><p></p><div id="who"></div><div id="row"><button class="b" id="yes"></button><button class="b" id="no">Weiterspielen</button><button class="b" id="full" hidden>Vollbild</button><button class="b" id="fresh">Seite neu laden</button></div></div>
  <div id="how" role="dialog" aria-label="Vollbild auf dem iPhone" hidden><p>Vollbild auf dem iPhone</p><ol><li>Im Browser auf „Teilen“ tippen, das Quadrat mit dem Pfeil. Manchmal steckt es hinter den drei Punkten.</li><li>„Zum Home-Bildschirm“ wählen.</li><li>Das neue Symbol öffnen. Du bist gleich wieder als du selbst dabei, ohne Browserleisten.</li></ol><button class="b" id="ok">Verstanden</button></div>`;
  const $ = (x) => root.querySelector(x);

  function draw() {
    if (!state) return;
    const here = state.members.filter((m) => m.on), want = here.filter((m) => m.again), me = state.members[state.you];
    const stay = here.filter((m) => m.stay), names = (l) => `${l.map((m) => m.name).join(", ")} ${l.length > 1 ? "möchten" : "möchte"}`;
    const text = !me && here.length && !want.length ? "Ein neues Spiel wählt ihr an den Handys: dort links auf den kleinen Reiter tippen."
      : want.length ? `${names(want)} ein neues Spiel wählen.${stay.length ? ` ${names(stay)} weiterspielen.` : ""} ${want.length > stay.length ? `Ohne Widerspruch geht es in ${Math.max(0, Math.ceil((askEnd - Date.now()) / 1000))} s zur Auswahl.` : `${want.length} von ${state.need} nötigen Stimmen.`}`
      : state.need > 1 ? `Neues Spiel wählen? Die anderen können 20 Sekunden lang widersprechen.` : "Dieses Spiel verlassen und ein neues wählen?";
    $("#box p").textContent = text;
    const away = state.members.filter((m) => m !== me && lost(m));
    $("#who").textContent = away.length ? `Gerade nicht verbunden: ${away.map((m) => m.name).join(", ")}` : "";
    $("#yes").hidden = me ? me.again : here.length > 0;
    $("#yes").textContent = "Neues Spiel wählen";
  }
  let toastOff = 0;
  function toast(text) { $("#toast").textContent = text; $("#toast").hidden = false; clearTimeout(toastOff); toastOff = setTimeout(() => { $("#toast").hidden = true; }, 4500); }
  /** Wer vorher da war und jetzt fehlt, wird genannt, ebenso die Rückkehr */
  function watchOthers() {
    if (!state) return;
    const now = Date.now(), gone = [], back = [];
    state.members.forEach((m, i) => {
      if (i === state.you) return;
      const k = idOf(m), since = missing.get(k);
      if (!lost(m)) { met.add(k); if (since?.told) back.push(m.name); missing.delete(k); }
      else if (!met.has(k)) return;
      else if (!since) missing.set(k, { at: now, told: false });
      else if (!since.told && now - since.at > MISS_MS) { since.told = true; gone.push(m.name); }
    });
    for (const k of missing.keys()) if (!state.members.some((m) => idOf(m) === k)) missing.delete(k);
    if (gone.length) toast(`${gone.join(", ")} ${gone.length > 1 ? "haben" : "hat"} gerade keine Verbindung`);
    else if (back.length) toast(`${back.join(", ")} ${back.length > 1 ? "sind" : "ist"} wieder da`);
    const n = [...missing.values()].filter((x) => x.told).length;
    $("#tab b").hidden = !n; $("#tab b").textContent = n;
  }
  /** Eigene Verbindung weg: sagen, woran es liegt, und einen Ausweg bieten. In der Web-App gibt es keinen Neuladen-Knopf */
  function watchSelf() {
    const s = Math.round((window.live?.silence() ?? 0) / 1000);
    if (document.hidden || s < 9) { $("#dead").hidden = true; return; }
    if ($("#dead").hidden) { $("#dead").hidden = false; $("#again").textContent = "Seite neu laden"; }
    $("#dead p").textContent = `Seit ${s} Sekunden keine Verbindung zum Server. Ist dieses Gerät noch im richtigen WLAN? Sobald es wieder geht, läuft das Spiel von selbst weiter.`;
  }
  async function fresh(b) {
    b.textContent = "Frage den Server …";
    if (!(await (window.live?.reload() ?? (location.reload(), true)))) b.textContent = "Server nicht erreichbar, noch mal";
  }
  $("#again").onclick = (e) => fresh(e.currentTarget);
  $("#fresh").onclick = (e) => fresh(e.currentTarget);
  $("#full").onclick = () => {
    $("#box").hidden = true;
    if (window.howFull) window.howFull();
    else void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
  };
  $("#ok").onclick = () => { $("#how").hidden = true; };
  $("#tab").onclick = () => { draw(); $("#full").hidden = !document.fullscreenEnabled && !window.howFull; $("#full").textContent = document.fullscreenElement ? "Vollbild beenden" : "Vollbild"; $("#box").hidden = !$("#box").hidden; };
  $("#yes").onclick = () => ws.send(JSON.stringify({ t: "again" }));
  $("#no").onclick = () => { $("#box").hidden = true; if (askedBy && state?.members[state.you]) ws.send(JSON.stringify({ t: "again", on: false })); };

  function open() {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/ws/party?${new URLSearchParams({ room: "HAUS", pid: id, ...(screen ? { watch: "1" } : {}) })}`);
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      // Kein Platz mehr (lange weg, Server neu gestartet) oder die Runde wählt schon neu
      if (m.t !== "state" || m.phase !== "playing" || (state && state.room !== m.room)) { location.replace(home); return; }
      state = m;
      askEnd = m.askLeft === null ? 0 : Date.now() + m.askLeft;
      const n = m.members.filter((x) => x.on && x.again).length;
      if (n > askedBy && !m.members[m.you]?.again) $("#box").hidden = false; // jemand fragt: allen zeigen
      if (!n && askedBy) $("#box").hidden = true;
      askedBy = n;
      draw();
      watchOthers();
    };
    ws.onclose = () => setTimeout(open, 1500);
  }
  setInterval(() => { if (askEnd && !$("#box").hidden) draw(); watchOthers(); watchSelf(); }, 500);
  const begin = () => { document.body.append(host); open(); };
  if (document.body) begin(); else document.addEventListener("DOMContentLoaded", begin);
})();
