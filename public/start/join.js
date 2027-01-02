// GEMEINSAM (Branch "basis"): Beitritt und Abstimmung am Handy
import { connect, drawGames, el, gameUrl, pawn, publicBase, randomId, showReveal, store } from "./common.js";

const given = new URLSearchParams(location.search).get("p");
// Der QR-Code ist für alle gleich, hier wird daraus der persönliche Link
const pid = /^[a-zA-Z0-9_-]{8,24}$/.test(given ?? "") ? given : store.get("partyPid") ?? randomId();
/** Vom Home-Bildschirm des iPhones geöffnet: eigener, anfangs leerer Speicher. Dort gehört der Link dem, der ihn gespeichert hat. */
const installed = navigator.standalone === true;
if (!given || (installed && !store.get("partyPid"))) store.set("partyPid", pid);
history.replaceState(null, "", `/join?p=${pid}`);

// Vollbild gibt es auf dem iPhone nur so, siehe party.js
if (/iPhone|iPod/.test(navigator.userAgent) && !installed) {
  document.head.append(Object.assign(document.createElement("link"), { rel: "manifest", href: `/app.webmanifest?p=${pid}` }));
  el("full").hidden = false;
}

let name = given && given !== store.get("partyPid") ? "" : store.get("partyName") ?? "";
let state = null, link = null;
/** Gerade erst mit Namen dazugekommen: Läuft schon ein Spiel, geht es ohne Umweg hinein */
let arriving = false;

function askName(value = "") {
  el("room").hidden = true;
  el("hello").hidden = false;
  el("name").value = value;
  el("name").focus();
}
el("hello").onsubmit = (e) => {
  e.preventDefault();
  name = el("name").value.trim().slice(0, 14);
  if (!name) return;
  arriving = !state;
  if (pid === store.get("partyPid")) store.set("partyName", name);
  start();
};

function text() {
  if (!state) return "";
  const here = state.members.filter((m) => m.on), mine = state.members[state.you].vote, s = link.seconds();
  if (state.phase === "playing") return "Spring direkt rein, oder stimm mit den anderen für ein neues Spiel.";
  if (state.all) return `Alle haben gewählt. Los in ${s}`;
  if (s !== null) return mine ? `Deine Stimme zählt. Noch ${s} Sekunden` : `Noch ${s} Sekunden zum Wählen`;
  if (!mine) return "Tippe auf ein Spiel. Die Mehrheit gewinnt.";
  return here.length < 2 ? "Noch bist du allein. Warte auf die anderen oder leg los." : "Deine Stimme zählt. Du kannst sie noch ändern.";
}

function start() {
  link?.stop();
  state = null;
  el("hello").hidden = true;
  link = connect(() => ({ pid, name }), (m) => {
    if (m.t === "name") { link.stop(); askName(); return; }
    if (m.t !== "state") {
      link.stop();
      el("room").hidden = false;
      el("title").textContent = "Die Runde ist voll";
      return;
    }
    const before = state?.phase ?? null;
    state = m;
    const me = m.members[m.you];
    name = me.name;
    if (installed && pid === store.get("partyPid")) store.set("partyName", name);
    if (m.phase === "playing" && (before ? before !== "playing" : arriving)) { location.href = gameUrl(m, { pid, name }); return; }
    el("room").hidden = false;
    el("me").replaceChildren(pawn(me), ` ${me.name}`);
    el("title").textContent = m.phase === "playing" ? `Gerade läuft ${m.game.title}` : "Was spielen wir?";
    el("status").textContent = text();
    el("list").hidden = m.phase === "playing";
    drawGames(el("list"), m, (id) => { navigator.vibrate?.(20); link.send({ t: "vote", game: me.vote === id && state.members[state.you].vote === id ? null : id }); });
    showReveal(m);
    el("back").hidden = m.phase !== "playing";
    if (m.phase === "playing") { el("back").href = gameUrl(m, { pid, name }); el("back").textContent = "Mitspielen"; }
    const here = m.members.filter((q) => q.on), alone = here.length < 2;
    el("go").hidden = !(m.phase === "playing" ? !me.again : m.phase === "vote" && here.every((q) => q.vote));
    el("go").classList.toggle("main", m.phase !== "playing"); // im laufenden Spiel ist "Mitspielen" die Hauptsache
    el("go").textContent = m.phase === "playing" ? "Neues Spiel wählen" : alone ? "Allein starten" : "Sofort starten";
    el("go").onclick = () => link.send({ t: m.phase === "playing" ? "again" : "go" });
    if (m.phase === "playing" && me.again) el("status").textContent = `${here.filter((q) => q.again).length} von ${m.need} nötigen Stimmen für ein neues Spiel`;
  });
}

el("rename").onclick = () => { link.stop(); askName(name); };
el("copy").onclick = async () => {
  const info = await fetch("/api/info").then((r) => r.json()).catch(() => null);
  const t = document.createElement("textarea"); // navigator.clipboard braucht HTTPS
  t.value = `${publicBase(info)}/join?p=${pid}`;
  document.body.append(t);
  t.select();
  const ok = document.execCommand("copy");
  t.remove();
  el("copy").textContent = ok ? "Kopiert" : "Kopieren geht hier nicht, nimm die Adresszeile";
};
setInterval(() => { if (state && !(state.phase === "playing" && state.members[state.you].again)) el("status").textContent = text(); }, 250);

if (name || (given && (installed || given !== store.get("partyPid")))) start();
else askName();
