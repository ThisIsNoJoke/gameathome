// GEMEINSAM (Branch "basis"): Der Server setzt dieses Skript in jede Spielseite ein.
// Kommt jemand über die Startseite, hält es die Verbindung zur Session und bringt die Gruppe
// nach einer Abstimmung zurück zur Auswahl. Ohne Session tut es nichts.
(() => {
  const q = new URLSearchParams(location.search);
  let s = null;
  try {
    // Manche Spiele kürzen ihre Adresse, deshalb zusätzlich im Tab merken
    if (q.has("party")) sessionStorage.setItem("party", JSON.stringify({ code: q.get("party"), pid: q.get("partyPid") }));
    s = JSON.parse(sessionStorage.getItem("party"));
    // Winterreich liest den Namen aus dem Speicher
    if (q.has("party") && q.get("name")) localStorage.setItem("wr-name", q.get("name"));
  } catch { /* privater Modus */ }
  if (/^\/(join\/|$)/.test(location.pathname)) { try { sessionStorage.removeItem("party"); } catch { /* egal */ } return; }
  if (!s || !/^[A-Z0-9]{4}$/.test(s.code)) return;

  const home = s.pid ? `/join/${s.code}?p=${encodeURIComponent(s.pid)}` : `/?s=${s.code}`;
  const id = s.pid || "tv" + Math.random().toString(36).slice(2, 12).padEnd(8, "0");
  let ws, state = null, askedBy = 0;

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
    :host { all: initial; }
    * { box-sizing: border-box; font-family: system-ui, sans-serif; }
    [hidden] { display: none !important; }
    #tab { position: fixed; left: 0; top: 50%; margin-top: -28px; width: 20px; height: 56px; padding: 0; border: 0; border-radius: 0 10px 10px 0; background: #fff6e3; color: #2a2118; opacity: .45; font-size: 16px; z-index: 99998; cursor: pointer; }
    #box { position: fixed; left: 50%; top: 14px; transform: translateX(-50%); width: min(92vw, 400px); background: #fff6e3; color: #2a2118; border-radius: 16px; padding: 16px; box-shadow: 0 10px 40px #000a; z-index: 99999; font-size: 16px; line-height: 1.4; }
    p { margin: 0 0 12px; font-weight: 600; }
    button.b { font-size: 16px; font-weight: 800; border: 0; border-radius: 10px; padding: 11px 14px; margin: 0 8px 8px 0; background: #2a211822; color: inherit; cursor: pointer; }
    #yes { background: #e4572e; color: #fff; }
  </style><button id="tab" aria-label="Zurück zur Spielauswahl">‹</button>
  <div id="box" role="dialog" hidden><p></p><button class="b" id="yes"></button><button class="b" id="no">Weiterspielen</button></div>`;
  const $ = (x) => root.querySelector(x);

  function draw() {
    if (!state) return;
    const here = state.members.filter((m) => m.on), want = here.filter((m) => m.again), me = state.members[state.you];
    const text = !me && here.length ? "Ein neues Spiel wählt ihr an den Handys: dort links auf den kleinen Reiter tippen."
      : want.length ? `${want.map((m) => m.name).join(", ")} ${want.length > 1 ? "möchten" : "möchte"} ein neues Spiel wählen (${want.length} von ${state.need} nötigen Stimmen).`
      : state.need > 1 ? `Neues Spiel wählen? Dafür braucht es ${state.need} Stimmen.` : "Dieses Spiel verlassen und ein neues wählen?";
    $("p").textContent = text;
    $("#yes").hidden = me ? me.again : here.length > 0;
    $("#yes").textContent = "Neues Spiel wählen";
  }
  $("#tab").onclick = () => { draw(); $("#box").hidden = !$("#box").hidden; };
  $("#yes").onclick = () => ws.send(JSON.stringify({ t: "again" }));
  $("#no").onclick = () => { $("#box").hidden = true; if (state?.members[state.you]?.again) ws.send(JSON.stringify({ t: "again", on: false })); };

  function open() {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/ws/party?${new URLSearchParams(s.pid ? { room: s.code, pid: id } : { room: s.code, pid: id, watch: "1" })}`);
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.t !== "state") return; // Session unbekannt, z. B. nach Server-Neustart: einfach weiterspielen
      if (m.phase !== "playing") {
        // Erst zurückspringen, wenn wir das laufende Spiel schon gesehen haben: Ein altes Lesezeichen bleibt, wo es ist
        if (state) location.replace(home);
        return;
      }
      state = m;
      const n = m.members.filter((x) => x.on && x.again).length;
      if (n > askedBy && !m.members[m.you]?.again) $("#box").hidden = false; // jemand fragt: allen zeigen
      if (!n && askedBy) $("#box").hidden = true;
      askedBy = n;
      draw();
    };
    ws.onclose = () => setTimeout(open, 1500);
  }
  const begin = () => { document.body.append(host); open(); };
  if (document.body) begin(); else document.addEventListener("DOMContentLoaded", begin);
})();
