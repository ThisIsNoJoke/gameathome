// client/tv.ts — der gemeinsame Bildschirm: 3D-Wildnis, entdeckte Karte, Vorrat und alle Mitspieler
import { Playback } from "../../../kit/playback";
import { BEASTS, BEAST_KEYS, BUILD_KEYS, COLORS, DAY, GOOD_NAMES, GOODS, MOODS, NIGHT, SITE_KEYS, SIZES, TICK_RATE } from "../defs";
import type { Ev } from "../engine";
import type { LobbyMsg, StateMsg, WorldMsg } from "../host";
import { generateMap } from "../map";
import { loadAssets } from "./assets";
import * as audio from "./audio";
import { $, connect, esc, FLAME, GOOD_ICONS, HEART, shareUrl, WARM } from "./net";
import { tablet, weakScreen } from "./lite";
import { Scene } from "./scene";

type Mover = { x: number; y: number; dir: number; phase: number; walk: number; act: number; since: number; flash: number; seen: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const turn = (a: number, b: number, t: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
const CLIPS = ["idle", "chop", "pick", "mine", "attack", "build", "attack"];
const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };

export function startTv(pid: string): void {
  document.body.className = "tv";
  $("#ui").innerHTML = `<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${BEASTS.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;
  // Bild: "auto" sucht selbst, "flott" und "schoen" sind fest. ?bild=flott geht auch in der Adresse.
  const recall = (k: string) => { try { return localStorage.getItem(k) ?? ""; } catch { return ""; } }, keep = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privates Fenster */ } };
  const LOOKS = ["auto", "flott", "schoen"], LOOK_NAMES: Record<string, string> = { auto: "automatisch", flott: "flüssig", schoen: "schön" }, PAD = tablet(), ROWS = [432, 540, 648, 720, 900, ...(PAD ? [1080, 1300] : [])];
  let look = [new URLSearchParams(location.search).get("bild") ?? "", recall("glut.bild")].find((v) => LOOKS.includes(v)) ?? "auto";
  const weak = weakScreen() || recall("glut.schwach") === "1", startLite = look === "flott" || (look === "auto" && weak);
  let row = Math.max(0, ROWS.indexOf(Number(recall("glut.zeilen")) || (PAD ? 900 : 720))), roof = ROWS.length - 1;
  const scene = new Scene($<HTMLCanvasElement>("#view"), startLite);
  function quality(q: number): void {
    scene.rows = ROWS[row];
    scene.setQuality(q);
    document.body.classList.toggle("lite", q === 0);
    slow = frames = 0;
  }
  function nextLook(): void {
    look = LOOKS[(LOOKS.indexOf(look) + 1) % LOOKS.length];
    keep("glut.bild", look);
    if (ready) quality(look === "flott" || (look === "auto" && weak) ? 0 : 1);
    show();
  }
  /** Zu langsam: sofort sparsamer, statt weiter zu ruckeln. Läuft es lange rund, wird das Bild wieder schärfer. */
  let slow = 0, frames = 0, top = 2;
  function pace(dt: number): void {
    if (dt > 3) { slow = frames = 0; return; } // Seite war im Hintergrund
    slow += dt; frames++;
    if (slow < (frames < 4 ? 2.5 : 1.5)) return;
    const ms = (slow / frames) * 1000, long = slow > 12;
    if (ms > 29) {
      if (scene.quality > 0) { if (look !== "schoen") { if (scene.quality === 1) keep("glut.schwach", "1"); else top = 1; quality(scene.quality - 1); } else slow = frames = 0; }
      else if (row > 0) { roof = row - 1; row -= ms > 55 && row > 1 ? 2 : 1; keep("glut.zeilen", String(ROWS[row])); quality(0); }
      else slow = frames = 0;
    } else if (long) {
      if (ms < 18 && scene.quality === 0 && row < roof) { row++; keep("glut.zeilen", String(ROWS[row])); quality(0); }
      else if (ms < 17.5 && scene.quality < top && scene.quality === 1) quality(2);
      else slow = frames = 0;
    }
  }
  let lobby: LobbyMsg | null = null, world: WorldMsg | null = null, a: StateMsg | null = null, b: StateMsg | null = null, play = new Playback<StateMsg>(1000 / TICK_RATE), got = 0, ready = false, qr = "", url = "";
  let demo = false, vis = new Uint8Array(1), explored = new Uint8Array(1), names: { name: string; color: number }[] = [];
  const people = new Map<number, Mover>(), beasts = new Map<number, Mover>();
  /** Neuester Stand, auch wenn er noch nicht gezeigt wird */
  let last: StateMsg | null = null;
  /** Was sich tat, während die Modelle noch luden */
  let early: { tiles: number[]; gone: number[] } = { tiles: [], gone: [] };
  let marks: { x: number; y: number; r: number; t: number; dur: number }[] = [], flyby: { x: number; y: number; t: number } | null = null;

  const send = connect({ pid, watch: "1" }, (m) => {
    if (m.t === "lobby") { lobby = m; if (!m.running) { world = null; restart(); if (ready && !demo) showDemo(); } show(); }
    else if (m.t === "world") { world = m; restart(); if (ready) loadWorld(); show(); }
    else if (m.t === "s") {
      const now = performance.now();
      last = m; play.push(m.k, m, now);
      if (m.over || m.k - got >= 3) { got = m.k; send({ t: "got", k: got }); }
      if (play.waiting > 40) play.advance(now, take); // lädt noch oder im Hintergrund: Die Schlange darf nicht wachsen
    }
  }, () => !!lobby?.running && !!world && !last?.over);
  function restart(): void { a = b = last = null; got = 0; play = new Playback<StateMsg>(1000 / TICK_RATE); early = { tiles: [], gone: [] }; }
  void shareUrl("/join").then((u) => { url = u; const c = (window as any).qrcode(0, "M"); c.addData(u); c.make(); qr = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); show(); });

  void loadAssets("/g/glutwacht/world/", true, 4, (f) => { $("#load i").style.width = f * 100 + "%"; }).then((x) => {
    scene.setAssets(x);
    ready = true;
    $("#load").hidden = true;
    quality(startLite ? 0 : 1);
    if (world) loadWorld(); else showDemo();
    before = performance.now();
    requestAnimationFrame(loop);
  }).catch((e) => { console.error(e); $("#load p").textContent = "Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."; });

  /** Hinter der Aufstellung: ein Lager in der Dämmerung */
  function showDemo(): void {
    demo = true;
    const m = generateMap(SIZES.klein.tiles, 3, 11), near = m.sites.map((s) => s);
    scene.loadMap(m.size, m.terrain.join(""), near, m.nodes.map((n, i) => [i, n.t, n.x, n.y]), m.seed, "");
    scene.u.uFogOn.value = 0;
    scene.target.set(m.sites[0].x, 0, m.sites[0].y);
  }
  function loadWorld(): void {
    const w = world!;
    demo = false;
    scene.u.uFogOn.value = 1;
    scene.loadMap(w.size, w.terrain, w.sites, w.nodes.map(([id, t]) => [id, t, id % w.size, Math.floor(id / w.size)]), w.seed, w.explored);
    vis = new Uint8Array(w.size * w.size);
    explored = Uint8Array.from(w.explored, (c) => Number(c));
    people.clear(); beasts.clear(); marks = []; flyby = null;
    $("#news").innerHTML = "";
    scene.target.set(w.sites[0].x, 0, w.sites[0].y);
    chart.reset(w);
    for (const i of early.tiles) explored[i] = 1;
    for (const id of early.gone) scene.removeNode(id);
    chart.touch(early.tiles, early.gone);
  }

  // ---------- Aufstellung und Ergebnis ----------
  function show(): void {
    const l = lobby, over = b?.over;
    $("#hud").hidden = !l?.running;
    $("#lobby").hidden = !!l?.running && !over;
    document.body.classList.toggle("over", !!over);
    if (!l) return;
    names = l.people;
    if (over && b?.result) {
      const best = (k: "wood" | "food" | "stone" | "ideas" | "kills" | "saves") => Math.max(1, ...b!.result!.map((r) => r[k]));
      const cell = (v: number, k: Parameters<typeof best>[0]) => `<td class="${v === best(k) ? "top" : ""}">${v}</td>`;
      $("#lobby").innerHTML = `<div class="end"><h1>${over === "won" ? "Die Wildnis gehört euch" : "Die letzte Glut ist erloschen"}</h1>
        <p>${over === "won" ? "Urbär und Drache sind besiegt, alle Leuchtfeuer brennen." : "Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${b.day}, ${Math.round(b.k / TICK_RATE / 60)} Minuten, ${b.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Ideen</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${b.result.map((r) => `<tr><th><i style="background:${COLORS[r.color]}"></i>${esc(r.name)}</th>${cell(r.wood, "wood")}${cell(r.food, "food")}${cell(r.stone, "stone")}${cell(r.ideas, "ideas")}${cell(r.kills, "kills")}${cell(r.saves, "saves")}</tr>`).join("")}</table>
        <p class="soft">${esc(l.people.find((p) => p.on)?.name ?? "Jemand")} kann am Handy gleich neu starten.</p></div>`;
      return;
    }
    if (l.running) return;
    $("#lobby").innerHTML = `<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, tüftelt aus Holz, Stein und Lehm bessere Werkzeuge und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${l.people.map((p) => `<li class="${p.on ? "" : "off"}" style="--c:${COLORS[p.color]}"><i></i>${esc(p.name)}</li>`).join("")}${l.people.length < 8 ? `<li class="free">${l.people.length ? "Noch Platz für mehr" : "Noch niemand da"}</li>` : ""}</ul>
      <p class="soft">${l.people.length ? `Karte ${SIZES[l.size].label.split(",")[0].toLowerCase()}, Winter ${MOODS[l.mood].label.toLowerCase()}. ${esc(l.people.find((p) => p.on)?.name ?? "Jemand")} startet am Handy.` : "Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${qr}<small>${esc(url.replace(/^https?:\/\//, ""))}</small></aside>
      ${audio.ready() ? "" : `<button class="sound">Ton einschalten</button>`}<button class="look">Bild: ${LOOK_NAMES[look]}</button>`;
  }
  window.addEventListener("pointerdown", () => { audio.unlock(); setTimeout(show, 200); });
  $("#lobby").addEventListener("click", (e) => { if ((e.target as HTMLElement).closest(".look")) nextLook(); });
  window.addEventListener("keydown", (e) => {
    audio.unlock();
    if (e.code === "KeyM") audio.toggleMute();
    if (e.code === "KeyB") nextLook();
    if (e.code === "KeyF") void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
    if (e.code === "Enter" && lobby && (!lobby.running || b?.over)) send({ t: "start" });
  });
  audio.unlock();

  // ---------- Neuer Stand ----------
  const wasOver = { v: "" };
  function take(m: StateMsg): void {
    b = m;
    if (!world) return;
    if (!ready) { early.tiles.push(...m.tiles); early.gone.push(...m.gone); return; }
    for (const i of m.tiles) explored[i] = 1;
    for (const id of m.gone) scene.removeNode(id);
    if (m.tiles.length || m.gone.length) chart.touch(m.tiles, m.gone);
    for (const e of m.ev) event(e);
    for (const n of m.news) {
      const p = document.createElement("p");
      p.textContent = n.text; p.className = n.tone;
      $("#news").append(p);
      while ($("#news").children.length > 2) $("#news").firstElementChild!.remove();
      setTimeout(() => p.classList.add("bye"), 5200);
      setTimeout(() => p.remove(), 6000);
    }
    if (m.over !== wasOver.v) { wasOver.v = m.over; if (m.over) { audio.play(m.over); setTimeout(show, 1800); } else show(); }
    if (m.k % 4 === 0 || m.ev.length) hud(m);
  }
  const float = (text: string, x: number, z: number, tone = "") => {
    const p = scene.screen(x, 1.6, z), el = document.createElement("span");
    el.className = "float " + tone; el.textContent = text;
    el.style.left = p.x + "px"; el.style.top = p.y + "px";
    $("#tags").append(el);
    setTimeout(() => el.remove(), 1700);
  };
  function event([k, x, y, e, n]: Ev): void {
    audio.play(k);
    const flash = (list: Map<number, Mover>, ok: (i: number) => boolean) => { let best: Mover | null = null, d = 1.5; for (const [i, q] of list) { const g = Math.hypot(q.x - x, q.y - y); if (ok(i) && g < d) { d = g; best = q; } } if (best) best.flash = 1; };
    switch (k) {
      case "chop": scene.burst(x, y, 6, [0.75, 0.55, 0.33], 0.8, 0.8); scene.burst(x, y, 5, [0.95, 0.97, 1], 0.6, 2.2); break;
      case "pick": scene.burst(x, y, 4, [0.35, 0.5, 0.25], 0.6); break;
      case "mine": scene.burst(x, y, 7, [0.62, 0.66, 0.72], 0.9); break;
      case "gone": scene.burst(x, y, e === 0 ? 22 : 10, [0.93, 0.96, 1], 1.5, 1); break;
      case "dig": scene.burst(x, y, 7, [0.62, 0.34, 0.2], 0.8); break;
      case "idea": float("Neue Idee!", x, y, "gut"); scene.burst(x, y, 30, [1, 0.9, 0.5], 1.4, 1.6); break;
      case "heal": scene.burst(x, y, 12, [0.5, 0.95, 0.55], 1, 0.8); break;
      case "hit": scene.burst(x, y, 7, [0.85, 0.2, 0.15], 0.9, 0.6); flash(beasts, () => true); break;
      case "kill": scene.burst(x, y, 16, [0.9, 0.93, 1], 1.3, 0.4); break;
      case "hurt": flash(people, (i) => i === e); scene.burst(x, y, 6, [0.9, 0.25, 0.18], 0.9, 0.9); break;
      case "shot": scene.shoot(x, y, Number(e), Number(n), Math.max(0.12, Math.hypot(Number(e) - x, Number(n) - y) / 22)); break;
      case "loot": float(String(e), x, y); break;
      case "upgrade": float(String(e), x, y, "gut"); scene.burst(x, y, 24, [1, 0.75, 0.3], 1.4, 0.8); break;
      case "feed": scene.burst(x, y, 12, [1, 0.6, 0.2], 1.1, 0.4); break;
      case "build": case "crack": scene.burst(x, y, 8, [0.6, 0.45, 0.3], 0.8); break;
      case "crash": scene.burst(x, y, 26, [0.5, 0.38, 0.26], 1.7); scene.shake = 0.15; break;
      case "lit": scene.burst(x, y, 70, [1, 0.62, 0.2], 3, 1.8); scene.shake = 0.25; break;
      case "warn": marks.push({ x, y, r: Number(e), t: 0, dur: Number(n) }); break;
      case "flyby": flyby = { x, y, t: 0 }; break;
      case "frost": {
        const r = Number(e), y0 = scene.height(x, y), few = scene.lite ? 12 : 26;
        marks = marks.filter((q) => Math.hypot(q.x - x, q.y - y) > 0.3); scene.shake = Math.max(scene.shake, 0.18);
        for (let i = 0; i < few; i++) { const w = Math.random() * 6.283, g = Math.sqrt(Math.random()) * r; scene.puff(x + Math.cos(w) * g, y0 + 0.15, y + Math.sin(w) * g, { vx: Math.cos(w) * 1.6, vz: Math.sin(w) * 1.6, vy: 1.6 + Math.random() * 2.6, max: 0.5 + Math.random() * 0.5, size: 0.3 + Math.random() * 0.5, r: 0.62, g: 0.86, b: 1, a: 0.75 }); }
        break;
      }
      case "stomp": marks = marks.filter((q) => Math.hypot(q.x - x, q.y - y) > 0.6); scene.shake = 0.5; for (let i = 0; i < 40; i++) { const w = (i / 40) * 6.283; scene.puff(x + Math.cos(w) * 1.5, scene.height(x, y) + 0.2, y + Math.sin(w) * 1.5, { vx: Math.cos(w) * 5, vz: Math.sin(w) * 5, vy: 1, max: 0.7, size: 0.45, r: 0.9, g: 0.94, b: 1, a: 0.8 }); } break;
      case "roar": scene.shake = 0.4; break;
      case "out": float("Feuer erloschen", x, y, "schlecht"); for (let i = 0; i < 6; i++) scene.smoke(x, scene.height(x, y) + 0.4, y); break;
    }
  }

  // ---------- Anzeige ----------
  const parts: Record<string, string> = {};
  const set = (q: string, html: string) => { if (parts[q] !== html) { parts[q] = html; $(q).innerHTML = html; } };
  function hud(m: StateMsg): void {
    set("#hud .stock", m.stock.map((n, i) => (i < 3 || m.had[i] ? `<span title="${GOOD_NAMES[GOODS[i]]}">${GOOD_ICONS[i]}<b>${n}</b></span>` : "")).join("") + `<span class="ember" title="Glut">${FLAME}<b>${m.embers}</b></span>`);
    const done = m.si.filter((s, i) => world!.sites[i].kind === 1 && s[0]).length, all = world!.sites.filter((s) => s.kind === 1).length;
    set("#hud .time b", m.boss ? "Die letzte Nacht" : `Tag ${m.day}${m.storm ? ", Schneesturm" : m.night ? ", Nacht" : m.clock > DAY - 20 ? ", es dämmert" : ""}`);
    set("#hud .time p", m.boss ? m.boss > 1 ? "Besiegt den Frostdrachen" : "Besiegt den Urbären" : `Leuchtfeuer ${done} von ${all}`);
    $("#hud .day").style.setProperty("--day", (DAY / (DAY + NIGHT)) * 100 + "%");
    $("#hud .day i").style.left = (m.boss ? 98 : (m.clock / (DAY + NIGHT)) * 100) + "%";
    set("#hud .party", m.pl.map(([id, , , , hp, warm, food, , down]) => {
      const p = names[id] ?? b?.result?.[id];
      return `<li class="${down ? "down" : ""}" style="--c:${COLORS[p?.color ?? 0]}"><b>${esc(p?.name ?? "")}</b>${down ? `<em>Am Boden, noch ${down} s</em>` : `<div class="mini ${hp < 30 ? "low" : ""}">${HEART}<i style="--v:${hp}%;--k:#ef5a4c"></i></div><div class="mini ${warm < 30 ? "low" : ""}">${WARM}<i style="--v:${warm}%;--k:#ff9a4a"></i></div><div class="mini ${food < 30 ? "low" : ""}">${GOOD_ICONS[1]}<i style="--v:${food}%;--k:#8fbf5a"></i></div>`}</li>`;
    }).join(""));
    const boss = m.be.find((q) => BEAST_KEYS[q[1]] === "boss" || BEAST_KEYS[q[1]] === "dragon");
    $("#hud .boss").hidden = !boss;
    $("#hud").classList.toggle("fight", !!boss);
    if (boss) { $("#hud .boss i").style.width = boss[5] * 100 + "%"; set("#hud .boss b", BEASTS[BEAST_KEYS[boss[1]]].name); }
    set(".map figcaption", `${m.seen} % entdeckt`);
  }

  /** Gezeichnete Karte, gedreht wie das Kamerabild: oben auf der Karte ist oben am Fernseher */
  const chart = (() => {
    const base = document.createElement("canvas"), bg = base.getContext("2d")!, view = $<HTMLCanvasElement>(".map canvas"), g = view.getContext("2d")!;
    let size = 0, terrain = "", kinds = new Map<number, number>(), img: ImageData;
    const paint = (i: number) => {
      const t = kinds.get(i), n = ((i * 2654435761) >>> 0) % 14, c = !explored[i] ? [30, 41, 46, 255] : t === 0 ? [62 + n, 92 + n, 80 + n, 255] : t === 1 ? [176, 84, 74, 255] : t === 2 ? [116, 124, 134, 255] : t === 3 ? [170, 96, 60, 255] : terrain[i] === "1" ? [138 + n, 188 + n, 212, 255] : [214 + n, 221 + n, 222 + n, 255];
      img.data.set(c, i * 4);
    };
    return {
      reset(w: WorldMsg) {
        size = w.size; terrain = w.terrain; kinds = new Map(w.nodes as [number, number][]);
        base.width = base.height = size;
        img = bg.createImageData(size, size);
        for (let i = 0; i < size * size; i++) paint(i);
        bg.putImageData(img, 0, 0);
      },
      touch(tiles: number[], gone: number[]) { for (const i of gone) kinds.delete(i); for (const i of [...tiles, ...gone]) paint(i); bg.putImageData(img, 0, 0); },
      draw(m: StateMsg, time: number) {
        const px = Math.round(view.clientWidth * Math.min(2, devicePixelRatio || 1));
        if (!px) return;
        if (view.width !== px) view.width = view.height = px;
        const k = px / (size * Math.SQRT2);
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, px, px);
        g.translate(px / 2, px / 2); g.scale(k, k); g.rotate(Math.PI / 4); g.translate(-size / 2, -size / 2);
        g.imageSmoothingEnabled = false;
        g.drawImage(base, 0, 0);
        const at = (x: number, y: number) => ({ x: px / 2 + ((x - y) * Math.SQRT1_2) * k, y: px / 2 + ((x + y - size) * Math.SQRT1_2) * k });
        g.setTransform(1, 0, 0, 1, 0, 0);
        const u = px / 100, dot = (x: number, y: number, r: number, fill: string, edge = "#10191c") => { const p = at(x, y); g.beginPath(); g.arc(p.x, p.y, r * u, 0, 7); g.fillStyle = fill; g.fill(); g.lineWidth = 0.9 * u; g.strokeStyle = edge; g.stroke(); };
        world!.sites.forEach((s, i) => {
          const [done, known] = m.si[i], kind = SITE_KEYS[s.kind];
          if (!known || kind === "camp" || (kind === "chest" && done)) return;
          if (kind === "beacon") {
            if (!done) { const p = at(s.x, s.y); g.beginPath(); g.arc(p.x, p.y, (3.4 + ((time * 0.9) % 1) * 5) * u, 0, 7); g.lineWidth = 0.9 * u; g.strokeStyle = `rgba(255,138,61,${1 - ((time * 0.9) % 1)})`; g.stroke(); }
            const p = at(s.x, s.y), r = 3.4 * u;
            g.beginPath(); g.moveTo(p.x, p.y - r * 1.35); g.lineTo(p.x + r, p.y); g.lineTo(p.x, p.y + r * 1.1); g.lineTo(p.x - r, p.y); g.closePath();
            g.fillStyle = done ? "#ff8a3d" : "#fff3dc"; g.fill(); g.lineWidth = 1.1 * u; g.strokeStyle = "#10191c"; g.stroke();
          } else if (kind === "hut") { const p = at(s.x, s.y), r = 2.6 * u; g.beginPath(); g.moveTo(p.x - r, p.y + r); g.lineTo(p.x - r, p.y - r * 0.2); g.lineTo(p.x, p.y - r * 1.3); g.lineTo(p.x + r, p.y - r * 0.2); g.lineTo(p.x + r, p.y + r); g.closePath(); g.fillStyle = done ? "#ffb066" : "#8a5a31"; g.fill(); g.lineWidth = 0.9 * u; g.strokeStyle = "#10191c"; g.stroke(); }
          else dot(s.x, s.y, 1.4, "#d9a94a");
        });
        for (const [, kind, x, y, , fuel] of m.st) if (BUILD_KEYS[kind] === "fire" || BUILD_KEYS[kind] === "oven") dot(x, y, 1.6, fuel ? "#ff8a3d" : "#5b5552");
        for (const [id, , , , , , , , down] of m.pl) { const q = people.get(id); if (q) dot(q.x, q.y, 2.3, down ? "#5b5552" : COLORS[names[id]?.color ?? 0], "#ffffff"); }
      },
    };
  })();

  // ---------- Bild für Bild ----------
  const track = (list: Map<number, Mover>, id: number, x: number, y: number, dir: number, act: number, dt: number, now: number, stride: number): Mover => {
    let q = list.get(id);
    if (!q || Math.hypot(q.x - x, q.y - y) > 4) list.set(id, (q = { x, y, dir, phase: 0, walk: 0, act, since: now, flash: 0, seen: now }));
    const d = Math.hypot(x - q.x, y - q.y), v = dt > 0 ? d / dt : 0;
    q.walk += (Math.min(1, v / 1.6) - q.walk) * Math.min(1, dt * 10);
    q.phase += d * stride;
    q.x = x; q.y = y; q.dir = turn(q.dir, dir, Math.min(1, dt * 14));
    if (q.act !== act) { q.act = act; q.since = now; }
    q.flash = Math.max(0, q.flash - dt * 6); q.seen = now;
    return q;
  };
  let before = performance.now(), fogAt = 0, width = 0, height = 0;
  const flames = (x: number, z: number, y: number, s: number, dt: number) => {
    // Sparsam: weniger, dafür größere Flammen
    const h = scene.height(x, z) + y, few = scene.lite ? 0.45 : 1, wide = scene.lite ? 1.3 : 1;
    for (let n = dt * 34 * s * few; n > 0; n--) if (Math.random() < n) {
      const w = Math.random() * 6.283, r = Math.random() * 0.24 * s, hot = Math.random();
      scene.puff(x + Math.cos(w) * r, h, z + Math.sin(w) * r, { vy: 1.1 + Math.random() * 0.9 * s, vx: 0.12, max: 0.45 + Math.random() * 0.35, size: (0.32 + Math.random() * 0.2) * s * wide, grow: -0.32 * s, r: 1, g: 0.38 + hot * 0.45, b: 0.08 + hot * 0.18, a: 0.75 });
    }
    if (Math.random() < dt * 5) scene.puff(x, h + 0.4, z, { vx: 0.4 + Math.random() * 0.5, vz: (Math.random() - 0.5) * 0.6, vy: 1.8, max: 1.6, size: 0.05, grow: 0.001, r: 1, g: 0.7, b: 0.25, a: 1 });
    if (Math.random() < dt * 2.4) scene.smoke(x, h + 0.9 * s, z, true);
  };

  function loop(now: number): void {
    requestAnimationFrame(loop);
    if (now - before < 11) return; // 120-Hz-Schirme: 60 Bilder reichen und halten das Gerät kühl
    const real = Math.max(0, (now - before) / 1000), dt = Math.min(0.1, real), sec = now / 1000;
    before = now;
    if (innerWidth !== width || innerHeight !== height) { width = innerWidth; height = innerHeight; scene.resize(); }
    pace(real);
    scene.beginFrame();
    const t = world && !demo ? play.advance(performance.now(), take) : null;
    a = play.a?.s ?? null;
    if (demo) drawDemo(dt, sec); else if (t !== null && world && a && b) draw(dt, now, sec, t);
    scene.render(dt);
    if (world && b && !demo) labels(b);
  }
  function drawDemo(dt: number, sec: number): void {
    const c = generateDemoCenter;
    scene.mood(0.78, 0.5, 0);
    scene.dist = 19;
    scene.target.x += (c.x - 4.5 + Math.sin(sec * 0.09) * 1.2 - scene.target.x) * 0.02; scene.target.z += (c.y + 3 + Math.cos(sec * 0.07) * 1.2 - scene.target.z) * 0.02;
    scene.thing("fire", c.x, c.y, 0);
    flames(c.x, c.y, 0.25, 1, dt);
    scene.fires([{ x: c.x, z: c.y, y: 1, power: 1 }]);
    scene.model("a1_depot", c.x + 2.4, c.y - 2.6, 0.5, 1.2);
    const list = lobby?.people.filter((p) => p.on) ?? [];
    list.forEach((p, i) => { const w = 0.9 + (i / Math.max(4, list.length)) * 6.283, x = c.x + Math.cos(w) * 1.7, z = c.y + Math.sin(w) * 1.7; scene.person(i, x, z, w + Math.PI, p.color, "idle", sec / 4 + i * 0.3, false); scene.ring(x, z, 0.42, COLORS[p.color]); });
  }
  const generateDemoCenter = { x: SIZES.klein.tiles / 2, y: SIZES.klein.tiles / 2 };

  function draw(dt: number, now: number, sec: number, t: number): void {
    const A = a!, B = b!, w = world!;
    // Tageszeit
    const dark = B.boss ? 1 : B.night ? 1 - smooth((B.clock - (DAY + NIGHT - 9)) / 9) * 0.6 : Math.max(smooth((B.clock - (DAY - 16)) / 16), 0.4 * (1 - smooth(B.clock / 9)) * (B.day > 1 ? 1 : 0));
    const dusk = B.boss ? 0 : Math.max(0, 1 - Math.abs(B.clock - (DAY - 9)) / 14, B.day > 1 ? 1 - B.clock / 14 : 0);
    storm += ((B.storm ? 1 : 0) - storm) * Math.min(1, dt * 0.8);
    scene.mood(dark, dusk, storm);

    // Kamera hält alle im Bild
    const up = B.pl.filter((p) => !p[8]), show = up.length ? up : B.pl;
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [, x, y] of show) { const u = x - y, v = x + y; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    if (show.length) {
      const u = (u0 + u1) / 2, v = (v0 + v1) / 2, k = Math.min(1, dt * 2.6);
      scene.target.x += ((u + v) / 2 - scene.target.x) * k; scene.target.z += ((v - u) / 2 + 0.6 - scene.target.z) * k;
      const need = Math.max(17, 12 + (u1 - u0) * Math.SQRT1_2 * 1.15 / Math.max(1, scene.camera.aspect / 1.4), 12 + (v1 - v0) * Math.SQRT1_2 * 1.75, B.boss > 1 ? 27 : B.boss ? 25 : 0);
      scene.dist += (need - scene.dist) * Math.min(1, dt * 1.4);
    }

    // Nebel über Unentdecktem
    if (now - fogAt > 90) {
      const s = w.size, see = (cx: number, cy: number, r: number) => { for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(s - 1, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(s - 1, cx + r); x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r) vis[y * s + x] = 1; };
      vis.fill(0);
      for (const [, x, y, , , , , , down] of B.pl) see(x, y, down ? 3 : B.sight);
      B.si.forEach((q, i) => { if (q[0] && w.sites[i].kind === 1) see(w.sites[i].x, w.sites[i].y, 7); });
      scene.updateFog(vis, explored, fogAt ? (now - fogAt) / 1000 : 0.1);
      fogAt = now;
    }

    // Mitspieler
    for (const p of B.pl) {
      const o = A.pl.find((q) => q[0] === p[0]) ?? p, far = Math.hypot(o[1] - p[1], o[2] - p[2]) > 3, x = far ? p[1] : mix(o[1], p[1], t), y = far ? p[2] : mix(o[2], p[2], t);
      const q = track(people, p[0], x, y, p[3], p[7], dt, now, 0.42), color = names[p[0]]?.color ?? 0, act = p[7];
      const clip = act ? CLIPS[act] : q.walk > 0.25 ? "walk" : "idle";
      scene.person(p[0], x, y, q.dir, color, clip, act === 5 ? sec * 1.6 : act ? (now - q.since) / 500 : q.walk > 0.25 ? q.phase : sec / 4 + p[0] * 0.3, p[8] > 0);
      scene.ring(x, y, 0.46, q.flash > 0.4 ? "#ffffff" : COLORS[color]);
      if (p[8] && p[9] > 0) scene.bar(x, 1.2, y, 1.2, p[9], 2);
      if (q.walk > 0.4) { scene.tread(x, y, 0.75, 9); if (Math.random() < dt * 5) scene.puff(x, scene.height(x, y) + 0.08, y, { vy: 0.7, max: 0.4, size: 0.12, r: 0.95, g: 0.97, b: 1, a: 0.6 }); }
      if (dark > 0.5 && Math.random() < dt * 0.6) scene.puff(x, scene.height(x, y) + 1.25, y, { vy: 0.2, vx: 0.15, max: 1.1, size: 0.1, grow: 0.16, a: 0.28 });
    }
    if (B.k % 10 === 0) scene.wearChanged();
    // Tiere
    for (const p of B.be) {
      if (BEAST_KEYS[p[1]] === "dragon") { dragon(A.be.find((q) => q[0] === p[0]) ?? p, p, t, dt, now, sec); continue; }
      const o = A.be.find((q) => q[0] === p[0]) ?? p, x = mix(o[2], p[2], t), y = mix(o[3], p[3], t), kind = BEAST_KEYS[p[1]], boss = kind === "boss";
      const q = track(beasts, p[0], x, y, p[4], p[6], dt, now, kind === "bear" ? 3.6 : boss ? 2.2 : kind === "hare" ? 9 : 5.2), bite = p[6] === 1 ? Math.min(1, (now - q.since) / 450) : 0;
      scene.beast(kind, x, y, q.dir, q.phase + (q.walk < 0.05 ? sec * 0.8 : 0), q.walk, bite, q.flash * 0.75, boss ? 1.75 : 1.12);
      if (p[5] < 1 && !boss) scene.bar(x, kind === "bear" ? 1.9 : 1.25, y, kind === "bear" ? 1.4 : 0.9, p[5], 1);
      if (p[6] === 2 && Math.random() < dt * 30) scene.puff(x, scene.height(x, y) + 0.2, y, { vy: 1, max: 0.6, size: 0.3, r: 0.95, g: 0.97, b: 1, a: 0.7 });
    }
    for (const list of [people, beasts]) for (const [id, q] of list) if (now - q.seen > 1500) list.delete(id);
    marks = marks.filter((m) => (m.t += dt) < m.dur + 0.3);
    for (const m of marks) scene.warn(m.x, m.y, m.r, Math.min(1, m.t / m.dur));
    if (flyby) {
      // Vorbote: einmal quer über das Bild
      flyby.t += dt; const f = flyby.t / 4.5, g = (f - 0.5) * 44;
      if (f > 1) flyby = null; else scene.beast("dragon", flyby.x + g * 0.94, flyby.y + g * 0.34, 0.347, sec * 5.5, 1, 0, 0, 1.15, 6);
    }

    // Bauten und Orte
    const lights: { x: number; z: number; y: number; power: number }[] = [];
    let close = 0;
    const inSight = (x: number, y: number) => scene.inView(x, y, 0.25);
    const walls = new Set(B.st.filter((s) => BUILD_KEYS[s[1]] === "wall").map((s) => `${Math.floor(s[2])},${Math.floor(s[3])}`));
    for (const [, k, x, y, hp, fuel] of B.st) {
      const kind = BUILD_KEYS[k];
      if (kind === "fire") {
        const s = fuel > 0 ? 0.55 + Math.min(1, fuel / 90) * 0.5 : 0;
        lights.push({ x, z: y, y: 1.1, power: s });
        if (!inSight(x, y)) continue;
        scene.thing("fire", x, y, x);
        if (s) { flames(x, y, 0.25, s, dt); close = Math.max(close, s); if (fuel < 25) scene.bar(x, 1.5, y, 0.9, fuel / 25, 2); }
      } else if (kind === "oven") {
        const s = fuel > 0 ? 0.6 + Math.min(1, fuel / 90) * 0.4 : 0;
        lights.push({ x: x + 0.9, z: y + 0.9, y: 0.9, power: s * 0.8 });
        if (!inSight(x, y)) continue;
        scene.thing("oven", x, y, 0, 1.3);
        if (s) { flames(x + 0.53, y + 0.53, 0.32, 0.34, dt); close = Math.max(close, s * 0.8); if (Math.random() < dt * 4) scene.smoke(x - 0.2, scene.height(x, y) + 1.75, y - 0.26, true); if (fuel < 25) scene.bar(x, 2.2, y, 0.9, fuel / 25, 2); }
        if (hp < 1) scene.bar(x, 2.5, y, 1, hp, 0);
      } else if (inSight(x, y)) {
        if (kind === "tower") scene.model("tower", x, y, 0);
        else if (kind === "spikes" || kind === "mud") scene.thing(kind, x, y, 0);
        else {
          scene.model("w1_post", x, y, 0, 0.72);
          const i = Math.floor(x), j = Math.floor(y);
          if (walls.has(`${i + 1},${j}`)) scene.model("w1_wall", x + 0.5, y, 0, 0.95, 1);
          if (walls.has(`${i},${j + 1}`)) scene.model("w1_wall", x, y + 0.5, Math.PI / 2, 0.95, 1);
        }
        if (hp < 1) scene.bar(x, kind === "tower" ? 4.2 : 1.7, y, 1, hp, 0);
      }
    }
    w.sites.forEach((s, i) => {
      const [done, , progress] = B.si[i], kind = SITE_KEYS[s.kind];
      if (kind === "camp") { if (inSight(s.x, s.y)) scene.model("a1_depot", s.x + 3.1, s.y - 2.2, 0.5, 1.1); return; }
      if (kind === "beacon" && done) lights.push({ x: s.x, z: s.y, y: 3.6, power: 2 });
      if (kind === "hut" && done) lights.push({ x: s.x + 1.2, z: s.y + 1.4, y: 1, power: 0.5 });
      if (!explored[Math.floor(s.y) * w.size + Math.floor(s.x)] || !inSight(s.x, s.y)) return;
      if (kind === "beacon") { scene.thing("beacon", s.x, s.y, i); if (done || progress > 0) flames(s.x, s.y, 1.75, done ? 1.7 : 0.3 + progress * 0.7, dt); if (progress > 0 && !done) scene.bar(s.x, 3, s.y, 1.8, progress, 2); }
      else if (kind === "hut") { scene.model(i % 2 ? "a1_house" : "a1_house2", s.x, s.y, 0, 1.15); if (done && Math.random() < dt * 2) scene.smoke(s.x, scene.height(s.x, s.y) + 1.9, s.y); }
      else scene.thing(done ? "chestOpen" : "chest", s.x, s.y, Math.PI / 4 + (i % 3) * 0.3);
    });
    scene.clay();
    scene.fires(lights);
    audio.ambience(0.12 + dark * 0.12 + storm * 0.7, close * 0.8);
    if (now - chartAt > (scene.lite ? 400 : 120)) { chartAt = now; chart.draw(B, sec); }
  }
  let storm = 0, chartAt = 0;
  function dragon(o: StateMsg["be"][number], p: StateMsg["be"][number], t: number, dt: number, now: number, sec: number): void {
    const x = mix(o[2], p[2], t), y = mix(o[3], p[3], t), air = Math.max(0, mix(o[7], p[7], t)), breath = p[6] === 3, q = track(beasts, p[0], x, y, p[4], p[6], dt, now, 1.6), up = smooth(air * 1.6);
    const bite = p[6] === 1 ? Math.min(1, (now - q.since) / 700) : breath ? 0.5 * Math.min(1, (now - q.since) / 450) : 0, lift = air * 4.4 + (air > 0.5 ? Math.sin(sec * 5.5 - 0.8) * 0.18 : 0), S = 1.15;
    scene.beast("dragon", x, y, q.dir, up > 0.02 ? sec * (p[7] < 1 ? 9 : 5.5) : sec * 1.2 + q.phase, up, bite, q.flash * 0.6, S, lift);
    // Frost aus dem Maul: am Boden als Strahl, sonst als kalter Hauch
    const cx = Math.cos(q.dir), cz = Math.sin(q.dir), bend = -0.55 * up - (bite > 0 ? 0.8 * Math.sin(bite * Math.PI) * (1 - 0.6 * up) : 0), ahead = (0.8 + 1.4 * Math.cos(bend) - 1.35 * Math.sin(bend)) * S, mx = x + cx * ahead, mz = y + cz * ahead, my = scene.height(x, y) + (2 + 1.4 * Math.sin(bend) + 1.35 * Math.cos(bend)) * S + lift, power = breath ? smooth((now - q.since) / 1000) : 0;
    for (let n = dt * (breath ? 20 + power * 90 : 5) * (scene.lite ? 0.5 : 1); n > 0; n--) if (Math.random() < n) { const v = breath ? 3 + power * 9 : 0.6, w = q.dir + (Math.random() - 0.5) * (breath ? 0.35 : 1); scene.puff(mx, my, mz, { vx: Math.cos(w) * v, vz: Math.sin(w) * v, vy: breath ? -2.6 * power : -0.2, max: breath ? 0.75 : 0.9, size: 0.16, grow: breath ? 1.1 : 0.25, r: 0.66, g: 0.88, b: 1, a: breath ? 0.6 : 0.3 }); }
  }

  // ---------- Namen und Wegweiser ----------
  const pool = (box: HTMLElement, cls: string) => { const els: HTMLElement[] = []; let n = 0; return { begin() { n = 0; }, next() { let e = els[n]; if (!e) { e = document.createElement("div"); e.className = cls; box.append(e); els.push(e); } n++; e.hidden = false; return e; }, end() { for (let i = n; i < els.length; i++) els[i].hidden = true; } }; };
  const tags = pool($("#tags"), "tag"), arrows = pool($("#arrows"), "arrow");
  function labels(m: StateMsg): void {
    tags.begin(); arrows.begin();
    const W = innerWidth, H = innerHeight, edge = (x: number, z: number, html: string, color: string) => {
      const p = scene.screen(x, 1, z), mx = W * 0.07, my = H * 0.13;
      if (p.x > mx * 0.6 && p.x < W - mx * 0.6 && p.y > my * 0.6 && p.y < H - my * 0.6) return;
      const c = { x: W / 2, y: H / 2 }, dx = p.x - c.x, dy = p.y - c.y, k = Math.min((W / 2 - mx) / Math.abs(dx || 1), (H / 2 - my * 1.35) / Math.abs(dy || 1)), e = arrows.next();
      let ax = c.x + dx * k;
      const ay = c.y + dy * k;
      if (ax > W - H * 0.42 && ay > H * 0.58) ax = W - H * 0.45; // nicht hinter der Karte verschwinden
      e.style.transform = `translate(${ax}px, ${ay}px)`; e.style.setProperty("--c", color); e.style.setProperty("--w", Math.atan2(dy, dx) + "rad");
      if (e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = `<i></i>${html}`; }
    };
    for (const p of m.pl) {
      const q = people.get(p[0]), who = names[p[0]];
      if (!q || !who) continue;
      const s = scene.screen(q.x, p[8] ? 0.9 : 1.75, q.y), e = tags.next(), text = p[8] ? `${who.name}: Hilfe!` : who.name;
      e.style.transform = `translate(${s.x}px, ${s.y}px)`; e.style.setProperty("--c", COLORS[who.color]);
      e.classList.toggle("down", !!p[8]);
      if (e.textContent !== text) e.textContent = text;
      if (p[8]) edge(q.x, q.y, esc(who.name), "#ef5a4c");
    }
    m.si.forEach(([done, known], i) => { const s = world!.sites[i]; if (s.kind === 1 && known && !done) edge(s.x, s.y, FLAME, "#ff8a3d"); });
    tags.end(); arrows.end();
  }
  (window as any).glut = { scene, pace, get s() { return b; } };
}
