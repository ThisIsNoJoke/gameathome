// client/main.ts — Ablauf im Browser: Startseite, Lobby, Steuerung, Anzeige
import {
  AGE_INFO, AGE_NAMES, BOT_LEVELS, LANDS, PACES, unitName, BRANCHES, BUILD_TABS, CASTLE_NAMES, AURAS, HERO_REACH, PEACE, POWERS, heroCost, heroesOf, type Hero, RAVE_SECONDS, SHOT, SPARTAN, buildCost, buyGold, FACTIONS, GATE_NAMES, PATHS, pathsFor, sellGold, techCost, modsOf, TOWER_NAMES, TRADE_LOT, trainsOf, unitAge, unitCost, wallLine, wallRing, WALL_NAMES, BUILDINGS, NODES, SHOUTS, TEAM_COLORS, TECHS, UNITS, WONDER_SECONDS, TICK_RATE,
  type BuildingType, type Cost, type PathId, type TechType, type UnitType,
} from "../defs";
import type { LobbyMsg, SnapMsg, StartMsg, TvMsg } from "../host";
import type { FightMsg } from "../battle";
import type { Command } from "../sim";
import { isMuted, play, toggleMute, unlock, type Sound, blackout, hush, silentNight, techno, warcry } from "./audio";
import { NEON } from "./rave";
import { loadPack } from "./assets";
import { Eyes } from "./eyes";
import { local, online, roomCode, type Link } from "./net";
import { HEROIC, SPARTA, Scene } from "./scene";
import { State, type VBuilding, type VUnit } from "./state";
import { Television } from "./tv";

const $ = (id: string) => document.getElementById(id)!;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const params = new URLSearchParams(location.search);
const canvas = $("view") as HTMLCanvasElement;
const hud = $("hud"), panel = $("panel"), screen = $("screen"), pop = $("pop"), feed = $("feed");

const scene = new Scene(canvas);
const tv = new Television($("tv"));
const S = new State();
/** Ich-Perspektive auf dem Fernseher */
const eyes = new Eyes(scene, S, tv, canvas);
let link: Link | null = null;
let mode: "menu" | "lobby" | "game" | "tv" = "menu";
let demo = false;
let watching = params.get("watch") === "1";
let room = (params.get("room") ?? "").toUpperCase().slice(0, 4);
let name = "";
try { name = localStorage.getItem("wr-name") ?? ""; } catch { /* egal */ }
let lobby: LobbyMsg | null = null;
let joinUrl = "";
let onlineOk = true;
let lobbyErr = "";
let icons: Record<string, string> = {};
let iconTeam = -1;
let ended = false;
let hasServer = false;

const sel = new Set<number>();
let selB = 0;
let placing: { t: BuildingType; x: number; y: number; /** Ende der Mauerlinie */ x2: number; y2: number } | null = null;
let tab = 0;
/** Platz in der Lobby, dessen Fraktion gerade gewählt wird */
let choosing = -1;
const holding = new Set<number>();
const fac = () => S.players[S.you]?.faction ?? 0;
const mods = () => modsOf(fac(), S.me.path);
let askDelete = false;

const send = (cmd: Command) => { if (partying(S.you) && cmd.c !== "resign") shrug(); else { link?.send({ t: "cmd", cmd }); if (spartans(S.you) && (cmd.c === "move" || cmd.c === "target")) roar(0.8, true); } };

// ---------- Modellpakete ----------
const phone = matchMedia("(pointer: coarse)").matches;
const sharp = () => Math.min(phone ? 2 : 8, scene.renderer.capabilities.getMaxAnisotropy());
const packs = new Map<number, Promise<void>>();
/** Lädt das Paket einer Fraktion. Bis es da ist, zeigt die Szene ein anderes Volk */
function ensure(f: number, progress?: (p: number) => void): Promise<void> {
  let p = packs.get(f);
  if (!p) {
    p = loadPack("world/", `f${f}`, phone, sharp(), progress).then((q) => { scene.addPack(f, q); if (mode === "game" && !demo && f === fac()) { iconKey = ""; makeIcons(S.me.age); } });
    p.catch((e) => { console.error(e); packs.delete(f); });
    packs.set(f, p);
  }
  return p;
}

/** Kleines Zusatzpaket für Leonidas. Lädt still, sobald er am Start ist */
function hoplites(players: { name: string; faction: number }[]): void {
  if (packs.has(SPARTA) || !players.some((p) => SPARTAN(p.name, p.faction))) return;
  const p = loadPack("world/", "sparta", phone, sharp()).then((q) => scene.addPack(SPARTA, q));
  p.catch((e) => { console.error(e); packs.delete(SPARTA); }); packs.set(SPARTA, p);
}
/** Helden der beteiligten Völker und die Familie, je rund ein MB */
function legends(players: { faction: number }[]): void {
  for (const k of new Set([6, ...players.map((p) => p.faction)])) {
    const id = HEROIC + k;
    if (packs.has(id)) continue;
    const p = loadPack("world/", k === 6 ? "hx" : `h${k}`, phone, sharp()).then((q) => { scene.addPack(id, q); if (mode === "game" && !demo) { iconKey = ""; makeIcons(S.me.age); if (screen.querySelector(".hero")) drawHeroes(); } });
    p.catch((e) => { console.error(e); packs.delete(id); }); packs.set(id, p);
  }
}

function noTv(): void { eyes.close(); tv.close(); }

// ---------- Startseite ----------
function menu(): void {
  mode = "menu"; hud.hidden = true; pop.hidden = true; lobby = null; noTv();
  screen.innerHTML = `<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${esc(name)}"></label>
    ${hasServer && room ? `<button class="cta" data-a="join">Raum ${esc(room)} beitreten</button>` : ""}
    ${hasServer ? `<button class="${room ? "plain" : "cta"}" data-a="create">Neue Runde mit anderen</button>` : ""}
    <button class="${hasServer ? "plain" : "cta"}" data-a="solo">Gegen Computer spielen</button>
    ${hasServer ? `<div class="rooms" id="rooms"></div>` : ""}
    <p class="credit">Modelle und Texturen: <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">Wildfire Games</a> (0 A.D.), <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, bearbeitet</p>
  </div>`;
  if (hasServer) refreshRooms();
}
async function refreshRooms(): Promise<void> {
  try {
    const games = (await (await fetch("/api/games")).json()) as { id: string; rooms: { code: string; players: string[]; running: boolean }[] }[];
    const list = games.find((g) => g.id === "winterreich")?.rooms.filter((r) => r.players.length && r.code !== room) ?? [];
    const el = document.getElementById("rooms");
    if (el) el.innerHTML = list.map((r) => `<button class="plain" data-a="open:${r.code}">${r.running ? "Zuschauen bei" : "Mitspielen bei"} ${esc(r.players.slice(0, 3).join(", "))}</button>`).join("");
  } catch { /* Server kurz weg */ }
  if (mode === "menu") setTimeout(refreshRooms, 3000);
}
function readName(): void {
  const i = document.getElementById("name") as HTMLInputElement | null;
  if (i) name = i.value.trim().slice(0, 14);
  try { localStorage.setItem("wr-name", name); } catch { /* egal */ }
}

/** Volk in der Kulisse, jedes Mal ein anderes */
let home = (Math.random() * FACTIONS.length) | 0;
function backdrop(): void {
  // Lebende Kulisse: zwei Computer spielen im Hintergrund
  demo = true;
  link = local("", true, receive);
  const h = link.host!;
  h.seats = [0, 1].map((i) => ({ pid: null, name: "", color: i * 2, team: i, bot: 5 as const, faction: home, on: true, offAt: 0 }));
  h.start(4242);
  for (let i = 0; i < 1900; i++) { for (const b of h.bots) b.step(); h.game!.step(); }
  h.game!.events = []; h.game!.gone = [];
  h.clients.forEach((c) => { c.known.clear(); });
  (h as unknown as { sync(c: unknown): void }).sync(h.clients.get("me"));
  scene.u.uFogOn.value = 0;
}

function connect(l: () => Link): void { link?.close(); demo = false; ended = false; link = l(); }
function joinRoom(code: string, watch = false): void {
  readName(); room = code; watching = watch;
  try { history.replaceState(null, "", `?room=${code}${watch ? "&watch=1" : ""}`); } catch { /* egal */ }
  connect(() => online(code, name, watch, receive, (ok) => { onlineOk = ok; if (!ok) say("Verbindung weg, versuche es neu …", "alarm"); else if (mode === "game") say("Wieder verbunden", "good"); }));
  fetch("/api/info").then((r) => r.json()).then((i: { advertisedHost: string }) => {
    const lan = /^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);
    joinUrl = `${location.protocol}//${lan ? i.advertisedHost : location.host}/g/winterreich/?room=${code}`;
    if (mode === "lobby") drawLobby();
  }).catch(() => {});
}
function solo(): void {
  readName();
  watching = false;
  connect(() => local(name || "Spieler 1", false, receive));
  link!.send({ t: "bot+" });
}

// ---------- Lobby ----------
declare const qrcode: undefined | ((v: number, l: string) => { addData(s: string): void; make(): void; createSvgTag(o: { scalable: boolean; margin: number }): string });
function drawLobby(): void {
  const l = lobby;
  if (!l || demo) return;
  for (const q of l.seats) void ensure(q.faction).catch(() => {});
  mode = "lobby"; hud.hidden = true; pop.hidden = true; noTv();
  let qr = "";
  if (!link!.local && joinUrl && typeof qrcode === "function") { const q = qrcode(0, "M"); q.addData(joinUrl); q.make(); qr = q.createSvgTag({ scalable: true, margin: 0 }); }
  const teams = l.seats.some((s, i) => l.seats.some((q, j) => j !== i && q.team === s.team));
  const seat = (s: LobbyMsg["seats"][number], i: number) => {
    const mine = i === l.you;
    return `<li class="${s.on ? "" : "off"}"><button class="sw" style="background:${TEAM_COLORS[s.color]}" ${mine ? `data-a="color" aria-label="Farbe wechseln"` : "disabled"}></button>
      <button class="nm" ${mine || (l.boss && s.bot) ? `data-a="fac:${i}"` : "disabled"}>${esc(s.name)}${mine ? " (du)" : ""}<small>${FACTIONS[s.faction].name}</small></button>
      ${s.bot ? `<button class="t" ${l.boss ? `data-a="bot:${i}"` : "disabled"}>${BOT_LEVELS[s.bot]}</button>` : ""}
      <button class="t" ${l.boss ? `data-a="team:${i}"` : mine ? `data-a="myteam"` : "disabled"}>Team ${s.team + 1}</button>
      ${l.boss && !mine ? `<button class="t" data-a="kick:${i}" aria-label="${esc(s.name)} entfernen">✕</button>` : ""}</li>`;
  };
  if (choosing >= 0 && l.seats[choosing]) { drawFactions(l.seats[choosing]); return; }
  const f = FACTIONS[l.seats[l.you]?.faction ?? -1];
  screen.innerHTML = `<div class="card ${link!.local ? "one" : ""}"><h2>${link!.local ? "Gegen Computer" : "Wer spielt mit?"}</h2>
    <div><ul class="seats">${l.seats.map(seat).join("")}</ul>
      ${f ? `<button class="mine" data-a="fac:${l.you}"><b>${f.name}</b>${traits(f)}<u>Fraktion wechseln</u></button>` : ""}
      <div class="acts">${l.seats.length < 6 && l.boss ? `<button class="plain" data-a="bot+">Computer hinzufügen</button>` : ""}<button class="plain" ${l.boss ? `data-a="pace"` : "disabled"}>Tempo: ${PACES[l.pace].name}<small>${PACES[l.pace].info}</small></button><button class="plain" ${l.boss ? `data-a="land"` : "disabled"}>Karte: ${LANDS[l.land].name}<small>${LANDS[l.land].info}</small></button></div>
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${l.boss ? `<button class="cta" data-a="start">Spiel starten</button>` : ""}</div>
      ${lobbyErr ? `<p class="err">${esc(lobbyErr)}</p>` : ""}
      <p class="hint">${l.boss ? (teams ? "Gleiche Teamnummer heißt: ihr spielt zusammen." : l.seats.some((q) => q.bot) ? "Tippe auf die Stärke oder „Team“, um es zu ändern." : "Mit gleicher Teamnummer spielt ihr zusammen.") : l.you < 0 ? "Dieser Bildschirm schaut zu." : "Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${link!.local ? "" : `<div class="join"><div class="qr">${qr}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${esc(joinUrl.replace(/^https?:\/\//, ""))}</b></div>
      ${watching ? "" : `<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>`}</div>`}
  </div>`;
  lobbyErr = "";
}

const traits = (f: (typeof FACTIONS)[number]) => f.good.map((t) => `<span class="plus">${t}</span>`).join("") + f.bad.map((t) => `<span class="minus">${t}</span>`).join("");
function drawFactions(s: LobbyMsg["seats"][number]): void {
  screen.innerHTML = `<div class="card one wide"><h2>Fraktion für ${esc(s.name)}</h2><div class="factions">${FACTIONS.map((f, i) => `<button class="faction ${i === s.faction ? "on" : ""}" data-a="setfac:${i}">
    <img src="world/face${i}.webp" alt=""><span><b>${f.name}</b><em>${f.motto}</em>${traits(f)}<span class="own">Eigener Weg: ${PATHS[f.own].name}</span></span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="setfac:">Zurück</button></div></div>`;
}
/** Aufstieg: erst die Richtung wählen, dann entwickelt sich das Rathaus weiter */
function drawWays(): void {
  const age = S.me.age + 1, c = techNext("age");
  if (!c) return;
  screen.innerHTML = `<div class="card one wide ways"><h2>Auf in die ${AGE_NAMES[age]}</h2><p class="hint" style="margin:0">Neu: ${AGE_INFO[age]}. In welche Richtung soll sich dein Volk entwickeln?</p>
    <div class="factions">${pathsFor(age, fac()).map((w) => `<button class="faction ${PATHS[w].way}" data-a="way:${w}"><span><em>${PATHS[w].way === "own" ? `Eigener Weg der ${FACTIONS[fac()].name}` : BRANCHES[PATHS[w].way]}</em><b>${PATHS[w].name}</b>${PATHS[w].info}</span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`;
}

/** Heldenwahl: Geschichte und Familie */
function drawHeroes(): void {
  while (iconJobs.length) iconJobs.shift()!();
  const l = heroesOf(fac()), alive = myHero();
  const card = (h: Hero, n: number) => {
    const c = heroCost(h), lock = S.me.age < h.age, here = alive?.tier === n;
    return `<button class="faction hero ${lock || here ? "locked" : ""}" data-a="hail:${n}"><img src="${icons[`hero${n + 1}`] ?? ""}" alt=""><span><b>${h.name}</b><em>${h.title}</em><i>${AURAS[h.aura].info}</i><i><strong>${h.call}:</strong> ${POWERS[h.power].info}</i><small>${here ? "Führt gerade deine Truppen" : lock ? `Ab der ${AGE_NAMES[h.age]}` : price(c)}</small></span></button>`;
  };
  screen.innerHTML = `<div class="card one wide ways"><h2>Wer soll euch führen?</h2><p class="hint" style="margin:0">Es gibt immer nur einen Helden. ${alive ? "Ein neuer löst den alten ab." : S.me.heroIn ? `Bereit in ${S.me.heroIn} Sekunden.` : "Fällt er, kannst du nach einer Minute den nächsten rufen."}</p>
    <h3 class="kin">Aus der Geschichte</h3><div class="factions">${l.slice(0, 3).map(card).join("")}</div>
    <h3 class="kin">Aus der Familie</h3><div class="factions">${l.slice(3).map((h, k) => card(h, k + 3)).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`;
}
const myHero = (): VUnit | undefined => { for (const u of S.units.values()) if (u.tier >= 0 && mineU(u)) return u; };

// ---------- Nachrichten ----------
function receive(m: Record<string, unknown> & { t: string }): void {
  switch (m.t) {
    case "lobby":
      lobby = m as unknown as LobbyMsg;
      if (!demo && lobby.phase === "lobby") { ended = false; if (lobby.you < 0) choosing = -1; drawLobby(); }
      break;
    case "err": lobbyErr = String(m.msg); drawLobby(); break;
    case "start": begin(m as unknown as StartMsg); break;
    case "s": snap(m as unknown as SnapMsg); break;
    case "tv": television(m as unknown as TvMsg); break;
    case "fp":
      if (mode !== "tv" || ended || !S.players.length) break;
      if (eyes.show(m as unknown as FightMsg)) ramparts();
      for (const v of (m as unknown as FightMsg).v) if (!eyes.event(v)) event(v);
      break;
  }
}

function begin(m: StartMsg): void {
  S.start(m);
  scene.loadMap(m.size, m.terrain, m.starts, m.nodes, m.seed);
  sel.clear(); selB = 0; placing = null; ended = false; choosing = -1; holding.clear(); parts = []; feed.innerHTML = ""; goalDone.clear(); goalHidden = false; soldiersMade = false;
  const st = m.starts[Math.max(0, m.you)];
  scene.target.set(st.x + (m.size / 2 - st.x) * 0.08, 0, st.y + (m.size / 2 - st.y) * 0.08);
  scene.dist = demo ? 23 : canvas.clientHeight > canvas.clientWidth ? 29 : 25;
  if (demo) return;
  scene.u.uFogOn.value = m.you >= 0 ? 1 : 0;
  mode = "game"; screen.innerHTML = ""; hud.hidden = false;
  for (const p of m.players) void ensure(p.faction).catch(() => {});
  squad = []; groups = []; partied = false; sober(); hoplites(m.players); if (!demo) legends(m.players);
  const team = m.players[Math.max(0, m.you)].color;
  iconTeam = team;
  makeIcons(1);
  noTv();
  play("tune");
  lastPanel = lastQuick = lastRes = "";
}

/** Fernseher und Zuschauer: Eckdaten und Karte statt 3D-Ansicht */
function television(m: TvMsg): void {
  S.you = -1; S.players = m.players; S.stats = m.pl; S.tick = m.k; hoplites(m.players); legends(m.players);
  for (const p of m.players) void ensure(p.faction).catch(() => {});
  if (mode !== "tv") { mode = "tv"; ended = false; screen.innerHTML = ""; hud.hidden = pop.hidden = true; tv.open(); play("tune"); }
  tv.show(m);
  if (!m.fight) eyes.close();
  for (const v of m.v) event(v);
}

/** Bilder für Knöpfe passend zum Zeitalter */
let iconKey = "", iconJobs: (() => void)[] = [];
function makeIcons(age: number): void {
  const k = [iconTeam, fac(), scene.hasPack(fac()), age, S.me.walls, S.me.towers, S.me.castles].join(":");
  if (k === iconKey) return;
  iconKey = k;
  const out: Record<string, string> = {};
  iconJobs = scene.portraits(iconTeam, age, fac(), S.me, out);
  iconJobs.push(() => { icons = out; lastPanel = lastQuick = lastRes = "neu"; });
  // Während der Partie nach und nach, sonst stockt das Bild beim Aufstieg
  if (Object.keys(icons).length && mode === "game" && S.tick > 20) return;
  while (iconJobs.length) iconJobs.shift()!();
  lastPanel = lastQuick = lastRes = "neu";
}

/** Was mit diesem Schnappschuss verschwindet, für Sturz und Einsturz */
let lost: { units: VUnit[]; buildings: VBuilding[] } = { units: [], buildings: [] };
const nearest = <T extends { x: number; y: number }>(l: T[], x: number, y: number): T | undefined => { let best: T | undefined, bd = 1.2; for (const q of l) { const d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; best = q; } } return best; };
function snap(m: SnapMsg): void {
  lost = { units: [], buildings: [] };
  for (const id of m.r) { const u = S.units.get(id), b = S.buildings.get(id); if (u) lost.units.push(u); else if (b) lost.buildings.push(b); }
  S.apply(m, performance.now());
  if (m.me && mode === "game" && !demo) makeIcons(S.me.age);
  if (m.r.length || m.e.some((a) => a[1] === 1)) ramparts();
  for (const id of m.n) {
    const n = scene.removeNode(id);
    if (n) { S.nodeAt.delete(n.y * S.size + n.x); if (n.t === 0 && seen(n.x, n.y)) scene.burst(n.x + 0.5, n.y + 0.5, 10, [0.95, 0.97, 1], 0.9); }
  }
  for (const v of m.v) event(v);
  for (const id of sel) { const u = S.units.get(id); if (!u) sel.delete(id); }
  if (selB && !S.buildings.has(selB)) selB = 0;
}
const seen = (x: number, y: number) => S.all || S.vis[(y | 0) * S.size + (x | 0)] === 1;
const loud = (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - scene.target.x, y - scene.target.z) / (scene.dist * 0.9)) * Math.min(1, 26 / scene.dist);
const at = (s: Sound, x: number, y: number) => { if (!demo) play(s, loud(x, y)); };

let pings: { x: number; y: number; t: number; color: string }[] = [];

function event(v: (string | number)[]): void {
  const [k, a, b, c, d, e, f] = v as [string, never, never, never, never, never, never];
  switch (k) {
    case "shot": scene.shoot(a, b, c, d, e, f, Number(e) & SHOT.stone ? 1.2 : S.buildingAt(a, b) ? 2.6 : 0.7); at(Number(e) & SHOT.stone ? "boom" : "arrow", a, b); break;
    case "fire": scene.blaze(b, c, d, e); break;
    case "power": if (!demo) powerShow(Number(a), Number(b), Number(c), String(d) as Hero["power"], Number(e), String(f)); break;
    case "heal": if (seen(b, c)) for (let i = 0; i < 4; i++) scene.puff(Number(b) + (Math.random() - 0.5) * 0.6, scene.height(b, c) + 0.5, Number(c) + (Math.random() - 0.5) * 0.6, { vy: 0.7, grow: -0.05, max: 0.9, size: 0.13, r: 0.55, g: 1, b: 0.55, a: 0.85 }); break;
    case "die": { scene.burst(b, c, 8, [0.95, 0.97, 1], 0.8); at("die", b, c); const u = nearest(lost.units, b, c); if (u) { scene.spartan = spartans(u.o) ? 1 : 0; scene.hero = u.tier >= 0 ? scene.heroModel(S.players[u.o].faction, u.tier) : ""; scene.fell(u.t, S.stats[u.o]?.[0] ?? 1, S.players[u.o].faction, u.x, u.y, u.dir, S.players[u.o].color, u.id); scene.spartan = 0; scene.hero = ""; } break; }
    case "fall": { const q = nearest(lost.buildings, b, c); if (q) scene.collapse(q.t, q.age, q.id, q.lvl, S.players[q.o].faction, q.x, q.y, S.players[q.o].color); } for (let i = 0; i < (Number(d) > 1 ? 4 : 1); i++) scene.burst(Number(b) + (Math.random() - 0.5) * Number(d), Number(c) + (Math.random() - 0.5) * Number(d), 14, i % 2 ? [0.5, 0.4, 0.33] : [0.9, 0.93, 1], 2, 0.8); scene.shake = Math.max(scene.shake, 0.25 * loud(b, c)); at("fall", b, c); break;
    case "sleigh": scene.fly(c); if (!demo && !partying(S.you)) { say("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.", "good"); play("sleigh"); pings.push({ x: a, y: b, t: scene.time, color: "#ffd05a" }); } break;
  }
  if (demo) return;
  switch (k) {
    case "alarm": if (Number(c) && loud(a, b) > 0.25) break; say(Number(c) ? "Deine Truppen kämpfen!" : "Du wirst angegriffen!", "alarm", { x: a, y: b }); play("alarm"); navigator.vibrate?.(80); pings.push({ x: a, y: b, t: scene.time, color: "#ff5a4d" }); break;
    case "warn": say(String(a), ""); play("warn"); break;
    case "hero": { const h = heroesOf(S.players[a].faction)[b]; say(Number(a) === S.you ? `${h.name} führt jetzt deine Truppen` : `${S.players[a].name} ruft ${h.name}, ${h.title}`, "good"); if (Number(a) === S.you || seen(c, d)) { play("horn"); scene.burst(c, d, 30, [1, 0.82, 0.35], 2, 1); } break; }
    case "truce": {
      say(Number(a) === S.you ? `Weltfrieden! Die ${["", "erste", "zweite", "dritte"][Number(d)]} Adventskerze brennt.` : `${S.players[a].name} schenkt der Welt Frieden. Alle Heere kehren heim.`, "good");
      silentNight(); pings.push({ x: b, y: c, t: scene.time, color: "#ffffff" }); peaceShow(b, c); if (Number(a) === S.you) focusOn(b, c);
      break;
    }
    case "finale": {
      const own = S.ally(a);
      say(own ? "Die vierte Kerze brennt! Beschützt Friederike eine Minute lang, dann ist Frieden auf Erden." : `${S.players[a].name} entzündet die vierte Kerze. Haltet Friederike auf, sonst ist in einer Minute alles vorbei!`, own ? "good" : "alarm", { x: b, y: c });
      play(own ? "age" : "alarm"); silentNight(0.8); pings.push({ x: b, y: c, t: scene.time, color: "#ffd05a" }); peaceShow(b, c); navigator.vibrate?.([100, 80, 100]);
      break;
    }
    case "news": say(String(a), "good"); break;
    case "rave":
      if (Number(a) !== S.you) break;
      partied = true; select([]); placing = null; boxMode = false; pop.hidden = true; screen.innerHTML = ""; glide.x = glide.y = 0;
      scene.dist = Math.min(30, Math.max(24, scene.dist)); scene.target.x = Number(b) - 1; scene.target.z = Number(c) - 1; blackout(); navigator.vibrate?.([60, 60, 60, 60, 400]);
      break;
    case "sparta":
      if (Number(a) === S.you) { select([]); placing = null; pop.hidden = true; goalHidden = true; focusOn(Number(b), Number(c)); navigator.vibrate?.([80, 60, 80, 60, 300]); say("Hier arbeitet keiner mehr. Kämpfen geht aber.", "good"); }
      roar(1, true); for (const u of S.units.values()) if (u.o === Number(a)) scene.burst(u.x, u.y, 6, [1, 0.8, 0.35], 1.2, 1);
      break;
    case "peace": say("Die Friedenszeit ist vorbei. Ab jetzt darf gekämpft werden!", "alarm"); play("alarm"); break;
    case "chat": say(`<b style="color:${tint(a)}">${esc(S.players[a].name)}</b> ${esc(String(b))}`, "", undefined, true); if (Number(a) !== S.you) play("tap"); break;
    case "earn": if (loud(b, c) > 0) scene.burst(b, c, 8, [1, 0.8, 0.3], 1, 1.4); break;
    case "path": say(`Dein Volk geht den Weg „${PATHS[a as PathId].name}“: ${PATHS[a as PathId].info}`, "good"); break;
    case "tech": say(String(a), "good"); play("done"); break;
    case "age": say(Number(a) === S.you ? `Willkommen in der ${AGE_NAMES[Number(b)]}! Neu: ${AGE_INFO[Number(b)]}.` : String(c), "good"); if (Number(a) === S.you) { play("age"); makeIcons(Number(b)); for (const q of S.buildings.values()) if (q.o === S.you) scene.burst(q.x, q.y, 10, [1, 0.8, 0.3], 1.6, 1.5); } break;
    case "built": play("done", loud(b, c) + 0.3); scene.burst(b, c, 14, [1, 0.85, 0.45], 1.3, 0.8); if (a === "farm") goalDone.add("farm"); break;
    case "gift": say(`Im Geschenk: ${String(a)}!`, "good"); play("gift"); scene.burst(b, c, 26, [1, 0.8, 0.3], 1.8); break;
    case "bell": play("bell"); say(Number(a) ? "Alle Dorfbewohner ins Rathaus!" : "Zurück an die Arbeit!", ""); break;
    case "wonder": S.wonder = { o: a, x: b, y: c, tick: S.tick }; say(S.ally(a) ? "Euer Weihnachtsbaum steht! Verteidigt ihn." : `${S.players[a].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`, S.ally(a) ? "good" : "alarm", { x: b, y: c }); play("age"); break;
    case "lost": play("lose"); scene.u.uFogOn.value = 0; sel.clear(); selB = 0; if (!ended) say(partied ? "Das Dorf ist hin. Aber es war eine gute Party." : "Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.", "alarm"); break;
    case "win": finish(Number(a), String(b)); break;
  }
}
const tint = (i: number) => ["#ff8a90", "#8cb7ff", "#ffd05a", "#cf9cf5", "#6fdcc6", "#ffb27a"][S.players[i].color];

function say(text: string, cls = "", jump?: { x: number; y: number }, html = false): void {
  const el = document.createElement(jump ? "button" : "div");
  el.className = cls;
  if (html) el.innerHTML = text; else el.textContent = text;
  if (jump) el.onclick = () => focusOn(jump.x, jump.y);
  const list = mode === "tv" ? tv.feed : feed;
  list.append(el);
  while (list.children.length > (mode === "tv" ? 2 : 4)) list.firstChild!.remove();
  setTimeout(() => el.remove(), cls === "alarm" ? 7000 : 5000);
}

function finish(team: number, why: string): void {
  ended = true;
  const won = S.you >= 0 && S.players[S.you].team === team;
  play(won ? "win" : S.you >= 0 ? "lose" : "win");
  scene.u.uFogOn.value = 0;
  sel.clear(); selB = 0; placing = null;
  const names = S.players.filter((p) => p.team === team).map((p) => p.name).join(" und ");
  setTimeout(() => {
    if (!ended) return;
    hud.hidden = true; noTv();
    const rows = S.players.map((p, i) => `<tr><td><span class="sw" style="background:${TEAM_COLORS[p.color]}"></span>${esc(p.name)}</td>${[3, 4, 5, 6].map((k) => `<td>${S.stats[i]?.[k] ?? 0}</td>`).join("")}</tr>`).join("");
    screen.innerHTML = `<div class="card one"><h2>${/Frieden auf Erden/.test(why) ? "Frieden auf Erden" : won ? "Gewonnen!" : partied ? "Durchgefeiert" : S.you >= 0 ? "Verloren" : `${esc(names)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${esc(why)}.${won ? "" : S.you >= 0 ? ` Sieger: ${esc(names)}.` : ""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${rows}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${lobby?.boss ? `<button class="cta" data-a="again">Nochmal spielen</button>` : `<p class="hint">Der Spielleiter startet die nächste Runde.</p>`}</div></div>`;
  }, 2600);
}

// ---------- Auswahl & Befehle ----------
const mineU = (u: VUnit | undefined) => !!u && u.o === S.you;
const selected = () => [...sel].map((id) => S.units.get(id)).filter((u): u is VUnit => mineU(u));
const villagers = () => selected().filter((u) => u.t === "villager");
/** Letzte Auswahl, bevor ein Gebäude angetippt wurde: kann es mit einem Knopf besetzen */
let squad: number[] = [];
/** Hat die Auswahl schon einen Befehl? Dann zählt ein Tipp neben eine Figur eher als neue Auswahl */
let ordered = false;
/** Gemerkte Gruppen */
let groups: number[][] = [];
/** So viele wählt ein Doppeltipp aus, jeder weitere Tipp noch einmal so viele */
const SQUAD = 10;
function select(ids: Iterable<number>, b = 0): void { squad = b ? [...sel].filter((i) => { const u = S.units.get(i); return mineU(u) && u!.t !== "villager"; }) : []; ordered = false; sel.clear(); for (const i of ids) sel.add(i); selB = b; placing = null; askDelete = false; row = 0; drawPanel(); }
let row = 0;

let markers: { x: number; y: number; t: number; color: string }[] = [];
const mark = (x: number, y: number, color: string) => { markers.push({ x, y, t: scene.time, color }); };

/** Abstand zum ganzen Körper von den Füßen bis zum Kopf, nicht nur zu einem Punkt */
function pickUnit(px: number, py: number, ok: (u: VUnit) => boolean, r: number): { u: VUnit; d: number } | null {
  let best: { u: VUnit; d: number } | null = null;
  for (const u of S.units.values()) {
    if (!ok(u)) continue;
    const a = scene.screen(u.x, 0.1, u.y), b = scene.screen(u.x, u.t === "heroGiant" ? 3.6 : u.t === "elephant" || u.t === "heroBeast" ? 2.6 : UNITS[u.t].mounted ? 1.8 : 1.15, u.y);
    const k = Math.max(0, Math.min(1, ((px - a.x) * (b.x - a.x) + (py - a.y) * (b.y - a.y)) / ((b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1)));
    const d = Math.hypot(a.x + (b.x - a.x) * k - px, a.y + (b.y - a.y) * k - py);
    if (d < (best?.d ?? r)) best = { u, d };
  }
  return best;
}

const TALL: Record<BuildingType, number> = { tc: 2.4, house: 1.3, depot: 1.4, farm: 0, barracks: 1.5, range: 1.4, stable: 1.4, workshop: 1.4, smithy: 1.5, tower: 3.4, wonder: 6.5, wall: 1, gate: 1.4, castle: 3, market: 1.1, temple: 1.8 };
/** Der Blickstrahl von oben nach unten: das erste Gebäude, durch das er geht, ist das angetippte. Auch Dach und Turmspitze zählen */
function pickBuilding(px: number, py: number): VBuilding | null {
  for (let up = 6.6; up >= 0; up -= 0.3) {
    const h = Math.max(0, up), p = scene.above(px, py, h);
    let best: VBuilding | null = null, bd = 1e9;
    for (const b of S.buildings.values()) {
      if (TALL[b.t] * Math.max(0.3, b.prog) < h - 0.01) continue;
      const m = b.t === "wall" || b.t === "farm" ? 0 : b.size <= 2 ? 0.3 : 0.15, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
      if (dx < b.size / 2 + m && dy < b.size / 2 + m && dx + dy < bd) { bd = dx + dy; best = b; }
    }
    if (best) return best;
  }
  return null;
}

/** Die nächsten n eigenen Einheiten einer Art um einen Punkt */
const around = (t: UnitType, x: number, y: number, n: number, r: number) => [...S.units.values()].filter((u) => mineU(u) && u.t === t && Math.hypot(u.x - x, u.y - y) <= r).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)).slice(0, n).map((u) => u.id);
function order(cmd: Command, x: number, y: number, color: string): void { send(cmd); mark(x, y, color); play("order"); ordered = true; }

let lastTap = { t: 0, id: 0, n: 0 };
function tap(px: number, py: number): void {
  if (mode !== "game" || ended || S.you < 0) return;
  pop.hidden = true;
  if (partying(S.you)) { shrug(); return; }
  const g = scene.ground(px, py);
  if (placing) { movePlacing(g.x, g.y); return; }
  const have = selected(), fight = have.filter((u) => u.t !== "villager"), ids = [...sel], now = performance.now();

  const node = villagers().length ? nodeNear(g.x, g.y) : null;
  // Mit frischer Auswahl gilt der Tipp eher als Befehl, danach eher als neue Auswahl
  const own = pickUnit(px, py, mineU, !have.length ? 42 : node ? 15 : ordered ? 36 : 22);
  const foe = have.length ? pickUnit(px, py, (u) => S.enemy(u.o), 30) : null;
  if (foe && (!own || foe.d <= own.d)) { order({ c: "target", ids, id: foe.u.id }, foe.u.x, foe.u.y, "#ff5a4d"); return; }
  if (own) {
    const u = own.u, again = lastTap.n > 0 && now - lastTap.t < 420 && (lastTap.id === u.id || S.units.get(lastTap.id)?.t === u.t);
    lastTap = { t: now, id: again ? lastTap.id : u.id, n: again ? lastTap.n + 1 : 1 };
    const c = S.units.get(lastTap.id) ?? u;
    select(lastTap.n > 1 ? around(c.t, c.x, c.y, SQUAD * (lastTap.n - 1), 10 + lastTap.n * 4) : [u.id]);
    play("tap");
    return;
  }

  let gift = null as { id: number; x: number; y: number } | null;
  for (const q of S.gifts.values()) { const p = scene.screen(q.x, 0.4, q.y); if (Math.hypot(p.x - px, p.y - py) < 34) gift = q; }
  if (gift && have.length) { order({ c: "target", ids, id: gift.id }, gift.x, gift.y, "#ffd05a"); return; }

  const b = pickBuilding(px, py);
  if (have.length) {
    if (b && S.enemy(b.o)) { order({ c: "target", ids, id: b.id }, b.x, b.y, "#ff5a4d"); return; }
    if (b && b.prog >= 1 && S.ally(b.o) && (b.t === "market" || b.t === "tc") && have.every((u) => u.t === "trader")) { order({ c: "target", ids, id: b.id }, b.x, b.y, "#ffd05a"); return; }
    const pass = b && b.prog >= 1 && b.hp >= 100 && (b.t === "wall" || b.t === "gate");
    if (b && b.o === S.you && !pass) {
      // Bauern bauen, reparieren, bestellen Felder. Alles andere wählt das Gebäude aus
      const vs = villagers(), work = b.prog < 1 || b.hp < 100 || b.t === "farm", bring = !ordered && BUILDINGS[b.t].drop && vs.every((v) => v.carry);
      if (vs.length && !fight.length && (work || bring)) { order({ c: "target", ids, id: b.id }, b.x, b.y, "#8fe08a"); return; }
      select([], b.id); play("tap"); return;
    }
    if (node) { order({ c: "target", ids, id: node.id }, node.x, node.y, "#8fe08a"); return; }
    order({ c: "move", ids, x: g.x, y: g.y }, g.x, g.y, fight.length ? "#ffb27a" : "#ffe2a8");
    return;
  }
  if (b) { select([], b.id); play("tap"); return; }
  const cur = S.buildings.get(selB);
  if (cur && cur.o === S.you && cur.prog >= 1 && BUILDINGS[cur.t].trains) {
    const n = nodeNear(g.x, g.y);
    send({ c: "rally", id: selB, x: n?.x ?? g.x, y: n?.y ?? g.y, n: n?.id ?? 0 });
    mark(n?.x ?? g.x, n?.y ?? g.y, "#ffd05a"); play("order");
    return;
  }
  if (selB) select([]);
}
function nodeNear(x: number, y: number): { id: number; x: number; y: number } | null {
  let best: { id: number; x: number; y: number } | null = null, bd = 0.95;
  for (let dy = 0; dy <= 2; dy++) for (let dx = 0; dx <= 2; dx++) {
    const tx = Math.floor(x) + dx - (dx ? 0 : 0), ty = Math.floor(y) + dy;
    const n = S.nodeAt.get(ty * S.size + tx);
    if (!n || !S.explored[ty * S.size + tx]) continue;
    // Bäume sind hoch: wer die Krone antippt, trifft den Boden dahinter
    const lean = n.t === 0 ? 0.55 : 0.15;
    const d = Math.min(Math.hypot(tx + 0.5 - x, ty + 0.5 - y), Math.hypot(tx + 0.5 - lean - x, ty + 0.5 - lean - y));
    if (d < bd) { bd = d; best = { id: n.id, x: tx + 0.5, y: ty + 0.5 }; }
  }
  return best;
}

function boxSelect(x0: number, y0: number, x1: number, y1: number): void {
  const a = Math.min(x0, x1), b = Math.max(x0, x1), c = Math.min(y0, y1), d = Math.max(y0, y1);
  const hit = [...S.units.values()].filter((u) => { if (!mineU(u)) return false; const p = scene.screen(u.x, 0.4, u.y); return p.x >= a && p.x <= b && p.y >= c && p.y <= d; });
  const army = hit.filter((u) => u.t !== "villager" && u.t !== "scout"), work = hit.filter((u) => u.t === "villager");
  if (hit.length) { select((army.length ? army : work.length ? work : hit).map((u) => u.id)); play("tap"); }
}

// ---------- Bauen ----------
/** Ein Tor darf eigene Mauerstücke ersetzen */
const gateSpot = (x: number, y: number) => { const b = S.buildingAt(x + 0.5, y + 0.5); return b?.t === "wall" && b.o === S.you; };
function canPlace(t: BuildingType, x: number, y: number): boolean {
  for (let j = 0; j < BUILDINGS[t].size; j++) for (let i = 0; i < BUILDINGS[t].size; i++) if (!S.tileFree(x + i, y + j) && !(t === "gate" && gateSpot(x + i, y + j))) return false;
  return true;
}
let grip = 2;
function movePlacing(x: number, y: number): void {
  if (!placing) return;
  if (placing.t === "wall") {
    const c = (v: number) => Math.max(1, Math.min(S.size - 2, Math.floor(v)));
    if (grip === 1) { placing.x = c(x); placing.y = c(y); } else { placing.x2 = c(x); placing.y2 = c(y); }
    drawPanel();
    return;
  }
  const n = BUILDINGS[placing.t].size;
  placing.x = Math.max(1, Math.min(S.size - 1 - n, Math.round(x - n / 2)));
  placing.y = Math.max(1, Math.min(S.size - 1 - n, Math.round(y - n / 2)));
  drawPanel();
}
function startPlacing(t: BuildingType, nearX?: number, nearY?: number): void {
  const v = villagers();
  const g = scene.ground(canvas.clientWidth / 2, canvas.clientHeight * 0.42);
  const cx = nearX ?? g.x, cy = nearY ?? g.y, n = BUILDINGS[t].size;
  placing = { t, x: 0, y: 0, x2: 0, y2: 0 };
  if (t === "wall") { placing.x = Math.floor(cx) - 3; placing.y = Math.floor(cy) + 3; placing.x2 = Math.floor(cx) + 3; placing.y2 = Math.floor(cy) - 3; grip = 2; drawPanel(); return; }
  movePlacing(cx, cy);
  // gleich einen gültigen Platz vorschlagen
  let best = 1e9, bx = placing.x, by = placing.y;
  for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) {
    const d = Math.hypot(i, j);
    if (d < best && canPlace(t, placing.x + i, placing.y + j)) { best = d; bx = placing.x + i; by = placing.y + j; }
  }
  placing.x = bx; placing.y = by;
  void v; void n;
  drawPanel();
}
function confirmPlace(): void {
  if (!placing) return;
  const { t, x, y, x2, y2 } = placing, n = BUILDINGS[t].size;
  if (t === "wall") {
    send({ c: "wall", ids: villagers().map((v) => v.id), x0: x, y0: y, x1: x2, y1: y2 });
    play("build");
    // Gleich weiterbauen: die nächste Linie beginnt am Ende der letzten
    const l = Math.max(1, Math.hypot(x2 - x, y2 - y)), c = (v: number) => Math.max(1, Math.min(S.size - 2, Math.round(v)));
    placing = { t, x: x2, y: y2, x2: c(x2 + ((x2 - x) / l) * 5), y2: c(y2 + ((y2 - y) / l) * 5) }; grip = 2;
    drawPanel();
    return;
  }
  if (!canPlace(t, x, y)) { say("Hier ist kein Platz"); play("warn"); return; }
  // Der nächste ausgewählte Dorfbewohner reicht, bei großen Bauten helfen alle
  let vs = villagers().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));
  if (t === "farm") vs = vs.slice(0, 1);
  send({ c: "place", ids: vs.map((v) => v.id), b: t, x, y });
  play("build");
  const more = (t === "farm" || t === "house") && canPay(buildCost(t, mods(), S.me.walls), 2);
  placing = null;
  if (t === "farm") for (const v of vs) if (sel.size > 1) sel.delete(v.id);
  if (more && t === "farm" && villagers().length) startPlacing(t, x + n * 1.5, y + n / 2);
  drawPanel();
}

// ---------- Eingabe ----------
type Ptr = { x: number; y: number; x0: number; y0: number; t: number; moved: boolean; mouse: boolean; button: number };
const ptrs = new Map<number, Ptr>();
let boxMode = false;
let boxing: { x0: number; y0: number } | null = null, holdTimer = 0, dragGhost = false, pinch = 0, glide = { x: 0, y: 0 };
const boxEl = $("box");
function showBox(p: Ptr): void {
  if (!boxing) { boxEl.style.display = "none"; return; }
  Object.assign(boxEl.style, { display: "block", left: Math.min(boxing.x0, p.x) + "px", top: Math.min(boxing.y0, p.y) + "px", width: Math.abs(p.x - boxing.x0) + "px", height: Math.abs(p.y - boxing.y0) + "px" });
}
canvas.addEventListener("pointerdown", (e) => {
  unlock();
  if (mode !== "game") return;
  try { canvas.setPointerCapture(e.pointerId); } catch { /* egal */ }
  const p: Ptr = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp, moved: false, mouse: e.pointerType === "mouse", button: e.button };
  ptrs.set(e.pointerId, p);
  glide = { x: 0, y: 0 };
  clearTimeout(holdTimer);
  dragGhost = false;
  if (ptrs.size === 1) {
    if (placing) {
      const g = scene.ground(p.x, p.y), n = BUILDINGS[placing.t].size;
      if (placing.t === "wall") {
        const a = Math.hypot(g.x - placing.x - 0.5, g.y - placing.y - 0.5), b = Math.hypot(g.x - placing.x2 - 0.5, g.y - placing.y2 - 0.5);
        dragGhost = Math.min(a, b) < 2; grip = dragGhost && a < b ? 1 : 2;
      } else dragGhost = Math.hypot(g.x - placing.x - n / 2, g.y - placing.y - n / 2) < n * 0.7 + 1.2;
    } else if (boxMode) { boxing = { x0: p.x0, y0: p.y0 }; }
    else if (!p.mouse && S.you >= 0) holdTimer = setTimeout(() => {
      if (!p.moved && ptrs.size === 1) { boxing = { x0: p.x0, y0: p.y0 }; navigator.vibrate?.(25); showBox(p); }
    }, 300) as unknown as number;
  } else { boxing = null; showBox(p); pinch = 0; }
});
canvas.addEventListener("pointermove", (e) => {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  const px = p.x, py = p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (!p.moved && Math.hypot(p.x - p.x0, p.y - p.y0) > (p.mouse ? 5 : 11)) {
    p.moved = true;
    clearTimeout(holdTimer);
    // Auf langsamen Handys kommt die Bewegung manchmal vor dem Timer an: dann zählt die gehaltene Zeit
    const held = !p.mouse && e.timeStamp - p.t > 300 && ptrs.size === 1;
    if (((p.mouse && p.button === 0) || held) && !placing && !boxing && S.you >= 0) boxing = { x0: p.x0, y0: p.y0 };
  }
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
    if (pinch) { scene.dist *= pinch / d; scene.pan(cx + (px - p.x) / 2, cy + (py - p.y) / 2, cx, cy); }
    pinch = d; a.moved = b.moved = true;
    return;
  }
  if (boxing) { showBox(p); return; }
  if (!p.moved) return;
  if (dragGhost && placing) { const g = scene.ground(p.x, p.y - (p.mouse ? 0 : 46)); movePlacing(g.x, g.y); return; }
  const ox = scene.target.x, oz = scene.target.z;
  scene.pan(px, py, p.x, p.y);
  glide = { x: glide.x * 0.6 + (scene.target.x - ox) * 0.4, y: glide.y * 0.6 + (scene.target.z - oz) * 0.4 };
});
const up = (e: PointerEvent) => {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  ptrs.delete(e.pointerId);
  clearTimeout(holdTimer);
  pinch = 0;
  if (boxing) { if (Math.hypot(p.x - boxing.x0, p.y - boxing.y0) > 12) { boxSelect(boxing.x0, boxing.y0, p.x, p.y); boxMode = false; boxing = null; showBox(p); return; } boxing = null; showBox(p); if (!boxMode) return; }
  if (!p.moved && e.type === "pointerup" && !ptrs.size) tap(p.x, p.y);
  if (p.moved && !dragGhost) return;
  glide = { x: 0, y: 0 };
};
canvas.addEventListener("pointerup", up);
canvas.addEventListener("pointercancel", up);
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (mode === "game") { const g = scene.ground(e.clientX, e.clientY); scene.dist *= Math.exp(e.deltaY * 0.0012); scene.placeCamera(); const n = scene.ground(e.clientX, e.clientY); scene.target.x += g.x - n.x; scene.target.z += g.y - n.y; } }, { passive: false });
const keys = new Set<string>();
window.addEventListener("keydown", (e) => {
  if (e.target instanceof HTMLInputElement) { if (e.key === "Enter") { const b = screen.querySelector<HTMLButtonElement>(".cta"); if (b) act(b.dataset.a!); } return; }
  keys.add(e.key.toLowerCase());
  if (e.key === "Escape") { placing = null; select([]); }
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
window.addEventListener("blur", () => keys.clear());

// Knöpfe: über data-a statt über Elemente, weil sich die Leiste während des Tippens neu zeichnen kann
let down: { a: string; x: number; y: number } | null = null;
const actionAt = (el: Element | null) => (el?.closest("[data-a]") as HTMLElement | null)?.dataset.a ?? "";
document.addEventListener("pointerdown", (e) => { unlock(); down = { a: actionAt(e.target as Element), x: e.clientX, y: e.clientY }; if (!pop.hidden && !(e.target as Element).closest("#pop,#menuBtns")) pop.hidden = true; });
document.addEventListener("pointerup", (e) => {
  const d = down; down = null;
  if (d?.a && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 14 && actionAt(document.elementFromPoint(e.clientX, e.clientY)) === d.a) act(d.a);
});
document.addEventListener("click", (e) => { if (e.detail === 0) { const a = actionAt(e.target as Element); if (a) act(a); } });

/** Leicht versetzt, damit die Stelle über der unteren Leiste liegt */
function focusOn(x: number, y: number): void { const o = scene.dist * (canvas.clientHeight < 480 ? 0.13 : 0.08); scene.target.x = x + o; scene.target.z = y + o; }
let idleIdx = 0, tcIdx = 0, farmersAt = -9999, hints = 0;
function act(a: string): void {
  const [k, v] = a.split(":");
  const i = Number(v);
  if (mode === "game" && partying(S.you) && !SOBER.has(k)) { shrug(); return; }
  switch (k) {
    case "create": joinRoom(roomCode()); break;
    case "join": joinRoom(room); break;
    case "open": joinRoom(v); break;
    case "solo": solo(); break;
    case "leave": link?.close(); link = null; room = ""; try { history.replaceState(null, "", location.pathname); } catch { /* egal */ } backdrop(); menu(); break;
    case "tv": open(`${location.pathname}?room=${room}&watch=1`, "_blank"); break;
    case "color": link?.send({ t: "me", color: "next" }); break;
    case "myteam": link?.send({ t: "me", team: "next" }); break;
    case "fac": choosing = i; drawLobby(); break;
    case "setfac": { const n = choosing; choosing = -1; if (v) link?.send(n === lobby?.you ? { t: "me", faction: i } : { t: "faction", i: n, f: i }); drawLobby(); break; }
    case "bot": case "team": case "kick": link?.send({ t: k, i }); break;
    case "bot+": case "pace": case "land": link?.send({ t: k }); break;
    case "start": link?.send({ t: "start" }); goFull(); break;
    case "again": link?.send({ t: "again" }); break;

    case "idle": {
      const l = [...S.units.values()].filter((u) => mineU(u) && u.t === "villager" && u.anim === 0);
      if (l.length) { const u = l[idleIdx++ % l.length]; select([u.id]); focusOn(u.x, u.y); play("tap"); }
      break;
    }
    case "farmers": {
      // Erst zehn Bauern in der Bildmitte, beim zweiten Tipp alle
      const c = scene.ground(canvas.clientWidth / 2, canvas.clientHeight / 2), now = performance.now(), all = now - farmersAt < 1800;
      farmersAt = now;
      const l = around("villager", c.x, c.y, all ? 999 : SQUAD, 999);
      if (l.length) { select(l); play("tap"); if (!all && hints++ < 3) say("Zehn Bauern in der Nähe. Noch einmal tippen für alle"); }
      break;
    }
    case "half": { const l = selected(), c = l[0]; if (l.length > 1) select(l.sort((p, q) => Math.hypot(p.x - c.x, p.y - c.y) - Math.hypot(q.x - c.x, q.y - c.y)).slice(0, Math.ceil(l.length / 2)).map((u) => u.id)); play("tap"); break; }
    case "keep": {
      const ids = selected().map((u) => u.id);
      groups = groups.map((q) => q.filter((n) => !ids.includes(n))).filter((q) => q.some((n) => S.units.has(n)));
      if (groups.length >= 5) groups.shift();
      groups.push(ids); lastPanel = "neu"; play("done"); drawBars();
      break;
    }
    case "squad": {
      const l = (groups[i] ?? []).map((q) => S.units.get(q)).filter((u): u is VUnit => mineU(u));
      if (!l.length) break;
      const same = l.length === sel.size && l.every((u) => sel.has(u.id));
      if (same) focusOn(l.reduce((p, u) => p + u.x, 0) / l.length, l.reduce((p, u) => p + u.y, 0) / l.length); else select(l.map((u) => u.id));
      play("tap");
      break;
    }
    case "man": {
      const ids = squad.filter((q) => S.units.has(q));
      if (ids.length) { send({ c: "target", ids, id: selB }); play("order"); squad = []; drawPanel(); }
      break;
    }
    case "group": boxMode = !boxMode; if (boxMode) { placing = null; say("Ziehe jetzt einen Rahmen um deine Leute"); } play("tap"); break;
    case "army": {
      const l = [...S.units.values()].filter((u) => mineU(u) && u.t !== "villager" && u.t !== "scout" && u.t !== "trader");
      if (l.length) { select(l.map((u) => u.id)); const m = l[0]; if (Math.hypot(m.x - scene.target.x, m.y - scene.target.z) > scene.dist * 0.6) focusOn(m.x, m.y); play("tap"); }
      break;
    }
    case "tc": {
      const l = [...S.buildings.values()].filter((b) => b.o === S.you && b.t === "tc");
      if (l.length) { const b = l[tcIdx++ % l.length]; select([], b.id); focusOn(b.x, b.y); play("tap"); }
      break;
    }
    case "bell": send({ c: "bell" }); break;
    case "none": select([]); break;
    case "retreat": send({ c: "retreat", ids: [...sel] }); play("order"); break;
    case "job": send({ c: "job", ids: villagers().map((u) => u.id), r: v as "food" }); play("order"); break;
    case "hold": { const ids = selected().map((u) => u.id), on = !ids.every((q) => holding.has(q)); for (const q of ids) if (on) holding.add(q); else holding.delete(q); send({ c: "hold", ids, on }); play("order"); drawPanel(); break; }
    case "eject": send({ c: "eject", id: selB }); play("order"); break;
    case "sell": case "buy": send({ c: "trade", r: v as "food", buy: k === "buy" }); play("tap"); break;
    case "tab": tab = i; row = 0; drawPanel(); break;
    case "ring": send({ c: "ring", ids: villagers().map((u) => u.id) }); placing = null; play("build"); drawPanel(); break;
    case "gatehere": {
      const w = S.buildings.get(selB), vs = [...S.units.values()].filter((u) => mineU(u) && u.t === "villager");
      if (!w || !vs.length) break;
      const near = vs.sort((p, q) => Math.hypot(p.x - w.x, p.y - w.y) - Math.hypot(q.x - w.x, q.y - w.y))[0];
      const at2 = [[0, 0], [-1, 0], [0, -1], [-1, -1]].find(([p, q]) => canPlace("gate", w.tx + p, w.ty + q));
      if (!at2) { say("Hier passt kein Tor, daneben muss eine Reihe frei sein"); play("warn"); }
      else if (!canPay(buildCost("gate", mods(), S.me.walls))) { say(missing(buildCost("gate", mods(), S.me.walls))); play("warn"); }
      else { send({ c: "place", ids: [near.id], b: "gate", x: w.tx + at2[0], y: w.ty + at2[1] }); play("build"); select([]); }
      break;
    }
    case "way": send({ c: "tech", id: selB, k: "age", path: v as PathId }); screen.innerHTML = ""; play("tap"); break;
    case "noway": screen.innerHTML = ""; break;
    case "folk": showPop(`<div class="folk"><b>${FACTIONS[fac()].name}</b>${traits(FACTIONS[fac()])}${S.me.path.map((w) => `<span class="plus"><b>${PATHS[w].name}:</b> ${PATHS[w].info}</span>`).join("")}</div>`, "folk"); break;
    case "build": {
      const t = v as BuildingType, d = { ...BUILDINGS[t], cost: buildCost(t, mods(), S.me.walls) };
      if (S.me.age < d.age) { say(`${d.name} gibt es ab der ${AGE_NAMES[d.age]}. Entwickle dein Rathaus weiter!`); play("warn"); }
      else if (!canPay(d.cost)) { say(missing(d.cost)); play("warn"); }
      else { startPlacing(t); play("tap"); }
      break;
    }
    case "place": confirmPlace(); break;
    case "noplace": placing = null; drawPanel(); break;
    case "train": { const t = v as UnitType, c = unitCost(t, mods()), age = unitAge(t, fac()); if (S.me.age < age) { say(`Dafür brauchst du die ${AGE_NAMES[age]}`); play("warn"); } else if (!canPay(c)) { say(missing(c)); play("warn"); } else { send({ c: "train", id: selB, u: t }); play("tap"); } break; }
    case "heroes": drawHeroes(); play("tap"); break;
    case "hail": {
      const h = heroesOf(fac())[i];
      if (S.me.age < h.age) { say(`Dafür brauchst du die ${AGE_NAMES[h.age]}`); play("warn"); break; }
      if (S.me.heroIn) { say(`Neuer Held in ${S.me.heroIn} Sekunden`); play("warn"); break; }
      if (myHero()?.tier === i) break;
      if (!canPay(heroCost(h))) { say(missing(heroCost(h))); play("warn"); break; }
      const b = S.buildings.get(selB)?.t === "tc" ? selB : [...S.buildings.values()].find((q) => q.o === S.you && q.t === "tc" && q.prog >= 1)?.id;
      if (b) send({ c: "hero", id: b, n: i });
      screen.innerHTML = ""; play("done");
      break;
    }
    case "dove": { const u = [...S.units.values()].find((q) => q.tier >= 0 && S.stats[q.o]?.[10] > 0); if (u) focusOn(u.x, u.y); break; }
    case "power": if (S.me.powerIn) { say(`Bereit in ${S.me.powerIn} Sekunden`); play("warn"); } else send({ c: "power" }); break;
    case "hero": { const h = myHero(); if (h) { select([h.id]); focusOn(h.x, h.y); play("tap"); } break; }
    case "auto": send({ c: "auto", id: selB, u: S.own.get(selB)?.auto ? null : (v as UnitType) }); play("tap"); break;
    case "tech": { const c = techNext(v as TechType); if (c && S.me.age < c.age) { say(`Dafür brauchst du die ${AGE_NAMES[c.age]}`); play("warn"); } else if (c && !canPay(c.cost)) { say(missing(c.cost)); play("warn"); } else if (v === "age") { drawWays(); play("tap"); } else { send({ c: "tech", id: selB, k: v as TechType }); play("tap"); } break; }
    case "cancel": send({ c: "cancel", id: selB, i }); break;
    case "rally": send({ c: "rallyRes", id: selB, r: (S.own.get(selB)?.rallyRes === v ? null : v) as "food" }); play("tap"); break;
    case "del": if (askDelete) { send({ c: "del", id: selB }); askDelete = false; } else { askDelete = true; drawPanel(); setTimeout(() => { askDelete = false; }, 3000); } break;
    case "goal": goalHidden = true; $("goal").innerHTML = ""; break;

    case "shouts": showPop(SHOUTS.map((s, n) => `<button data-a="shout:${n}">${esc(s)}</button>`).join(""), "shouts"); break;
    case "shout": link?.send({ t: "shout", i }); pop.hidden = true; break;
    case "menu": showPop(`<button data-a="pause">${S.pause ? "Weiterspielen" : "Pause"}</button><button data-a="mute">${isMuted() ? "Ton einschalten" : "Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach", "mittel", "hoch"][scene.quality]}</button>${S.you >= 0 ? `<button data-a="folk">Mein Volk</button>` : ""}<button data-a="help">So geht’s</button>${S.you >= 0 ? `<button class="red" data-a="resign">Aufgeben</button>` : `<button class="red" data-a="leave">Beenden</button>`}`, "menu"); break;
    case "pause": link?.send({ t: "pause" }); pop.hidden = true; break;
    case "mute": toggleMute(); pop.hidden = true; break;
    case "full": goFull(); pop.hidden = true; break;
    case "quality": autoQ = false; scene.setQuality((scene.quality + 2) % 3); pop.hidden = true; act("menu"); break;
    case "help": showPop(`<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: zehn dieser Art in der Nähe, jeder weitere Tipp zehn mehr<br>Gruppe: Auswahl merken, links wieder abrufen<br>Halten und ziehen oder Rahmen-Knopf: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speere schlagen Reiter und Elefanten, Reiter schlagen Schützen, Schützen schlagen Fußsoldaten, Plänkler schlagen Schützen, Schwerter schlagen Speere. Rammböcke und Katapulte brechen Mauern.<br><br>Helden: im Rathaus ab der Griechenzeit. Ihre Aura wirkt von selbst, ihre Fähigkeit löst du mit dem Knopf aus.<br><br>Mauern: Dorfbewohner wählen, „Befestigung“, dann die Enden der Linie ziehen. Tippe auf eine fertige Mauer, um ein Tor einzusetzen oder alle Mauern auszubauen. Kämpfer in Turm oder Burg: auswählen, Gebäude antippen, dann „Besetzen“.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>`, "help"); break;
    case "resign": showPop(`<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>`, "resign"); break;
    case "resign2": pop.hidden = true; send({ c: "resign" }); break;
    case "none2": pop.hidden = true; break;
  }
}
let popKey = "";
function showPop(html: string, key: string): void { if (!pop.hidden && popKey === key && key !== "menu") { pop.hidden = true; return; } popKey = key; pop.innerHTML = html; pop.hidden = false; }
function goFull(): void { if (!document.fullscreenElement && matchMedia("(pointer: coarse)").matches) document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {}); }

// ---------- Anzeige ----------
const canPay = (c: Cost, n = 1) => S.me.food >= (c.food ?? 0) * n && S.me.wood >= (c.wood ?? 0) * n && S.me.gold >= (c.gold ?? 0) * n;
function missing(c: Cost): string {
  const m: string[] = [];
  if (S.me.food < (c.food ?? 0)) m.push(`${c.food! - S.me.food} Nahrung`);
  if (S.me.wood < (c.wood ?? 0)) m.push(`${c.wood! - S.me.wood} Holz`);
  if (S.me.gold < (c.gold ?? 0)) m.push(`${c.gold! - S.me.gold} Gold`);
  return `Es fehlen noch ${m.join(" und ")}`;
}
const cost = (c: Cost) => `<span class="c">${c.food ? `<i class="f ${S.me.food < c.food ? "no" : ""}">${c.food}</i>` : ""}${c.wood ? `<i class="w ${S.me.wood < c.wood ? "no" : ""}">${c.wood}</i>` : ""}${c.gold ? `<i class="g ${S.me.gold < c.gold ? "no" : ""}">${c.gold}</i>` : ""}</span>`;
const cookie = (a: string, img: string, n: string, c: Cost | null, off: boolean, extra = "", cls = "") => `<button class="cookie ${off ? "off" : ""} ${cls}" data-a="${a}"><img src="${icons[img] ?? ""}" alt=""><span class="n">${n}</span>${c ? cost(c) : extra}</button>`;
function techNext(k: TechType): { cost: Cost; time: number; age: number } | undefined { const n = k === "age" ? S.me.age - 1 : S.me[k], l = TECHS[k].levels[n]; return l && { ...l, cost: techCost(k, n, mods()) }; }
const TECH_ICON: Record<TechType, string> = { age: "age", tools: "villager", weapons: "sword", armor: "knight", walls: "walls", towers: "towers", plough: "farm", cart: "trader", arrows: "archer", horses: "scout", siege: "ram", medicine: "healer", castles: "castles", fire: "fire", volley: "volley", blaze: "blaze" };
const titleOf = (b: VBuilding) => (b.t === "wall" ? WALL_NAMES[b.lvl] : b.t === "gate" ? GATE_NAMES[b.lvl] : b.t === "tower" ? TOWER_NAMES[b.lvl] : b.t === "castle" ? CASTLE_NAMES[b.lvl] : BUILDINGS[b.t].name);
const xBtn = `<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;

const price = (c: Cost) => [c.food && `${c.food} Nahrung`, c.wood && `${c.wood} Holz`, c.gold && `${c.gold} Gold`].filter(Boolean).join(", ");
function ringCost(): string {
  const v = villagers()[0], tc = [...S.buildings.values()].filter((b) => b.o === S.you && b.t === "tc").sort((a, b) => (v ? Math.hypot(a.x - v.x, a.y - v.y) - Math.hypot(b.x - v.x, b.y - v.y) : 0))[0];
  if (!tc) return "";
  const { gates, walls } = wallRing(tc.x, tc.y), n = walls.filter(([x, y]) => S.tileFree(x, y)).length, m = gates.filter(([x, y]) => canPlace("gate", x, y) && !S.buildingAt(x + 0.5, y + 0.5)).length;
  const w = buildCost("wall", mods(), S.me.walls), g = buildCost("gate", mods(), S.me.walls);
  return n + m ? price({ wood: (w.wood ?? 0) * n + (g.wood ?? 0) * m, gold: (w.gold ?? 0) * n + (g.gold ?? 0) * m }) : "steht schon";
}
let lastPanel = "", lastQuick = "", lastRes = "", lastSquads = "";
function drawPanel(): void {
  let h = "";
  const us = selected(), b = S.buildings.get(selB);
  if (placing?.t === "wall") {
    const line = wallLine(placing.x, placing.y, placing.x2, placing.y2).filter(([x, y]) => S.tileFree(x, y)), c = buildCost("wall", mods(), S.me.walls), n = line.length;
    const all = { wood: (c.wood ?? 0) * n, gold: (c.gold ?? 0) * n };
    h = `<div class="head"><div class="sp"><h3>${WALL_NAMES[S.me.walls]} bauen</h3><p>Ziehe die Enden der Linie. Bäume und Gebäude schließen die Mauer mit ab.</p></div>${xBtn.replace('data-a="none"', 'data-a="noplace"')}</div>
      <div class="confirm"><button class="plain" data-a="ring">Ring ums Dorf<small>${ringCost()}</small></button><button class="cta" data-a="place" ${n && canPay(c) ? "" : "disabled"}>${n} ${n === 1 ? "Teil" : "Teile"} bauen<small>${price(all)}</small></button></div>`;
  } else if (placing) {
    const d = BUILDINGS[placing.t], ok = canPlace(placing.t, placing.x, placing.y);
    h = `<div class="head"><div class="sp"><h3>${d.name} bauen</h3><p>${ok ? "Ziehe es an die richtige Stelle" : "Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${ok ? "" : "disabled"}>Hier bauen</button></div>`;
  } else if (us.length) {
    const by = new Map<UnitType, number>();
    for (const u of us) by.set(u.t, (by.get(u.t) ?? 0) + 1);
    const vs = by.get("villager") ?? 0, chief = us.find((u) => u.tier >= 0), hd = chief && heroesOf(fac())[chief.tier], one = by.size === 1 ? UNITS[us[0].t] : null;
    h = `<div class="head"><div class="who">${[...by].map(([t, n]) => `<span><img src="${chief && t === chief.t ? icons[`hero${chief.tier + 1}`] ?? "" : icons[t]}" alt="${UNITS[t].name}">${n > 1 ? `<b>${n}</b>` : ""}</span>`).join("")}</div>
      <div class="sp"><h3>${one ? hd ? hd.name : unitName(us[0].t, S.me.age) : "Truppe"}</h3>${vs === us.length ? `<div class="tabs">${BUILD_TABS.map((t, n) => `<button class="${n === tab ? "on" : ""}" data-a="tab:${n}">${t.name}</button>`).join("")}</div>` : ""}<p>${vs === us.length ? "" : one ? hd ? `${hd.title}. ${AURAS[hd.aura].info}.` : one.info : hd ? `Angeführt von ${hd.name}` : `${us.length} Figuren`}</p></div>
      <div class="acts">${hd ? `<button class="txt power ${S.me.powerIn ? "" : "on"}" data-a="power">${hd.call}${S.me.powerIn ? ` ${S.me.powerIn}` : ""}</button>` : ""}${us.length > 1 ? `<button class="txt" data-a="half">Hälfte</button>` : ""}${groups.some((q) => q.length === us.length && us.every((u) => q.includes(u.id))) ? "" : `<button class="txt" data-a="keep">Merken</button>`}${vs < us.length ? `<button class="txt ${us.every((u) => holding.has(u.id)) ? "on" : ""}" data-a="hold">Halten</button><button class="txt" data-a="retreat">Rückzug</button>` : ""}</div>${xBtn}</div>`;
    if (hd && one) h += `<p class="deed"><b>${hd.call}:</b> ${hd.power === "peace" ? `${wreath(S.stats[S.you]?.[9] ?? 0)} ${S.stats[S.you]?.[9] === 3 ? "Die vierte Kerze: Überlebt Friederike danach eine Minute, hast du gewonnen" : "40 Sekunden Frieden auf der ganzen Karte, alle Heere kehren heim. Mit der vierten Kerze gewinnst du"}` : POWERS[hd.power].info}</p>`;
    if (vs) h += `<div class="row">${BUILD_TABS[vs === us.length ? tab : 0].list.map((t) => { const d = { ...BUILDINGS[t], name: t === "wall" ? WALL_NAMES[S.me.walls] : t === "gate" ? GATE_NAMES[S.me.walls] : t === "tower" ? TOWER_NAMES[S.me.towers] : t === "castle" ? CASTLE_NAMES[S.me.castles] : BUILDINGS[t].name, cost: buildCost(t, mods(), S.me.walls) }, lock = S.me.age < d.age; return cookie("build:" + t, t, d.name, lock ? null : d.cost, lock || !canPay(d.cost), lock ? `<span class="c">${AGE_NAMES[d.age]}</span>` : ""); }).join("")}</div>`;
  } else if (b) {
    const d = BUILDINGS[b.t], mine = b.o === S.you, info = S.own.get(b.id);
    h = `<div class="head"><div class="who"><span><img src="${icons[b.t]}" alt=""></span></div><div class="sp"><h3>${titleOf(b)}${mine ? "" : ` von ${esc(S.players[b.o].name)}`}</h3><p>${b.prog < 1 ? `Im Bau: ${Math.floor(b.prog * 100)} %` : info?.held ? `${info.held} von ${d.hold} Plätzen besetzt` : d.info}</p></div>
      <div class="acts">${mine && b.prog >= 1 && d.hold && squad.some((q) => S.units.has(q)) ? `<button class="txt on" data-a="man">Besetzen</button>` : ""}
      ${mine && info?.held && b.t !== "tc" ? `<button class="txt" data-a="eject">Ausrücken</button>` : ""}
      ${mine && (b.t !== "tc" || b.prog < 1) ? `<button class="txt" data-a="del">${askDelete ? "Wirklich?" : b.prog < 1 ? "Abbrechen" : "Abreißen"}</button>` : ""}</div>${xBtn}</div>`;
    if (mine && b.prog >= 1) {
      const q = info?.queue ?? [];
      let c = "";
      const trains = trainsOf(b.t, fac());
      for (const t of trains) {
        const ud = { cost: unitCost(t, mods()) }, lock = S.me.age < unitAge(t, fac());
        c += cookie("train:" + t, t, unitName(t, S.me.age), lock ? null : ud.cost, lock || !canPay(ud.cost), `<span class="c">${AGE_NAMES[unitAge(t, fac())]}</span>`);
      }
      if (b.t === "tc") { const lead = myHero(), key = `hero${(lead?.tier ?? Math.max(0, Math.min(2, S.me.age - 2))) + 1}`, lock = S.me.age < 2; c += cookie("heroes", key, lead ? "Held wechseln" : "Held rufen", null, lock || S.me.heroIn > 0, `<span class="c">${lock ? AGE_NAMES[2] : S.me.heroIn ? `in ${S.me.heroIn} s` : "11 zur Wahl"}</span>`); }
      for (const k of Object.keys(TECHS) as TechType[]) {
        if (!TECHS[k].at.includes(b.t)) continue;
        const n = techNext(k), busy = [...S.own.values()].some((o) => o.queue.some((e) => e[0] === k));
        if (!n || busy) continue;
        const nm = k === "age" ? AGE_NAMES[S.me.age + 1] : TECHS[k].names?.[S.me[k]] ?? `${TECHS[k].name}${TECHS[k].levels.length > 1 ? ` ${S.me[k] + 1}` : ""}`;
        c += cookie("tech:" + k, TECH_ICON[k], nm, S.me.age < n.age ? null : n.cost, S.me.age < n.age || !canPay(n.cost), `<span class="c">${AGE_NAMES[n.age]}</span>`, k === "age" ? "sel" : "");
      }
      if (b.t === "wall") c = cookie("gatehere", "gate", "Tor einsetzen", buildCost("gate", mods(), S.me.walls), !canPay(buildCost("gate", mods(), S.me.walls))) + c;
      if (b.t === "market") for (const r of ["food", "wood"] as const) {
        const get = sellGold(S.me.rates[r], mods()), pay = buyGold(S.me.rates[r], mods());
        c += cookie("sell:" + r, r, `${TRADE_LOT} verkaufen`, null, S.me[r] < TRADE_LOT, `<span class="c"><i class="g">+${get}</i></span>`) + cookie("buy:" + r, r, `${TRADE_LOT} kaufen`, { gold: pay }, S.me.gold < pay);
      }
      if (c) h += `<div class="row">${c}</div>`;
      const main = trains[0];
      if (main || q.length) {
        h += `<div class="queue">${q.map((e, n) => `<button data-a="cancel:${n}" aria-label="Abbrechen" style="--p:${n ? 0 : e[1]}%"><img src="${icons[TECH_ICON[e[0] as TechType] ?? e[0]]}" alt=""></button>`).join("")}
          ${main ? `<div class="seg">${b.t === "tc" ? `Neue zu: ${["food", "wood", "gold"].map((r) => `<button class="${info?.rallyRes === r ? "on" : ""}" data-a="rally:${r}"><img src="${icons[r]}" alt="${r}"></button>`).join("")}` : ""}<button class="${info?.auto ? "on" : ""}" data-a="auto:${main}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>` : ""}</div>`;
      }
    }
  }
  if (h === lastPanel) return;
  lastPanel = h;
  const old = panel.querySelector(".row")?.scrollLeft ?? 0;
  panel.innerHTML = h;
  panel.hidden = !h;
  $("bottom").classList.toggle("sel", !!h);
  if (row++) { const r = panel.querySelector(".row"); if (r) r.scrollLeft = old; }
}

function drawBars(): void {
  if (partyBars()) return;
  const m = S.me;
  const r = `<span><img src="${icons.food}" alt="Nahrung">${m.food}</span><span><img src="${icons.wood}" alt="Holz">${m.wood}</span><span><img src="${icons.gold}" alt="Gold">${m.gold}</span><span class="${m.pop >= m.cap ? "full" : ""}"><img src="${icons.villager}" alt="Einwohner">${m.pop}/${m.cap}</span>`;
  if (r !== lastRes) $("res").innerHTML = lastRes = r;
  let idle = 0, army = 0, wood = 0;
  for (const u of S.units.values()) if (mineU(u)) { if (u.t === "villager") { if (u.anim === 0) idle++; wood++; } else if (u.t !== "scout" && u.t !== "trader") army++; }
  const w = S.wonder && S.buildings.has(S.wonder.o) ? "" : "";
  const q = `<button class="${idle ? "" : "dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><svg viewBox="0 0 24 24"><path d="M5 7h7l-7 8h7M14 4h5l-5 6h5"/></svg>${idle ? `<i>${idle}</i>` : ""}</button>
    <button data-a="farmers" aria-label="Alle Dorfbewohner auswählen"><img src="${icons.villager}" alt=""><i class="n">${wood}</i></button>
    <button class="${army ? "" : "dim"}" data-a="army" aria-label="Armee auswählen"><img src="${icons.spear}" alt="">${army ? `<i class="n">${army}</i>` : ""}</button>
    ${myHero() ? `<button class="${S.me.powerIn ? "" : "ready"}" data-a="hero" aria-label="Zum Helden"><img src="${icons[`hero${myHero()!.tier + 1}`] ?? ""}" alt="">${S.me.powerIn ? `<i class="n">${S.me.powerIn}</i>` : ""}</button>` : ""}
    <button class="${boxMode ? "on" : ""}" data-a="group" aria-label="Gruppe mit Rahmen auswählen"><svg viewBox="0 0 24 24"><path stroke-dasharray="3.2 3" d="M4 4h16v16H4z"/><path d="M9 13.5a3 3 0 106 0 3 3 0 10-6 0"/></svg></button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${icons.tc}" alt=""></button>
    <button class="${m.bell ? "on" : ""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${w}`;
  if (q !== lastQuick) $("quick").innerHTML = lastQuick = q;
  const sq = groups.map((l, n) => {
    const us = l.map((id) => S.units.get(id)).filter((u): u is VUnit => mineU(u)), by = new Map<UnitType, number>();
    if (!us.length) return "";
    for (const u of us) by.set(u.t, (by.get(u.t) ?? 0) + 1);
    const top = [...by].sort((x, y) => y[1] - x[1])[0][0], on = us.length === sel.size && us.every((u) => sel.has(u.id));
    return `<button class="${on ? "on" : ""}" data-a="squad:${n}" aria-label="Gruppe ${n + 1}"><img src="${icons[top]}" alt=""><i class="n">${us.length}</i></button>`;
  }).join("");
  if (sq !== lastSquads) $("squads").innerHTML = lastSquads = sq;
  drawPanel();
  drawGoal();
}

// ---------- Erste Schritte ----------
const goalDone = new Set<string>();
let goalHidden = false, soldiersMade = false;
function drawGoal(): void {
  const el = $("goal");
  let t = "";
  const sun = S.stats.findIndex((s) => s[10] > 0), rest = truce();
  if (sun >= 0) t = `<span><b>Frieden auf Erden in ${S.stats[sun][10]} s</b>${S.ally(sun) ? "Beschützt Friederike!" : `Haltet Friederike von ${esc(S.players[sun].name)} auf!`}</span>${wreath(S.stats[sun][9])}<button data-a="dove">Hin</button>`;
  else if (rest > 0) t = `<span><b>Weltfrieden</b>Noch ${rest} Sekunden</span>${wreath(Math.max(...S.stats.map((s) => s[9] ?? 0)))}`;
  else if (S.wonder) {
    const alive = [...S.buildings.values()].some((b) => b.t === "wonder" && b.o === S.wonder!.o);
    const left = Math.max(0, Math.ceil(WONDER_SECONDS - (S.tick - S.wonder.tick) / TICK_RATE));
    if (!alive && S.you >= 0) S.wonder = null;
    else t = `${S.ally(S.wonder.o) ? "Verteidigt euren Weihnachtsbaum" : `Weihnachtsbaum von ${esc(S.players[S.wonder.o].name)}`}: noch ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  } else if (S.pause) t = `Pause <button data-a="pause">Weiter</button>`;
  else if (!goalHidden && S.you >= 0 && !ended) {
    const bs = [...S.buildings.values()].filter((b) => b.o === S.you), has = (k: BuildingType) => bs.some((b) => b.t === k);
    let vil = 0, idle = 0, sol = 0;
    for (const u of S.units.values()) if (mineU(u)) { if (u.t === "villager") { vil++; if (!u.anim) idle++; } else if (u.t !== "scout") sol++; }
    if (sol >= 6) soldiersMade = true;
    const steps: [boolean, string][] = [
      [(vil > 0 && idle < 3) || goalDone.has("work"), "Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Mehrere wählst du mit dem Rahmen-Knopf aus."],
      [vil > 6 || [...S.own.values()].some((o) => o.queue.length > 0) || goalDone.has("train"), "Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],
      [has("house"), "Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],
      [has("depot"), "Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],
      [has("barracks") || has("range"), "Baue eine Kaserne für deine ersten Speerträger."],
      [S.me.age > 1, "Sammle 400 Nahrung und führe dein Dorf im Rathaus in die Griechenzeit."],
      [S.me.age < 2 || has("smithy"), "Baue eine Schmiede und verbessere dort deine Werkzeuge."],
      [soldiersMade, "Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."],
    ];
    if (steps[0][0]) goalDone.add("work");
    if (steps[1][0]) goalDone.add("train");
    const n = steps.find((s) => !s[0]);
    if (n) t = `<span>${n[1]}</span><button data-a="goal">Aus</button>`;
  }
  // Friedenszeit: Restzeit steht unter dem Hinweis
  const calm = S.peace - S.tick / TICK_RATE;
  if (calm > 0 && S.you >= 0 && !ended) { const s = Math.ceil(calm / 5) * 5, c = `Frieden noch ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; t = t ? t.replace("<span>", `<span><small>${c}</small>`) : c; }
  if (el.dataset.h !== t) { el.dataset.h = t; el.innerHTML = t; hud.classList.toggle("with-goal", !!t); }
}

// ---------- Übersichtskarte ----------
const mini = $("mini") as HTMLCanvasElement, mctx = mini.getContext("2d")!;
function drawMini(): void {
  const s = S.size, all = scene.u.uFogOn.value < 0.5;
  if (mini.width !== s * 2) mini.width = mini.height = s * 2;
  const img = mctx.createImageData(s, s), d = img.data;
  for (let i = 0; i < s * s; i++) {
    const e = all || S.explored[i], v = all || S.vis[i], n = S.nodeAt.get(i);
    let r = 214, g = 226, b = 243;
    if (S.terrain[i] === "1") { r = 120; g = 180; b = 215; }
    else if (n) { if (n.t === 0) { r = 48; g = 105; b = 72; } else if (n.t === 1) { r = 226; g = 50; b = 70; } else { r = 250; g = 190; b = 40; } }
    const f = e ? (v ? 1 : 0.6) : 0;
    d[i * 4] = e ? r * f : 14; d[i * 4 + 1] = e ? g * f : 26; d[i * 4 + 2] = e ? b * f : 52; d[i * 4 + 3] = 255;
  }
  void createBitmap(img).then((bm) => {
    mctx.imageSmoothingEnabled = false;
    mctx.drawImage(bm, 0, 0, s * 2, s * 2);
    for (const b of S.buildings.values()) { mctx.fillStyle = TEAM_COLORS[S.players[b.o].color]; const k = b.t === "farm" ? 0 : 1; mctx.fillRect(b.tx * 2 - k, b.ty * 2 - k, b.size * 2 + k * 2, b.size * 2 + k * 2); }
    for (const u of S.units.values()) { mctx.fillStyle = TEAM_COLORS[S.players[u.o].color]; mctx.fillRect(u.x * 2 - 1.5, u.y * 2 - 1.5, 3, 3); }
    for (const g of S.gifts.values()) { mctx.fillStyle = "#fff"; mctx.fillRect(g.x * 2 - 3, g.y * 2 - 3, 6, 6); mctx.fillStyle = "#e0183a"; mctx.fillRect(g.x * 2 - 2, g.y * 2 - 2, 4, 4); }
    pings = pings.filter((p) => scene.time - p.t < 4);
    for (const p of pings) { mctx.strokeStyle = p.color; mctx.lineWidth = 2.5; mctx.beginPath(); mctx.arc(p.x * 2, p.y * 2, ((scene.time - p.t) % 1) * 24 + 2, 0, 7); mctx.stroke(); }
    const w = canvas.clientWidth, h = canvas.clientHeight, c = [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => scene.ground(x, y));
    mctx.strokeStyle = "#fff"; mctx.lineWidth = 2; mctx.beginPath();
    c.forEach((p, i) => (i ? mctx.lineTo(p.x * 2, p.y * 2) : mctx.moveTo(p.x * 2, p.y * 2))); mctx.closePath(); mctx.stroke();
  });
}
const createBitmap = (img: ImageData) => createImageBitmap(img);
const miniMove = (e: PointerEvent) => {
  const r = $("mapWrap").getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, w = mini.clientWidth;
  const c = Math.SQRT1_2, x = (dx * c + dy * c) / w + 0.5, y = (-dx * c + dy * c) / w + 0.5;
  if (x > -0.1 && y > -0.1 && x < 1.1 && y < 1.1) { scene.target.x = x * S.size; scene.target.z = y * S.size; }
};
$("mapWrap").addEventListener("pointerdown", (e) => { $("mapWrap").setPointerCapture(e.pointerId); miniMove(e); });
$("mapWrap").addEventListener("pointermove", (e) => { if (e.buttons) miniMove(e); });

// ---------- Bild für Bild ----------
let prev = performance.now(), wearAt = 0, gateAt = 0, fogAt = 0, uiAt = 0, miniAt = 0, slow = 0, frames = 0, autoQ = true;
function unitFrame(u: VUnit, now: number, dt: number): void {
  const k = Math.min(1, (now - u.at) / S.lag);
  u.x = u.sx + (u.tx - u.sx) * k; u.y = u.sy + (u.ty - u.sy) * k;
  if (!scene.inView(u.x, u.y)) return;
  let dd = u.tdir - u.dir;
  dd = Math.atan2(Math.sin(dd), Math.cos(dd));
  u.dir += dd * Math.min(1, dt * 12);
  const walking = u.anim === 1, high = partying(u.o);
  u.walk += ((walking ? 1 : 0) - u.walk) * Math.min(1, dt * 10);
  if (walking) u.phase += dt * S.mv * UNITS[u.t].speed * (u.t === "elephant" || u.t === "heroBeast" || u.t === "heroGiant" ? 1.9 : UNITS[u.t].mounted ? 3.1 : u.t === "ram" || u.t === "trader" ? 2.4 : 5.2);
  // Laufbild: passender Ablauf und Position darin
  let clip = "idle", p = (now / 5200) % 1;
  const time = now / 1000 + u.id * 0.37;
  if (walking) { clip = u.t === "villager" && u.carry ? ["", "carryF", "carryW", "carryG"][u.carry] : "walk"; p = u.phase / 6.2832; }
  else if (u.anim >= 2) {
    const farm = u.anim === 3 && S.buildingAt(u.x, u.y)?.t === "farm";
    clip = farm ? "farm" : ["", "", "chop", "pick", "mine", "build", "attack"][u.anim];
    const period = u.anim === 6 ? UNITS[u.t].cd / S.mv : u.anim === 3 ? 3.2 : 1.35;
    p = (time % period) / period;
    const beat = Math.floor(time / period + 0.5);
    if (beat !== u.beat) {
      u.beat = beat;
      const x = u.x + Math.cos(u.dir) * 0.6, y = u.y + Math.sin(u.dir) * 0.6;
      if (u.anim === 2) { scene.burst(x, y, 3, [0.5, 0.36, 0.22], 0.7, 0.5); at("chop", x, y); }
      else if (u.anim === 4) { scene.burst(x, y, 3, [1, 0.75, 0.3], 0.7, 0.4); at("mine", x, y); }
      else if (u.anim === 5) { scene.burst(x, y, 2, [0.6, 0.55, 0.48], 0.6, 0.4); at("build", x, y); }
      else if (u.anim === 6 && !UNITS[u.t].projectile) { scene.burst(x, y, 3, [1, 0.85, 0.6], 0.8, 0.6); at("sword", x, y); }
    }
  }
  scene.hero = u.tier >= 0 ? scene.heroModel(S.players[u.o].faction, u.tier) : "";
  if (!demo && (u.tier >= 0 || u.fx)) aureole(u, now);
  if (!demo && truce() > 0) lantern(u);
  if (u.tier >= 0 && now < (cheers.get(u.id) ?? 0)) { clip = "cheer"; p = 1 - (cheers.get(u.id)! - now) / 1500; }
  scene.spartan = u.t === "spear" && spartans(u.o) ? (u.id % 3 ? 1 : 2) : 0;
  if (scene.spartan && u.anim > 8) { clip = ["front", "back", "cheer", "talk"][u.anim - 9]; p = u.anim === 11 ? (time / 1.9) % 1 : (time / 3.4) % 1; if (u.anim === 11) p = ((now / 1000) / 1.9 + (u.id % 5) * 0.02) % 1; }
  if (high) {
    const B = scene.party().beat, odd = u.id % 3;
    if (u.anim === 7) { clip = u.t === "villager" ? ["build", "chop", "pick"][odd] : "attack"; p = B / 2 + odd * 0.17; u.dir += dt * (odd ? 0.7 : -1.1) * Math.sin(B * 0.4 + u.id); }
    else if (u.anim === 6 && u.t === "villager") clip = "chop";
    scene.guest = { c: NEON[(u.id + Math.floor(B / 8)) % 6], hop: u.anim === 7 ? 0.24 * Math.abs(Math.sin(B * Math.PI)) : walking ? 0.1 * Math.abs(Math.sin(B * Math.PI)) : 0, dancing: u.anim === 7, id: u.id, trip: u.anim === 8 ? (now / 4200 + u.id * 0.31) % 1 : -1 };
  }
  const age = S.stats[u.o]?.[0] ?? 1;
  if (eyes.body(u, age, clip, p) || eyes.hides(u)) return;
  scene.unit(u.t, age, u.id, u.x, u.y, u.dir, S.players[u.o].color, clip, p, Math.max(1, Math.ceil(u.hp / 34)), S.players[u.o].faction);
  scene.guest = null; scene.spartan = 0; scene.hero = "";
  if (u.burn) scene.flame(u.x, scene.height(u.x, u.y) + 0.35, u.y, 0.6, u.id, false);
}

// ---------- Sparta ----------
// Leonidas mit den Griechen, nach dem ersten Aufstieg (startSparta in sim.ts)
function spartans(o: number): boolean { return o >= 0 && S.stats[o]?.[8] === 1; }
const ABS = ["Fühl mal. Granit.", "Ist das ein Achterpack?", "Öl oder Schweiß?", "Bei mir war Beintag. Einmal.", "Hemden sind für Perser", "Spann noch mal an!", "Dein Schatten hat auch Bauchmuskeln", "Nur schwarze Suppe, kein Zucker", "Im Winter oben ohne? Natürlich.", "Respekt, Bruder. Respekt."];
let roarAt = -9e9, spokeAt = -9e9, cheering = false;
function roar(v: number, speak = false): void {
  const now = performance.now();
  if (now - roarAt < 2200) return;
  roarAt = now; warcry(v, speak && now - spokeAt > 5000);
  if (speak && now - spokeAt > 5000) spokeAt = now;
  for (const u of S.units.values()) if (bubbles.length < 7 && u.t === "spear" && spartans(u.o) && u.anim !== 12 && scene.inView(u.x, u.y, -0.2) && Math.random() < 0.4 && !bubbles.some((b) => b.id === u.id)) bubble(u.id, "Das ist Sparta!", 1700, "loud");
}
function agora(now: number): void {
  let line = false;
  for (const u of S.units.values()) {
    if (u.t !== "spear" || !spartans(u.o) || !scene.inView(u.x, u.y, -0.2)) continue;
    if (u.anim === 11 && [...S.units.values()].some((v) => v !== u && v.anim === 11 && Math.hypot(v.x - u.x, v.y - u.y) < 1.2)) line = true;
    if (u.anim === 12 && now > talkAt && bubbles.length < 4 && !bubbles.some((b) => b.id === u.id)) { talkAt = now + 1500 + Math.random() * 1500; bubble(u.id, fresh(ABS), 2900); }
    if (u.anim === 6 && Math.random() < 0.002) roar(0.7);
  }
  if (line && !cheering) roar(0.75, true);
  cheering = line;
}

// ---------- Helden ----------
/** Bis wann ein Held die Waffe hochreckt */
const cheers = new Map<number, number>();
const plates = new Map<number, HTMLElement>();
const HUE: Record<Hero["power"], [number, number, number]> = { rally: [1, 0.55, 0.2], shield: [0.45, 0.7, 1], arrows: [1, 0.8, 0.4], quake: [0.8, 0.7, 0.55], heal: [0.5, 1, 0.55], fear: [0.65, 0.35, 0.9], peace: [1, 1, 1], chaos: [1, 0.3, 0.8], riches: [1, 0.82, 0.25], word: [0.4, 0.9, 1], gadget: [0.75, 0.75, 0.8], flurry: [0.7, 1, 1], plan: [1, 0.85, 0.45] };
/** Schein um Helden, kleine Zeichen über allen, auf die eine Fähigkeit wirkt */
function aureole(u: VUnit, now: number): void {
  if (u.tier >= 0) {
    const giant = u.t === "heroGiant" || u.t === "heroBeast", r = (giant ? 1.05 : UNITS[u.t].mounted ? 0.85 : 0.62) + 0.04 * Math.sin(now / 320);
    scene.ring(u.x, u.y, r, "#ffc84a"); scene.light(u.x, u.y, 3.2, 0.4);
    if (u.fx & 1 && Math.random() < 0.3) scene.burst(u.x, u.y, 1, HUE.rally, 0.8, 0.6);
    return;
  }
  if (Math.random() > 0.12) return;
  const c = u.fx & 8 ? HUE.word : u.fx & 32 ? HUE.chaos : u.fx & 16 ? HUE.peace : u.fx & 4 ? HUE.fear : u.fx & 2 ? HUE.shield : HUE.rally;
  scene.puff(u.x + (Math.random() - 0.5) * 0.6, scene.height(u.x, u.y) + (u.fx & 40 ? 1.7 : 0.6), u.y + (Math.random() - 0.5) * 0.6, { vy: 0.7, grow: -0.05, max: 0.8, size: 0.13, r: c[0], g: c[1], b: c[2], a: 0.9 });
}
function powerShow(o: number, x: number, y: number, key: Hero["power"], tier: number, word: string): void {
  const c = HUE[key], h = heroesOf(S.players[o].faction)[tier], u = [...S.units.values()].find((q) => q.o === o && q.tier >= 0);
  if (u) { cheers.set(u.id, performance.now() + 1500); bubble(u.id, word || `${h.call}!`, word ? 3600 : 2000, "loud"); }
  play("horn", loud(x, y)); if (key === "quake" || key === "gadget") at("boom", x, y); if (key === "riches") play("gift", loud(x, y)); if (key === "heal" || key === "peace") play("bell", loud(x, y));
  // Welle vom Helden nach außen
  for (let r = 1; r <= HERO_REACH; r += 1.4) for (let k = 0; k < 7 * r; k++) {
    const a = (k / (7 * r)) * 6.283, px = x + Math.cos(a) * r * 0.5, py = y + Math.sin(a) * r * 0.5;
    if (k % 2) scene.puff(px, scene.height(px, py) + 0.3, py, { vx: Math.cos(a) * r * 0.8, vz: Math.sin(a) * r * 0.8, vy: 0.4, max: 1.1, size: key === "quake" ? 0.34 : 0.2, grow: 0.25, r: c[0], g: c[1], b: c[2], a: 0.6, lit: key !== "quake" });
  }
  if (key === "riches") for (let k = 0; k < 14; k++) scene.burst(x + (Math.random() - 0.5) * 6, y + (Math.random() - 0.5) * 6, 5, HUE.riches, 1.2, 2.4);
  if (key === "quake") navigator.vibrate?.(120);
}
/** Namensschilder über den Helden im Bild */
function nameplates(): void {
  const live = new Set<number>();
  if (mode === "game" && !ended && !partying(S.you)) for (const u of S.units.values()) {
    if (u.tier < 0 || !scene.inView(u.x, u.y, 0)) continue;
    live.add(u.id);
    let el = plates.get(u.id);
    if (!el) { el = document.createElement("div"); el.className = "plate"; el.textContent = heroesOf(S.players[u.o].faction)[u.tier].name; el.style.color = tint(u.o); hud.prepend(el); plates.set(u.id, el); }
    const p = scene.screen(u.x, u.t === "heroGiant" ? 4.6 : u.t === "heroBeast" ? 3.9 : UNITS[u.t].mounted ? 2.9 : 2.25, u.y);
    el.style.transform = `translate(${p.x.toFixed(0)}px, ${p.y.toFixed(0)}px) translate(-50%, -100%)`;
  }
  for (const [id, el] of plates) if (!live.has(id)) { el.remove(); plates.delete(id); }
}

// ---------- Weltfrieden ----------
const truce = (): number => S.stats[0]?.[11] ?? 0;
/** Lichtwelle, die weit übers Land läuft */
function peaceShow(x: number, y: number): void {
  if (!seen(x, y)) return;
  for (let r = 1; r <= 13; r += 1.5) for (let k = 0; k < 9 + r * 4; k++) {
    const a = (k / (9 + r * 4)) * 6.283 + r, px = x + Math.cos(a) * r * 0.4, py = y + Math.sin(a) * r * 0.4;
    scene.puff(px, scene.height(px, py) + 0.4, py, { vx: Math.cos(a) * r * 0.75, vz: Math.sin(a) * r * 0.75, vy: 0.5, max: 2.2, size: 0.2, grow: 0.12, r: 1, g: 0.93, b: 0.7, a: 0.6, lit: true });
  }
  scene.burst(x, y, 40, [1, 0.9, 0.55], 2.6, 1.4);
}
/** Im Frieden trägt jeder ein Licht */
function lantern(u: VUnit): void {
  if (UNITS[u.t].siege) return;
  const y = scene.height(u.x, u.y), a = u.dir + 0.5, px = u.x + Math.cos(a) * 0.38, py = u.y + Math.sin(a) * 0.38;
  scene.flame(px, y + (UNITS[u.t].mounted ? 1.7 : 1.05), py, 0.2, u.id, false);
  if (u.id % 2) scene.light(u.x, u.y, 2.2, 0.34);
}
/** Vier Kerzen, so viele brennen */
const wreath = (n: number) => `<span class="wreath" role="img" aria-label="${n} von ${PEACE.candles} Adventskerzen">${Array.from({ length: PEACE.candles }, (_, k) => `<i class="${k < n ? "lit" : ""}"></i>`).join("")}</span>`;

// ---------- Sprechblasen ----------
let bubbles: { el: HTMLElement; id: number; until: number }[] = [], talkAt = 0;
const fresh = (l: string[]): string => { const t = l.filter((q) => !bubbles.some((b) => b.el.textContent === q)); return t[(Math.random() * t.length) | 0]; };
function bubble(id: number, text: string, ms: number, cls = ""): void {
  if (mode !== "game" || ended) return;
  const el = document.createElement("div");
  el.className = `talk ${cls}`; el.textContent = text; el.style.transform = "translate(-999px, 0)"; hud.append(el);
  bubbles.push({ el, id, until: performance.now() + ms });
}
function chatter(now: number): void {
  bubbles = bubbles.filter((b) => {
    const u = S.units.get(b.id);
    if (!u || now > b.until) { b.el.remove(); return false; }
    const p = scene.screen(u.x, 2, u.y);
    const w = b.el.offsetWidth / 2 + 6, x = Math.max(w, Math.min(canvas.clientWidth - w, p.x));
    b.el.style.transform = `translate(${x.toFixed(0)}px, ${p.y.toFixed(0)}px) translate(-50%, -100%)`;
    return true;
  });
}

// ---------- Das Fest ----------
// Wer Agamemnon heißt, erlebt es nach dem ersten Aufstieg (startRave in sim.ts)
/** Spieler feiert gerade. Der Wert in den Eckdaten sind Zehntelsekunden seit Beginn, plus eins */
function partying(o: number): boolean { return o >= 0 && (S.stats[o]?.[7] ?? 0) > 0; }
const SOBER = new Set(["menu", "pause", "mute", "full", "quality", "help", "resign", "resign2", "none2", "shouts", "shout", "leave", "again"]);
const NOPE = ["Die hören dich nicht. Die Musik ist zu laut.", "„Nur noch dieses eine Lied!“", "Arbeiten? Heute? Hier?", "Dein Befehl steht nicht auf der Gästeliste.", "Der Türsteher sagt: Heute leider nicht.", "Niemand weiß mehr, wer hier regiert.", "Das Dorf hat gerade andere Pläne."];
const TALK = ["Welcher Tag ist heute?", "Nur noch ein Lied!", "Hat wer Kaugummi?", "Kein Foto!", "Ich liebe euch alle!", "Die Wand atmet", "Wer ist eigentlich Agamemnon?", "Ich höre Farben", "Wo ist die Garderobe?", "Die wirkt gar nicht. Oh. Doch.", "Montag komm ich nicht", "Trink mal Wasser!", "Das Rathaus vibriert so schön", "Brauchen wir das Dach noch?", "Ist das noch Dienstag?", "Hier riecht es nach Nebel", "Schwarz steht dir", "Afterhour im Lager!", "Mein Kiefer tanzt mit", "Ernte? Welche Ernte?"];
let partied = false, shrugAt = 0, partyT = 0;
function shrug(): void {
  if (performance.now() - shrugAt < 900) return;
  shrugAt = performance.now(); say(NOPE[(Math.random() * NOPE.length) | 0], ""); play("warn");
}
function sober(): void { hush(); partyT = 0; for (const b of bubbles) b.el.remove(); bubbles = []; hud.classList.remove("rave"); }
function festival(now: number, dt: number): void {
  let vol = 0, any = false;
  for (let o = 0; o < S.players.length; o++) {
    if (!partying(o)) continue;
    any = true;
    const R = scene.party(), mine = o === S.you;
    // Erst geht das Licht aus, dann fällt der Bass
    R.power = Math.max(0, Math.min(1, (S.stats[o][7] / 10 - 1.5) * 4));
    for (const b of S.buildings.values()) {
      if (b.o !== o || b.prog < 1 || eyes.open) continue;
      if (b.t === "tc") { if (mine) vol = 1; else if (seen(b.x, b.y)) vol = Math.max(vol, loud(b.x, b.y)); if (scene.inView(b.x, b.y, 0.6)) R.venue(b.x, b.y, b.size); }
      else if (b.size > 1 && b.t !== "farm" && b.t !== "gate" && scene.inView(b.x, b.y, 0.3)) R.annex(b.x, b.y, b.size, b.id);
    }
    vol *= R.power > 0 ? 1 : 0;
  }
  if (!any) { if (partyT) sober(); return; }
  partyT += dt;
  const beat = S.pause ? (techno(0), -1) : vol > 0 ? techno(vol * 1.5) : -1, R = scene.party();
  if (beat >= 0) R.beat = beat; else if (!S.pause) R.beat += dt * 2.2;
  // Sprechblasen
  if (now > talkAt && !S.pause && !ended && mode === "game") {
    talkAt = now + 700 + Math.random() * 900;
    const l = [...S.units.values()].filter((u) => partying(u.o) && scene.inView(u.x, u.y, -0.25) && !bubbles.some((b) => b.id === u.id));
    if (l.length && bubbles.length < 4) bubble(l[(Math.random() * l.length) | 0].id, fresh(TALK), 2900);
  }
}
/** Anzeige während des eigenen Fests. Liefert true, wenn sie die normale Leiste ersetzt */
function partyBars(): boolean {
  const on = partying(S.you);
  hud.classList.toggle("rave", on);
  if (!on) return false;
  let hp = 0, n = 0, guests = 0;
  for (const b of S.buildings.values()) if (b.o === S.you && b.t !== "wall") { hp += b.hp; n++; }
  for (const u of S.units.values()) if (mineU(u)) guests++;
  const left = Math.max(0, RAVE_SECONDS - S.stats[S.you][7] / 10), whole = n ? Math.round(Math.min(100 * left / RAVE_SECONDS, hp / n)) : 0;
  const r = `<span>Gäste ${guests}</span><span>Nüchtern 0</span><span>Dorf ${whole} % ganz</span>`;
  if (r !== lastRes) $("res").innerHTML = lastRes = r;
  const el = $("goal"), t = S.pause ? `Pause <button data-a="pause">Weiter</button>` : `<b class="club">Club Winterhain</b><small>Geöffnet, bis alles einstürzt</small>`;
  if (el.dataset.h !== t) { el.dataset.h = t; el.innerHTML = t; hud.classList.add("with-goal"); }
  return true;
}

// ---------- Mauern ----------
/** Mauerteile werden nur neu zusammengesetzt, wenn sich ein Gebäude ändert */
type Rampart = { model: string; gate: VBuilding | null; x: number; y: number; ry: number; len: number; b: VBuilding };
let parts: Rampart[] = [];
const openGates = new Set<number>();
function ramparts(): void {
  const F = S.forts(), s = S.size, out: Rampart[] = [], done = new Set<number>();
  const at = (x: number, y: number, o: number) => { const b = x >= 0 && y >= 0 && x < s ? F.get(y * s + x) : undefined; return b && S.players[b.o].team === S.players[o].team ? b : undefined; };
  for (const b of F.values()) {
    if (done.has(b.id)) continue;
    done.add(b.id);
    const w = `w${b.lvl + 1}_`;
    if (b.t === "gate") {
      // Ausrichtung nach den Nachbarn: das Tor liegt in der Flucht der Mauer
      const side = (list: [number, number][]) => list.filter(([x, y]) => at(x, y, b.o));
      const lr = side([[b.tx - 1, b.ty], [b.tx - 1, b.ty + 1], [b.tx + 2, b.ty], [b.tx + 2, b.ty + 1]]), tb = side([[b.tx, b.ty - 1], [b.tx + 1, b.ty - 1], [b.tx, b.ty + 2], [b.tx + 1, b.ty + 2]]);
      const flat = lr.length >= tb.length, line = flat ? lr.map((p) => p[1]) : tb.map((p) => p[0]), mid = line.length ? line.reduce((p, q) => p + q, 0) / line.length + 0.5 : flat ? b.y : b.x;
      out.push({ model: w + "gate", gate: b, x: flat ? b.x : mid, y: flat ? mid : b.y, ry: flat ? 0 : Math.PI / 2, len: 1, b });
      continue;
    }
    const n = (dx: number, dy: number) => at(b.tx + dx, b.ty + dy, b.o);
    const E = n(1, 0), W = n(-1, 0), N = n(0, -1), Z = n(0, 1);
    // Schräge Verbindung nur, wo es keine gerade gibt
    const NE = !N && !E && n(1, -1), SE = !Z && !E && n(1, 1), SW = !Z && !W && n(-1, 1), NW = !N && !W && n(-1, -1);
    const link = (dx: number, dy: number, ry: number) => out.push({ model: w + "wall", gate: null, x: b.x + dx / 2, y: b.y + dy / 2, ry, len: Math.hypot(dx, dy), b });
    if (E) link(1, 0, 0); if (Z) link(0, 1, Math.PI / 2); if (SE) link(1, 1, -Math.PI / 4); if (SW) link(-1, 1, Math.PI / 4);
    if (W?.t === "gate") link(-1, 0, 0); if (N?.t === "gate") link(0, -1, Math.PI / 2);
    // Pfosten an Enden, Ecken und alle paar Schritte
    const straight = (E && W && !N && !Z) || (N && Z && !E && !W) || (NE && SW && !NW && !SE) || (NW && SE && !NE && !SW);
    if (!straight || (b.tx + b.ty) % 7 === 0) out.push({ model: w + "post", gate: null, x: b.x, y: b.y, ry: 0, len: 1, b });
  }
  parts = out;
  // Schattenkarte nur, wenn Gebäude dazukommen oder verschwinden, nicht bei jedem Baufortschritt
  let key = S.buildings.size;
  for (const id of S.buildings.keys()) key = (key * 31 + id) | 0;
  if (key !== shadeKey) { shadeKey = key; scene.shade(S.buildings.values()); }
}
let shadeKey = 0;

function frame(now: number): void {
  requestAnimationFrame(frame);
  // Kampfansicht: 30 Bilder je Sekunde reichen
  if (eyes.open && now - prev < 30) return;
  const raw = (now - prev) / 1000, dt = Math.min(0.1, raw);
  prev = now;
  step(now, dt);
  // Ruckelt es dauerhaft, Grafik stufenweise vereinfachen
  if (autoQ && (mode === "game" || eyes.open) && !document.hidden && raw < 0.5) {
    slow += raw; frames++;
    if (frames >= 90) { 
      const fps = frames / slow;
      if (eyes.open) {
        // Schafft der Fernseher es auch in einfacher Grafik nicht, bestellt er die Kampfansicht ab. Eckdaten und Karte bleiben
        if (fps < 14 && scene.quality === 0) { link?.send({ t: "eyes", on: false }); eyes.close(); }
        else if (fps < 22 && scene.quality > 0) scene.setQuality(scene.quality - 1);
      } else if (fps < 28 && scene.quality > 0) scene.setQuality(scene.quality - 1);
      slow = frames = 0;
    }
  }
}
function step(now: number, dt: number): void {
  if (!S.size || (mode === "tv" && !eyes.open && !(ended && !S.units.size && $("tv").hidden))) return; // Fernseher: nur Kämpfe und die leere Landschaft hinter dem Ergebnis
  const cam = scene.target, hour = demo ? 316 : partying(S.you) || truce() ? 462 : S.tick / 10;
  scene.dim = !demo && partying(S.you) ? 0.42 : 1;
  scene.clock = Math.abs(scene.clock - hour) > 2 ? hour : scene.clock + (demo || S.pause ? 0 : dt);
  if (demo) { const st = S.starts[0], a = now / 14000; cam.x = st.x + Math.cos(a) * 3.5 + (canvas.clientWidth > 700 ? -4 : 0); cam.z = st.y + Math.sin(a) * 3.5 + (canvas.clientWidth > 700 ? 4 : canvas.clientHeight > canvas.clientWidth ? 5 : 0); if (canvas.clientWidth <= 700) cam.x += 5; }
  else if (!eyes.open && !ptrs.size) {
    if (Math.abs(glide.x) + Math.abs(glide.y) > 0.002) { cam.x += glide.x; cam.z += glide.y; const f = Math.pow(0.02, dt); glide.x *= f; glide.y *= f; }
    const kx = (keys.has("arrowright") || keys.has("d") ? 1 : 0) - (keys.has("arrowleft") || keys.has("a") ? 1 : 0), ky = (keys.has("arrowdown") || keys.has("s") ? 1 : 0) - (keys.has("arrowup") || keys.has("w") ? 1 : 0);
    if (kx || ky) { const v = scene.dist * dt * 0.8; cam.x += (kx + ky) * v; cam.z += (ky - kx) * v; }
  }

  if (now - wearAt > 700) {
    wearAt = now;
    for (const u of S.units.values()) if (u.anim === 1) scene.tread(u.x, u.y, 0.8, 5);
    for (const b of S.buildings.values()) if (b.t !== "wonder" && b.t !== "wall") scene.tread(b.x, b.y, b.size * 0.92, b.t === "farm" ? 190 : 175);
    scene.wearChanged();
  }
  if (now - gateAt > 250) {
    gateAt = now; openGates.clear();
    for (const b of S.buildings.values()) if (b.t === "gate" && b.prog >= 1) for (const u of S.units.values()) if (Math.abs(u.x - b.x) < 2.2 && Math.abs(u.y - b.y) < 2.2 && S.players[u.o].team === S.players[b.o].team) { openGates.add(b.id); break; }
  }
  if (now - fogAt > 200) { fogAt = now; if (!S.all) S.look(); }
  scene.updateFog(S.vis, S.explored, dt, S.all || scene.u.uFogOn.value < 0.5);

  eyes.frame(now, dt);
  scene.beginFrame();
  if (!demo) { festival(now, dt); agora(now); chatter(now); nameplates(); }
  scene.doves(!demo && !eyes.open && (truce() > 0 || S.stats.some((s) => s[10] > 0)), dt);
  for (const u of S.units.values()) {
    unitFrame(u, now, dt);
    const on = sel.has(u.id);
    if (on) scene.ring(u.x, u.y, u.t === "heroGiant" ? 1.2 : u.t === "heroBeast" ? 1.15 : UNITS[u.t].siege || u.t === "elephant" || u.t === "trader" ? 0.8 : UNITS[u.t].mounted ? 0.66 : u.t === "villager" ? 0.4 : 0.56, "#ffe2a8");
    if (!demo && !eyes.open && (on || u.tier >= 0 || (u.hurt && now - u.hurt < 4000)) && u.hp < 100) scene.bar(u.x, u.t === "heroGiant" ? 4.3 : u.t === "heroBeast" ? 3.6 : u.t === "elephant" ? 2.9 : UNITS[u.t].mounted ? 2.1 : 1.65, u.y, 0.9, u.hp / 100, S.ally(u.o) ? 0 : 1);
  }
  for (const b of S.buildings.values()) {
    if (b.t !== "wall" && b.t !== "gate" && scene.inView(b.x, b.y, 0.25)) scene.building(b.t, b.age, b.tx, b.ty, S.players[b.o].color, b.prog, b.id, b.lvl, S.players[b.o].faction);
    if (b.id === selB) scene.ring(b.x, b.y, b.size * 0.74, b.o === S.you ? "#ffffff" : "#ff8a7a");
    if (!demo && !eyes.open && b.prog < 1) scene.bar(b.x, b.t === "wall" ? 1.4 : 2.6, b.y, b.t === "wall" ? 0.7 : 1.6, b.prog, 2);
    else if (!demo && !eyes.open && !partying(b.o) && b.hp < 100 && (b.id === selB || (b.hurt && now - b.hurt < 6000))) scene.bar(b.x, b.t === "tc" ? 4.6 : b.t === "wall" ? 2.1 : 2.8, b.y, b.t === "wall" ? 0.9 : 2, b.hp / 100, S.ally(b.o) ? 0 : 1);
    if (b.prog >= 1 && Math.hypot(b.x - cam.x, b.y - cam.z) < scene.dist) {
      const y = scene.height(b.x, b.y);
      if (b.t === "house" && Math.random() < dt * 1.6) scene.smoke(b.x, y + 1.5, b.y);
      if (b.t === "tc" && Math.random() < dt * 2.2) scene.smoke(b.x, y + 2.8, b.y);
      if (b.t === "smithy" && Math.random() < dt * 3) scene.smoke(b.x - 0.3, y + 1.75, b.y - 0.3, true);
      if (b.t === "workshop" && Math.random() < dt * 1.6) scene.smoke(b.x, y + 1.7, b.y, true);
if (b.burn || (b.hp < 55 && b.t !== "farm")) scene.burning(b.x, b.y, b.size, TALL[b.t] || 0.4, b.id, b.burn ? 1 : (55 - b.hp) / 55, b.t !== "wall");
    }
  }
  for (const p of parts) if (scene.inView(p.x, p.y, 0.1)) scene.rampart(p.gate && openGates.has(p.gate.id) ? p.model + "_open" : p.model, p.x, p.y, p.ry, p.len, S.players[p.b.o].color, p.b.prog, S.players[p.b.o].faction);
  for (const g of S.gifts.values()) scene.present(g.x, g.y, g.id);
  const rb = S.own.get(selB);
  if (rb?.rally) { const [x, y] = rb.rally; scene.ring(x, y, 0.35 + Math.sin(scene.time * 5) * 0.06, "#ffd05a"); }
  markers = markers.filter((m) => scene.time - m.t < 0.55);
  for (const m of markers) scene.ring(m.x, m.y, 0.75 - (scene.time - m.t) * 1.1, m.color);
  if (placing?.t === "wall") {
    for (const [x, y] of wallLine(placing.x, placing.y, placing.x2, placing.y2)) scene.tile(x + 0.5, y + 0.5, S.tileFree(x, y) ? "#7be08a" : "#d8cba8");
    for (const [x, y] of [[placing.x, placing.y], [placing.x2, placing.y2]]) scene.ring(x + 0.5, y + 0.5, 0.8 + Math.sin(scene.time * 5) * 0.08, "#ffd05a");
  } else if (placing) {
    const n = BUILDINGS[placing.t].size;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) scene.tile(placing.x + i + 0.5, placing.y + j + 0.5, S.tileFree(placing.x + i, placing.y + j) || (placing.t === "gate" && gateSpot(placing.x + i, placing.y + j)) ? "#7be08a" : "#ff4a3d");
    scene.building(placing.t, S.me.age, placing.x, placing.y, S.players[S.you].color, 1, 1, placing.t === "tower" ? S.me.towers : placing.t === "castle" ? S.me.castles : S.me.walls, fac());
  }
  iconJobs.shift()?.();
  scene.render(dt);

  if (mode === "game" && !hud.hidden) {
    if (now - uiAt > 220) { uiAt = now; drawBars(); }
    if (now - miniAt > 330) { miniAt = now; drawMini(); }
  }
}

// ---------- Los geht's ----------
new ResizeObserver(() => { scene.resize(); scene.placeCamera(); }).observe(canvas);
canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); location.reload(); });
void NODES;
async function boot(): Promise<void> {
  // Schwächere Handys gleich eine Stufe niedriger starten
  if (phone) scene.setQuality(1); else scene.resize();
  try { hasServer = location.protocol.startsWith("http") && (await fetch("/health", { signal: AbortSignal.timeout(2500) })).ok; } catch { hasServer = false; }
  screen.innerHTML = `<div class="start"><h1>Winterreich</h1><p class="lead">Die Welt wird geladen</p><div class="load"><i id="bar"></i></div></div>`;
  try {
const part = [0, 0], bar = (k: number) => (f: number) => { part[k] = f; const b = document.getElementById("bar"); if (b) b.style.width = `${(part[0] + part[1]) * 50}%`; };
    const [base] = await Promise.all([loadPack("world/", "models", phone, sharp(), bar(0)).then((p) => { scene.setAssets(p); return p; }), new Promise((ok) => setTimeout(ok, 0)).then(() => ensure(home, bar(1)))]);
    void base;
  } catch (err) {
    console.error(err);
    screen.innerHTML = `<div class="start"><h1>Winterreich</h1><p class="lead">Die Spielwelt konnte nicht geladen werden. Prüfe die WLAN-Verbindung zum Host-Handy.</p><button class="cta" onclick="location.reload()">Neu laden</button></div>`;
    return;
  }
  backdrop();
  // Fernseher: einmal vorab zeichnen, sonst stockt es, wenn der erste Kampf beginnt
  if (watching) scene.setQuality(Math.min(1, scene.quality));
  if (watching) step(performance.now(), 0.016);
  if (hasServer && watching) joinRoom(room || roomCode(), true);
  else if (hasServer && room && name) joinRoom(room);
  else menu();
  requestAnimationFrame(frame);
}
void boot();

// Für automatische Tests und Bildschirmfotos
Object.assign(window, { wr: { heroes: heroesOf, S, scene, eyes, ensure, extra: () => Promise.all([packs.get(SPARTA), ...[...packs].filter(([k]) => k >= HEROIC).map(([, q]) => q)]), sel, select, act, tap, step, send, get link() { return link; }, get mode() { return mode; } } });
