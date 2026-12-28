// DOM-Overlays: Splitscreen-HUD, Karte, Lobby, Ergebnis
import { ITEM_ICONS } from "../../../../public/games/turbo-kartel/icons.js";
import { BOT_LEVELS } from "../engine";

const el = (id) => document.getElementById(id);
const div = (cls, parent) => { const d = document.createElement("div"); d.className = cls; parent?.append(d); return d; };
const set = (node, text) => { if (node.textContent !== text) node.textContent = text; };
export const clockText = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;

export function gridFor(n) {
  if (n <= 1) return [1, 1];
  if (n === 2) return [2, 1];
  if (n <= 4) return [2, 2];
  if (n <= 6) return [3, 2];
  if (n <= 9) return [3, 3];
  return [4, 3];
}

export class Hud {
  constructor() { this.views = []; this.signature = ""; }

  layout(views, cols, rows) {
    const sig = views.map((v) => `${v.mode}:${v.id}`).join() + cols + rows;
    if (sig === this.signature) return;
    this.signature = sig;
    el("views").replaceChildren();
    this.views = views.map((v, i) => {
      const box = div(`view${views.length > 1 ? " split" : ""}${v.mode === "chase" ? "" : " cam"}`, el("views"));
      Object.assign(box.style, { left: `${((i % cols) / cols) * 100}%`, top: `${(Math.floor(i / cols) / rows) * 100}%`, width: `${100 / cols}%`, height: `${100 / rows}%` });
      box.style.setProperty("--w", `${1 / cols}vw`); // 1 % der Ansicht
      box.style.setProperty("--h", `${1 / rows}vh`);
      if (v.mode !== "chase") {
        if (v.mode !== "board") return {};
        // Bei zwei freien Feldern: eins für die Karte, eins für die Rangliste
        const free = views.filter((x) => x.mode === "board"), first = free[0] === v, b = {};
        box.classList.add("board");
        if (first) box.append((b.mini = Object.assign(document.createElement("canvas"), { className: "big", width: 360, height: 360 })));
        if (free.length === 1 || !first) b.rows = box.appendChild(document.createElement("ol"));
        return b;
      }
      const h = { box, note: div("note", box), who: div("who", box), lap: div("lap", box), place: div("place", box), speed: div("speed", box), mod: div("module", box) };
      h.cells = div("cells", h.mod);
      for (let c = 0; c < 5; c++) h.cells.append(document.createElement("b"));
      h.slot = div("slot", h.mod);
      h.mini = Object.assign(document.createElement("canvas"), { className: "mini", width: views.length > 2 ? 180 : 360, height: views.length > 2 ? 180 : 360 });
      box.append(h.mini);
      const swatch = document.createElement("i");
      h.whoText = document.createElement("span");
      h.who.append(swatch, h.whoText);
      h.swatch = swatch;
      h.lapText = document.createTextNode("");
      h.lapTime = document.createElement("small");
      h.lap.append(h.lapText, h.lapTime);
      h.placeText = document.createTextNode("");
      h.placeOf = document.createElement("small");
      h.place.append(h.placeText, h.placeOf);
      return h;
    });
  }

  update(i, k, state, wrongWay) {
    const h = this.views[i];
    if (!h?.box || !k) return;
    set(h.whoText, k.name);
    h.swatch.style.background = k.color;
    const place = `${k.place}.`;
    if (h.placeText.data !== place) h.placeText.data = place;
    set(h.placeOf, `/ ${state.karts.length}`);
    h.place.style.color = ["#ffd166", "#e6ecff", "#ffb08a"][k.place - 1] ?? "#fff";
    const lap = k.fin === null ? `Runde ${k.lap}/${state.laps}` : "ZIEL!";
    if (h.lapText.data !== lap) h.lapText.data = lap;
    set(h.lapTime, clockText(k.fin ?? state.time));
    const speed = `${Math.round(Math.abs(k.v) * 4.2)} km/h`;
    set(h.speed, speed);
    [...h.cells.children].forEach((c, n) => c.classList.toggle("on", n < k.sparks || Boolean(k.item)));
    if (h.item !== k.item) {
      h.item = k.item;
      h.slot.innerHTML = k.item ? ITEM_ICONS[k.item] : "";
      h.slot.classList.toggle("full", Boolean(k.item));
    }
    if (wrongWay && !h.note.classList.contains("show")) this.note(i, "Falsche Richtung!", "#ff5c7a");
  }

  note(i, text, color = "#ffd166") {
    const n = this.views[i]?.note;
    if (!n) return;
    n.textContent = text;
    n.style.color = color;
    n.classList.remove("show");
    void n.offsetWidth;
    n.classList.add("show");
    n.onanimationend = () => n.classList.remove("show");
  }

  center(text) {
    const s = document.createElement("span");
    s.textContent = text;
    el("center").replaceChildren(s);
    s.onanimationend = () => s.remove();
  }

  setTrack(t) {
    const pad = 26, w = 360;
    const [x0, x1, z0, z1] = [Math.min(...t.x), Math.max(...t.x), Math.min(...t.z), Math.max(...t.z)];
    const f = (w - pad * 2) / Math.max(x1 - x0, z1 - z0);
    // gespiegelt, damit rechts auf der Karte auch rechts im Rennen ist
    this.proj = (x, z) => [w / 2 - (x - (x0 + x1) / 2) * f, w / 2 - (z - (z0 + z1) / 2) * f];
    // Streckenverlauf nur einmal zeichnen
    this.trackMap = Object.assign(document.createElement("canvas"), { width: w, height: w });
    const g = this.trackMap.getContext("2d");
    g.beginPath();
    t.x.forEach((x, i) => g.lineTo(...this.proj(x, t.z[i])));
    g.closePath();
    g.lineJoin = "round";
    g.lineWidth = 17; g.strokeStyle = "#0c0a1ad0"; g.stroke();
    g.lineWidth = 8; g.strokeStyle = "#ffffffcc"; g.stroke();
    const [sx, sz] = this.proj(t.x[0], t.z[0]);
    g.fillStyle = "#ff7a3d"; g.fillRect(sx - 12, sz - 3, 24, 6);
  }

  /** Einmal zeichnen, dann in jede Spieleransicht kopieren */
  map(karts) {
    const minis = this.views.filter((v) => v.mini);
    if (!minis.length) return;
    const g = (this.mapSource ??= Object.assign(document.createElement("canvas"), { width: 360, height: 360 })).getContext("2d");
    g.clearRect(0, 0, 360, 360);
    g.drawImage(this.trackMap, 0, 0);
    for (const k of [...karts].sort((a, b) => Number(b.bot) - Number(a.bot))) {
      const [x, y] = this.proj(k.x, k.z);
      g.beginPath(); g.arc(x, y, k.bot ? 8 : 12, 0, 7);
      g.fillStyle = k.color; g.fill();
      g.lineWidth = 3; g.strokeStyle = k.bot ? "#0c0a1a" : "#fff"; g.stroke();
    }
    for (const v of minis) {
      const m = v.mini.getContext("2d");
      m.clearRect(0, 0, v.mini.width, v.mini.width);
      m.drawImage(this.mapSource, 0, 0, v.mini.width, v.mini.width);
    }
  }

  /** Rangliste in freien Feldern des Splitscreens */
  board(karts) {
    for (const { rows } of this.views) {
      if (!rows) continue;
      const order = [...karts].sort((a, b) => a.place - b.place);
      while (rows.children.length < order.length) rows.append(document.createElement("li"));
      while (rows.children.length > order.length) rows.lastChild.remove();
      order.forEach((k, i) => {
        const li = rows.children[i];
        set(li, `${k.place}. ${k.name}`);
        if (li.dataset.c !== k.color) { li.dataset.c = k.color; li.style.borderColor = k.color; }
        if (li.classList.contains("me") === k.bot) li.classList.toggle("me", !k.bot);
      });
    }
  }

  panels(state, tracks, send) {
    const lobby = state.phase === "lobby", done = state.phase === "finished";
    const people = state.karts.filter((k) => !k.bot);
    el("lobby").hidden = !lobby;
    el("result").hidden = !done;
    el("join").hidden = !lobby && !done;
    document.body.classList.toggle("race", !lobby && !done);
    const sig = JSON.stringify([state.phase, state.track, state.bots, state.round, state.karts.map((k) => [k.id, k.name, k.color, done && k.points, done && k.fin])]);
    if (sig === this.panelSig) return;
    this.panelSig = sig;
    if (lobby) {
      el("tracks").replaceChildren(...tracks.map((t, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = t.name;
        b.className = i === state.track ? "on" : "";
        b.onclick = () => send({ type: "track", index: i });
        return b;
      }));
      set(el("bots"), `Bots: ${BOT_LEVELS[state.bots]}`);
      el("bots").onclick = () => send({ type: "bots", level: (state.bots + 1) % BOT_LEVELS.length });
      el("players").replaceChildren(...people.map((k) => {
        const li = document.createElement("li");
        li.textContent = k.name;
        li.style.borderColor = k.color;
        return li;
      }));
      el("start").disabled = !people.length;
      set(el("start"), people.length ? "START" : "QR-Code mit dem Handy scannen");
    }
    if (done) {
      const order = [...state.karts].sort((a, b) => a.place - b.place);
      set(el("resultTitle"), `${order[0].name} gewinnt!`);
      set(el("next"), `WEITER: ${tracks[(state.track + 1) % tracks.length].name}`);
      el("resultRows").replaceChildren(...order.map((k) => {
        const tr = document.createElement("tr");
        tr.className = k.bot ? "" : "me";
        const cells = [`${k.place}.`, k.name, k.fin === null ? "–" : clockText(k.fin), String(k.points)].map((x) => {
          const td = document.createElement("td");
          td.textContent = x;
          return td;
        });
        const sw = document.createElement("i");
        sw.style.background = k.color;
        cells[1].prepend(sw);
        tr.append(...cells);
        return tr;
      }));
    }
  }
}
