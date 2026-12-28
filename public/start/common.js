// GEMEINSAM (Branch "basis"): von Startseite und Beitrittsseite benutzt
import { refract } from "./glass.js";

export const el = (id) => document.getElementById(id);
export function make(tag, props = {}, ...children) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...children);
  return n;
}

/** Spielfigur in der Farbe eines Spielers */
export function pawn(member) {
  const t = document.createElement("template");
  t.innerHTML = `<svg class="pawn" viewBox="0 0 31 40" role="img"><circle cx="15.5" cy="9" r="8"/><path d="M10 16h11c0 8 3 12 6 16H4c3-4 6-8 6-16Z"/><rect x="2" y="32" width="27" height="7" rx="3"/></svg>`;
  const svg = t.content.firstChild;
  svg.setAttribute("fill", member.color);
  svg.setAttribute("aria-label", member.name);
  if (!member.on) svg.classList.add("off");
  return svg;
}

export const randomId = () => Array.from({ length: 14 }, () => "abcdefghijkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 32)]).join("");
export const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } },
};

/** Karten der Spiele; bestehende bleiben stehen, damit nur neue Figuren hüpfen */
export function drawGames(box, state, onPick) {
  const votes = (g) => state.members.filter((m) => m.on && m.vote === g.id);
  const most = Math.max(...state.games.map((g) => votes(g).length));
  for (const g of state.games) {
    let c = box.querySelector(`[data-id="${g.id}"]`);
    if (!c) {
      c = make(onPick ? "button" : "article", { className: "game" }, make("img", { src: `/start/img/${g.id}.webp`, alt: "", onerror() { this.remove(); } }),
        make("div", { className: "txt" }, make("h3", { textContent: g.title }), make("p")), make("div", { className: "stand" }));
      c.dataset.id = g.id;
      if (onPick) { c.type = "button"; c.onclick = () => onPick(g.id); }
      box.append(c);
      refract(c.querySelector(".txt"));
    }
    c.querySelector("p").textContent = g.playable ? g.tagline : "Braucht einen gemeinsamen Bildschirm: Startseite auf Fernseher oder Laptop öffnen";
    c.classList.toggle("closed", !g.playable);
    if (onPick) c.disabled = !g.playable;
    c.classList.toggle("lead", most > 0 && votes(g).length === most);
    const mine = state.you >= 0 && state.members[state.you].vote === g.id;
    c.classList.toggle("mine", mine);
    if (onPick) c.setAttribute("aria-pressed", String(mine));
    const stand = c.querySelector(".stand"), key = votes(g).map((m) => m.name + m.color).join("|");
    if (stand.dataset.key !== key) { stand.dataset.key = key; stand.replaceChildren(...votes(g).map(pawn)); }
  }
}

export function showReveal(state) {
  el("reveal").hidden = state.phase !== "reveal";
  if (state.phase !== "reveal" || el("reveal").dataset.room === state.room) return;
  el("reveal").dataset.room = state.room;
  el("reveal").replaceChildren(make("img", { src: `/start/img/${state.game.id}.webp`, alt: "" }), make("h2", { textContent: state.game.title }),
    make("p", { textContent: state.tie ? "Gleichstand, das Los hat entschieden. Gleich geht's los!" : "Gewählt! Gleich geht's los." }));
}

/** Adresse des laufenden Spiels für dieses Gerät */
export function gameUrl(state, { screen, pid, name }) {
  const u = new URL(screen ? state.game.screen : state.game.player, location.origin);
  u.searchParams.set("room", state.room);
  if (name) u.searchParams.set("name", name);
  u.searchParams.set("party", "1");
  if (!screen) u.searchParams.set("partyPid", pid);
  return u.toString();
}

export function connect(query, onState) {
  let ws, timer = 0, left = null, at = 0, stopped = false;
  const open = () => {
    clearTimeout(timer);
    if (stopped) return;
    ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/ws/party?${new URLSearchParams({ room: "HAUS", ...query() })}`);
    ws.onopen = () => (el("net").hidden = true);
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.t === "state") { left = m.left; at = performance.now(); }
      onState(m);
    };
    ws.onclose = () => { if (stopped) return; el("net").hidden = false; timer = setTimeout(open, 1200); };
  };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && ws.readyState > 1) open(); });
  addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
  open();
  return {
    send: (m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); },
    seconds: () => (left === null ? null : Math.max(0, Math.ceil((left - (performance.now() - at)) / 1000))),
    stop: () => { stopped = true; ws.close(); },
  };
}

const isLocal = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
/** Basisadresse für Links und QR-Codes; über einen Tunnel geöffnet gilt dessen Adresse */
export const publicBase = (info) => `${location.protocol}//${isLocal && info?.advertisedHost ? info.advertisedHost : location.host}`;
