// GEMEINSAM (Branch "basis"): Startseite = gemeinsamer Bildschirm einer Session
import { connect, drawGames, el, gameUrl, make, pawn, publicBase, randomId, showReveal } from "./common.js";

const params = new URLSearchParams(location.search);
const code = /^[A-Z0-9]{4}$/i.test(params.get("s") ?? "") ? params.get("s").toUpperCase() : "HAUS";
const pid = "tv" + randomId();
let state = null, before = null, info = null, shownUrl = "";

const json = (url, body) => fetch(url, body === undefined ? undefined : { method: "POST", body: JSON.stringify(body) }).then((r) => r.json());

function drawJoin() {
  const url = `${publicBase(info)}/join/${code}`;
  el("here").href = `/join/${code}`;
  if (url !== shownUrl) {
    shownUrl = url;
    const qr = window.qrcode(0, "M");
    qr.addData(url);
    qr.make();
    el("qr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    el("url").textContent = url.replace(/^https?:\/\//, "");
  }
  const list = info?.addresses ?? [];
  el("ips").replaceChildren(...(list.length > 1 ? list.map((a) => {
    const b = make("button", { type: "button", textContent: `${a.label} ${a.ip}`, onclick: () => json("/api/host", { ip: a.ip }).then(refresh) });
    b.setAttribute("aria-pressed", String(info.advertisedHost.startsWith(a.ip + ":")));
    return b;
  }) : []));
  el("hint").textContent = list.length > 1
    ? "Dieser Server hängt in mehreren Netzen. Wähle das, in dem auch die anderen Handys sind."
    : "Alle Handys müssen im selben WLAN oder Hotspot sein wie dieser Server.";
}
async function refresh() {
  try {
    const [i, sessions] = await Promise.all([json("/api/info"), json("/api/sessions")]);
    info = i;
    drawJoin();
    el("sessions").replaceChildren(...(sessions.length > 1 ? sessions.map((s) => {
      const a = make("a", { className: "btn quiet", href: `/?s=${s.code}`, textContent: `${s.code} (${s.players})` });
      if (s.code === code) a.setAttribute("aria-current", "page");
      return a;
    }) : []));
  } catch { /* Server kurz weg */ }
}

function statusText() {
  if (!state) return "";
  const here = state.members.filter((m) => m.on), voted = here.filter((m) => m.vote).length, s = link.seconds();
  if (state.phase === "playing") return `Gerade läuft ${state.game.title}`;
  if (!here.length) return "Was spielen wir? Alle stimmen am Handy ab.";
  if (state.all) return `Alle haben gewählt. Los in ${s}`;
  if (s !== null) return `${voted} von ${here.length} haben gewählt, noch ${s} Sekunden`;
  return voted ? `${voted} von ${here.length} haben gewählt` : "Was spielen wir? Stimmt am Handy ab.";
}

const link = connect(() => ({ room: code, pid, watch: "1" }), (m) => {
  if (m.t !== "state") return;
  before = state?.phase ?? null;
  state = m;
  // Beim Neuladen mitten im Spiel nicht ungefragt weiterspringen
  if (m.phase === "playing" && before && before !== "playing") { location.href = gameUrl(m, { screen: true }); return; }
  showReveal(m);
  drawGames(el("games"), m);
  el("status").textContent = statusText();
  const people = m.members.map((p) => { const li = make("li", {}, pawn(p), p.name); if (!p.on) li.className = "off"; return li; });
  if (m.phase === "playing") people.push(make("li", {}, make("a", { className: "btn main", href: gameUrl(m, { screen: true }), textContent: "Auf diesem Bildschirm zeigen" })));
  el("people").replaceChildren(...people);
});

el("new").onclick = async () => {
  const r = await json("/api/sessions", {});
  if (r.code) location.href = `/?s=${r.code}`;
  else el("status").textContent = r.error;
};
setInterval(() => { el("status").textContent = statusText(); }, 250);
setInterval(refresh, 4000);
drawJoin();
refresh();
