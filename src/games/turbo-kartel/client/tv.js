// TV-Client: Netzwerk, Interpolation, Kameras, Zeichnen
import * as THREE from "three";
import { Sound } from "./audio.js";
import { Effects } from "./fx.js";
import { gridFor, Hud } from "./hud.js";
import { ITEM_NAMES } from "../../../../public/games/turbo-kartel/icons.js";
import { grain } from "./lite.js";
import { Post } from "./post.js";
import { Fleet, riderKey, Weapons } from "./vehicles.js";
import { pointAt, TRACKS as tracks, wrapAngle } from "../track";
import { SHOT_SPEED } from "../engine";
import { buildWorld } from "./world.js";

const el = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const hud = new Hud(), sound = new Sound();
const DRIFT_COLORS = ["#cfe3ff", "#5eead4", "#ffb020", "#ff4fd8"];

// --- Renderer & Qualität -------------------------------------------------
// pixels: Obergrenze der Bildpunkte, damit 4K-Fernseher nicht das Vierfache rechnen
// lite: 2 = überall einfache Beleuchtung (lite.js), 1 = nur auf Mattem, 0 = alles physikalisch
const QUALITY = [
  { name: "sparsam", pixels: 0.52e6, samples: 0, post: false, shadows: false, view: 0.6, reflections: false, lite: 2 },
  { name: "niedrig", pixels: 0.925e6, samples: 0, post: false, shadows: false, view: 0.75, reflections: false, lite: 2 },
  { name: "mittel", pixels: 1.3e6, samples: 2, post: true, shadows: false, view: 1, reflections: false, lite: 1 },
  { name: "hoch", pixels: 3.2e6, samples: 4, post: true, shadows: true, view: 1, reflections: true, lite: 0 },
];
const forced = ["eco", "low", "mid", "high"].indexOf(params.get("q"));
/** Fernseher-Browser haben schwache Grafikchips; die gefundene Stufe gilt, bis der Tab geschlossen wird */
const saved = (() => { try { const s = JSON.parse(sessionStorage.getItem("kartGrafik")); return QUALITY[s?.quality] ? s : null; } catch { return null; } })();
const weak = /smart-?tv|smarttv|tizen|web0s|webos|hbbtv|bravia|aft[a-z]|android tv|googletv|crkey|vidaa|viera/i.test(navigator.userAgent);
let quality = forced >= 0 ? forced : saved?.quality ?? (weak ? 1 : 2);
let autoQuality = forced < 0;
/** Anteil der Bildpunkte einer Stufe, wird im Rennen laufend nachgeregelt */
const MIN_SHARE = 0.45;
let share = forced < 0 && saved?.share >= MIN_SHARE && saved.share <= 1 ? saved.share : 1;
/** Gleichmäßige 30 Bilder statt schwankender 35 bis 45; gilt höchstens für ein Rennen */
let halfRate = false;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: el("gl"), antialias: !QUALITY[quality].post, powerPreference: "high-performance" });
} catch (e) {
  el("status").textContent = "Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.";
  throw e;
}
renderer.debug.checkShaderErrors = params.has("debug"); // die Prüfung hält den Bildaufbau an
renderer.toneMapping = THREE.CustomToneMapping; // Kurve in lite.js
renderer.shadowMap.enabled = true; // geschaltet wird über das Sonnenlicht
renderer.shadowMap.type = THREE.PCFShadowMap;

let post = null; // Nachbearbeitung, nur mittel und hoch

function applyQuality() {
  const q = QUALITY[quality];
  post?.dispose();
  post = q.post ? new Post(renderer, q.samples) : null;
  const sharp = q.lite ? 1 : 4; // flach betrachteter Asphalt bleibt schärfer, kostet aber je nach Stufe 10 bis 30 % des Bildes
  if (grain.value.anisotropy !== sharp) { grain.value.anisotropy = sharp; grain.value.needsUpdate = true; }
  resize();
  if (world) applyDetail(); else loadTrack(trackIndex);
}

/** Kulisse ausdünnen: mehr Ansichten zeichnen jeweils weniger, damit die Summe bezahlbar bleibt. thin kommt aus der Messung dazu. */
let thin = 0;
const thinness = () => Math.min(3, thin + (views.length > 4 ? 2 : views.length > 2 ? (QUALITY[quality].lite > 1 ? 2 : 1) : views.length > 1 && QUALITY[quality].lite > 1 ? 1 : 0));

/** Ohne Neubau der Welt, damit das Umschalten im Rennen nicht hängt */
function applyDetail() {
  const { lite } = QUALITY[quality];
  world.setDetail(QUALITY[quality], thinness());
  world.setLite(lite);
  fx.setLimit(lite > 1 ? 1000 : Infinity);
  document.body.classList.toggle("lite", lite > 1);
  warm = true;
  if (post) post.strength = world.theme.bloom;
}

/** Kantenlänge des genutzten Bildausschnitts. Ohne Nachbearbeitung bleibt die Bildfläche gleich groß und wird nur
 *  teilweise bemalt; CSS zieht den Teil auf. So kostet das Nachregeln nichts, neu anlegen würde kurz hängen. */
let zoom = 1;
function applyShare() {
  if (post) { resize(); return; }
  zoom = Math.sqrt(share);
  el("gl").style.width = el("gl").style.height = `${100 / zoom}%`;
}

/** Größe, in der das Bild wirklich erscheint. innerHeight weicht auf Tablets und Fernsehern davon ab, etwa durch Browserleisten */
let wide = 1, high = 1;
function resize() {
  wide = Math.max(1, document.body.clientWidth);
  high = Math.max(1, document.body.clientHeight);
  zoom = 1;
  el("gl").style.width = el("gl").style.height = "";
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, Math.sqrt((QUALITY[quality].pixels * (post ? share : 1)) / (wide * high))));
  renderer.setSize(wide, high, false);
  post?.setSize(renderer.domElement.width, renderer.domElement.height);
  if (!post) applyShare();
}
addEventListener("resize", resize);
if (window.ResizeObserver) new ResizeObserver(() => { if (document.body.clientWidth !== wide || document.body.clientHeight !== high) resize(); }).observe(document.body);

// --- Welt ------------------------------------------------------------------
let trackIndex = 0, track = null, world = null, fx = null, fleet = null, weapons = null;
let warm = false; // Neues in der Szene: vorab übersetzen und hochladen
const riders = new Map(), traps = new Map();
let ride = "car"; // womit auf dieser Strecke gefahren wird
let bolts = new Map(); // fliegende Bolzen, zwischen zwei Paketen berechnet

function loadTrack(i) {
  trackIndex = i;
  track = tracks[i];
  for (const s of riders.values()) s.dispose();
  riders.clear();
  traps.clear();
  world?.dispose();
  world = buildWorld(track);
  world.environment(renderer);
  fx = new Effects(world.scene);
  const { tractor, country } = world.theme, around = { clock: world.clock, shade: world.shade, env: world.envTarget.texture };
  ride = tractor ? "tractor" : "car";
  fleet = new Fleet(ride, around, { night: !country });
  weapons = new Weapons(around);
  bolts.clear();
  world.scene.add(fleet.group, weapons.group);
  renderer.toneMappingExposure = world.theme.exposure;
  applyDetail();
  hud.setTrack(track);
  sound.mode = i % 3;
  sound.farm = Boolean(world.theme.tractor);
}

// --- Netzwerk ----------------------------------------------------------------
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const random = (n) => Array.from({ length: n }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
const pid = "tv-" + random(10);
/** Puffer in Sekunden: so klein wie möglich, so groß wie das WLAN schwankt */
let delay = 0.075, jitter = 0.02;
let ws = null, buffer = [], offset = null, state = null, advertised = location.host;
const pending = []; // Ereignisse, fällig zum Renderzeitpunkt

const send = (msg) => { if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg)); };

function connect() {
  const q = new URLSearchParams({ pid, watch: "1" });
  ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/ws/turbo-kartel?${q}`);
  ws.onopen = () => { el("status").textContent = ""; buffer = []; offset = null; };
  ws.onclose = () => { el("status").textContent = "Verbindung verloren, verbinde neu…"; setTimeout(connect, 1500); };
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.type === "state") receive(msg);
  };
}

function receive(msg) {
  const now = performance.now() / 1000, t = msg.tick / msg.rate, o = now - t;
  // offset folgt den schnellsten Paketen; was später kommt, ist Schwankung und wird über den Puffer ausgeglichen
  if (offset === null || Math.abs(o - offset) > 0.5) offset = o;
  else offset += (o - offset) * (o < offset ? 0.1 : 0.01);
  jitter = Math.max(jitter * 0.995, Math.min(0.15, o - offset));
  const need = 1.2 / msg.rate + jitter;
  delay += (need - delay) * (need > delay ? 0.06 : 0.01);
  if (msg.phase === "countdown" && msg.count !== state?.count && msg.count > 0 && msg.count < 4) {
    hud.center(String(msg.count));
    sound.event({ t: "count", v: msg.count });
  }
  if (msg.phase === "countdown" && state?.phase !== "countdown") { settle = now + 1.2; newRace(); }
  if (msg.phase === "playing" && state?.phase === "countdown") {
    hud.center("LOS!");
    sound.event({ t: "count", v: 0 });
  }
  if (msg.track !== trackIndex) { loadTrack(msg.track); buffer = []; }
  msg.t = t;
  msg.byId = new Map(msg.karts.map((k) => [k.id, k]));
  for (const e of msg.events) pending.push({ ...e, at: t });
  if (pending.length > 200) pending.splice(0, 100);
  buffer.push(msg);
  if (buffer.length > 40) buffer.shift();
  state = msg;
  sound.intense = msg.phase === "playing" || msg.phase === "countdown";
  hud.panels(msg, tracks, send);
}

function showJoin() {
  const url = `${location.protocol}//${advertised}/join`;
  el("joinUrl").textContent = url;
  const qr = window.qrcode(0, "M");
  qr.addData(url);
  qr.make();
  el("qr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}
function refreshHost() {
  if (!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname)) return;
  fetch("/api/info").then((r) => r.json()).then((i) => {
    if (i.advertisedHost && i.advertisedHost !== advertised) { advertised = i.advertisedHost; showJoin(); }
  }).catch(() => {});
}
showJoin();
refreshHost();
setInterval(refreshHost, 15000);

/** Interpolierte Fahrzeuge zum Zeitpunkt t */
function sample(t) {
  let i = buffer.length - 1;
  while (i > 0 && buffer[i].t > t) i--;
  // Fehlt das nächste Paket noch, kurz in gleicher Richtung weiterfahren statt stehen zu bleiben
  if (i > 0 && i === buffer.length - 1) i--;
  const a = buffer[i], b = buffer[i + 1] ?? a;
  const u = b === a ? 0 : Math.max(0, Math.min(3, (t - a.t) / (b.t - a.t)));
  const flying = new Map(), gap = (b.t - a.t) || 1 / 30;
  for (const x of b.shots ?? []) {
    const p = a.shots?.find((o) => o.id === x.id), w = 1 - u;
    flying.set(x.id, p ? { ...x, x: x.x + (p.x - x.x) * w, y: x.y + (p.y - x.y) * w, z: x.z + (p.z - x.z) * w } : { ...x, x: x.x - Math.sin(x.h) * SHOT_SPEED * gap * w, z: x.z - Math.cos(x.h) * SHOT_SPEED * gap * w });
  }
  if (fx && inPlay()) for (const [id, o] of bolts) if (!flying.has(id)) fx.burst(o, o.c ?? "#ffd166", 22, 11, { life: 0.45, size: 0.4 });
  bolts = flying;
  return b.karts.map((k) => {
    const p = a.byId.get(k.id);
    if (!p || Math.hypot(p.x - k.x, p.z - k.z) > 9) return k;
    const m = (f) => p[f] + (k[f] - p[f]) * u;
    let ds = k.s - p.s;
    if (Math.abs(ds) > track.length / 2) ds -= Math.sign(ds) * track.length;
    return { ...k, x: m("x"), y: m("y"), z: m("z"), v: m("v"), spin: m("spin"), steer: m("steer"), s: p.s + ds * u, h: p.h + wrapAngle(k.h - p.h) * u };
  });
}

const inPlay = () => state?.phase === "playing";
/** Bolzen, Ölflecken und Magnetfallen */
function drawWeapons(now, dt) {
  weapons.draw(bolts, state.traps, now, (at) => pointAt(track, at));
  for (const o of bolts.values()) if (Math.random() < dt * 60) fx.emit(o.x, o.y, o.z, 0, 0.6, 0, o.c ?? "#ffd166", 0.4, 0.9);
  const live = new Map(state.traps.filter((x) => x.s === undefined).map((x) => [x.id, x]));
  for (const [id, x] of traps) if (!live.has(id)) { fx.burst(x, "#ff3d6e", 30, 11); traps.delete(id); }
  for (const [id, x] of live) traps.set(id, x);
}

// --- Fahrzeuge -------------------------------------------------------------------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
const FIRE_HOT = new THREE.Color("#ff9a3c"), FIRE_COLD = new THREE.Color("#7fd0ff");
const TYRE_SMOKE = "#c9ccd2";

function updateRider(k, index, count, time, dt) {
  let s = riders.get(k.id);
  if (s && s.key !== riderKey(k)) { s.dispose(); s = null; }
  if (!s) {
    s = fleet.rider(k);
    s.fire = world.theme.country ? FIRE_HOT : FIRE_COLD.clone().lerp(s.tint, 0.5);
    warm = true;
    riders.set(k.id, s);
  }
  if (state.phase === "lobby") {
    // Aufstellung an der Startlinie
    const p = pointAt(track, 5 + (index % 2) * 1.5, (index - (count - 1) / 2) * Math.min(3.6, 17 / count));
    Object.assign(k, { x: p.x, y: p.y, z: p.z, h: p.h, s: 5, v: 0 });
  }
  s.k = k;
  const g = pointAt(track, k.s);
  const height = k.y - (g.y + 0);
  const rel = wrapAngle(k.h - g.h);
  s.pitch = damp(s.pitch, k.air ? Math.max(-0.35, Math.min(0.35, -(k.y - (s.lastY ?? k.y)) / Math.max(dt, 0.001) * 0.018)) : -Math.atan(g.slope) * Math.cos(rel), 10, dt);
  s.roll = damp(s.roll, k.air ? 0 : -Math.atan(g.bank) * Math.cos(rel), 10, dt);
  s.lastY = k.y;
  // Der Aufbau neigt sich nach außen, hebt beim Schub die Nase und taucht beim Bremsen ein
  const push = (k.v - (s.lastV ?? k.v)) / Math.max(dt, 0.001);
  s.lastV = k.v;
  s.lean = damp(s.lean, -k.steer * 0.045 - k.drift * 0.045, 9, dt);
  s.dive = damp(s.dive, k.air ? 0 : Math.max(-0.05, Math.min(0.045, -push * 0.0016)), 7, dt);
  s.turn = (s.turn + k.v * dt) % 1000;
  s.yaw = damp(s.yaw, -k.drift * 0.24 - k.steer * 0.08, 5, dt);
  s.root.position.set(k.x, k.y + 0.02, k.z);
  s.root.rotation.set(s.pitch, k.h, s.roll);
  const trick = Math.min(1, (time - s.trickAt) / 0.6);
  s.body.rotation.set(0, s.yaw + (k.spin > 0 ? (1 - k.spin / 1.1) * Math.PI * 4 : 0), trick < 1 ? trick * Math.PI * 2 : 0);
  s.blink = k.safe && k.spin <= 0 && Math.sin(time * 38) > 0.4;
  s.flame = damp(s.flame, k.boost > 0 ? 1.8 : 0, 12, dt);
  s.shield = k.shield > 0 && (k.shield > 1.2 || Math.sin(time * 26) > -0.2);
  fleet.pose(s, k, time);

  const grounded = !k.fall && !(k.air && track.gaps.some(([a, b]) => k.s > a && k.s < b));
  const right = [-Math.cos(g.h), Math.sin(g.h)], d = (k.x - g.x) * right[0] + (k.z - g.z) * right[1];
  k.d = d;
  s.under.position.set(k.x, g.y + g.bank * d + 0.06, k.z);
  s.under.rotation.set(-Math.atan(g.slope), k.h + s.yaw, -Math.atan(g.bank), "YXZ");
  s.under.scale.setScalar(grounded ? Math.max(0.35, 1 - Math.max(0, height) * 0.12) : 0);
  s.under.updateMatrix();

  // Teilchen
  const fwd = [Math.sin(k.h + s.yaw), Math.cos(k.h + s.yaw)], side = [-fwd[1], fwd[0]];
  const at = (back, lr, up) => V(k.x - fwd[0] * back + side[0] * lr, k.y + up, k.z - fwd[1] * back + side[1] * lr);
  const tractor = ride === "tractor", dust = world.theme.dust, off = Math.abs(d) > track.halfWidth;
  s.emit = (s.emit ?? 0) + dt * 60;
  while (s.emit >= 1) {
    s.emit--;
    const back = k.v * 0.45, r = () => Math.random() - 0.5;
    if (k.boost > 0) {
      const p = tractor ? at(-1.2, 0.36, 2.4) : at(2.5, r() < 0 ? -0.3 : 0.3, 0.45);
      fx.emit(p.x, p.y, p.z, fwd[0] * back + r() * 3, tractor ? 3 : r() * 2, fwd[1] * back + r() * 3, Math.random() < 0.6 ? "#ffb35c" : k.color, 0.35, 0.6);
    }
    if (tractor && !k.fall && Math.random() < 0.16 + (k.boost > 0 ? 0.4 : 0)) { // Rauchwölkchen aus dem Rohr
      const p = at(-1.2, 0.36, 2.35);
      fx.emit(p.x, p.y, p.z, fwd[0] * k.v * 0.8 + r(), 2.2 + Math.random() * 1.6, fwd[1] * k.v * 0.8 + r(), k.boost > 0 ? "#3c3a3a" : "#6d6a68", 0.9, 0.5, -1, 0.5);
    }
    if (k.drift && !k.air) {
      const wheel = Math.random() < 0.5 ? -0.95 : 0.95, p = at(1.5, wheel, 0.2);
      if (Math.random() < 0.55) fx.emit(p.x, p.y, p.z, fwd[0] * back * 0.5 + r() * 2, 0.8 + Math.random(), fwd[1] * back * 0.5 + r() * 2, off && dust ? dust[0] : TYRE_SMOKE, 0.7, 0.7, -0.6, 0.3);
      if (k.lvl && Math.random() < 0.35 + k.lvl * 0.2) fx.emit(p.x, p.y, p.z, fwd[0] * back * 0.6 + r() * 4, 1.5 + Math.random() * 3, fwd[1] * back * 0.6 + r() * 4, DRIFT_COLORS[k.lvl], 0.35, 0.3 + k.lvl * 0.06, 14);
    } else if (!k.air && dust && k.v > 12 && Math.random() < (off ? 0.7 : 0.05)) { // aufgewirbelter Staub, Laub bzw. Sand
      const p = at(1.6, r() * 2, 0.25);
      fx.emit(p.x, p.y, p.z, fwd[0] * back * 0.7 + r() * 4, 1 + Math.random() * 1.6, fwd[1] * back * 0.7 + r() * 4, dust[Math.random() < 0.5 ? 0 : 1], 0.8, off ? 0.8 : 0.35, 1, off ? 0.4 : 0.3);
    }
    if (k.spin > 0 && Math.random() < 0.5) { const p = at(0, r() * 2, 1.8); fx.emit(p.x, p.y, p.z, r() * 4, 3, r() * 4, "#ffd166", 0.5, 0.4); }
  }
  const lights = tractor ? 1.1 : 0.66;
  fx.trail(k.id, [at(2.2, -0.74, lights), at(2.2, 0.74, lights)], "#ff2436", k.boost > 0 ? 1.4 : 0);
  return s;
}

function handleEvent(e, time) {
  const s = riders.get(e.id);
  if (!s?.k) return;
  const p = s.root.position, view = views.findIndex((v) => v.mode === "chase" && v.id === e.id);
  switch (e.t) {
    case "spark": fx.burst(p, "#ffd34d", 12, 7, { life: 0.5, size: 0.4 }); break;
    case "boost": if (view >= 0) views[view].kick = 1; break;
    case "hit": fx.burst(p, "#ff5c7a", 40, 13); fx.burst(p, "#ffd166", 25, 9); break;
    case "block": fx.shockwave(p, s.k.color, 4); fx.burst(p, s.k.color, 25, 10); break;
    case "shot": fx.burst(V(p.x + Math.sin(s.k.h) * 2.4, p.y, p.z + Math.cos(s.k.h) * 2.4), "#ffe2a8", 12, 7, { life: 0.25, size: 0.45 }); break;
    case "wave": fx.shockwave(p, "#a78bfa"); fx.shockwave(p, s.k.color, 15); break;
    case "land": fx.burst(p, world.theme.dust?.[0] ?? TYRE_SMOKE, 16, 7, { up: 0.15, size: 0.7, gravity: 1, solid: 0.4 }); break;
    case "bump": fx.burst(p, "#ffe2a8", 10, 8, { life: 0.35, size: 0.25 }); break;
    case "trick": s.trickAt = time; break;
    case "finish": for (const c of ["#ffd166", "#ff7a3d", "#5eead4", "#f0359c"]) fx.burst(p, c, 45, 17, { life: 1.6, up: 1 }); break;
  }
  if (view < 0) return;
  sound.event(e, ride);
  if (e.t === "hit" || e.t === "bump" || e.t === "land") views[view].shake = Math.max(views[view].shake, e.t === "hit" ? 1 : 0.35);
  if (e.t === "lap") hud.note(view, e.v === state.laps ? "Letzte Runde!" : `Runde ${e.v}`);
  if (e.t === "finish") hud.note(view, `${s.k.place}. Platz!`);
  if (e.t === "hit") hud.note(view, e.v === "oel" ? "Ausgerutscht!" : "Erwischt!", "#ff5c7a");
  if (e.t === "block") hud.note(view, "Abgewehrt!", "#8ff7cf");
  if (e.t === "trick") hud.note(view, "Trick!", "#5eead4");
  if (e.t === "item") hud.note(view, ITEM_NAMES[e.v], "#ffffff");
}

// --- Kameras & Splitscreen -----------------------------------------------------------
let views = [], cols = 1, rows = 1;
const makeView = (mode, id) => ({ mode, id, cam: new THREE.PerspectiveCamera(68, 1, 0.3, 2200), yaw: null, shake: 0, kick: 0, y: 0, roll: 0, slope: 0 });

function arrangeViews(karts) {
  let want;
  const people = karts.filter((k) => !k.bot);
  if (state.phase === "lobby") want = [["orbit", "lobby"]];
  else if (state.phase === "finished") want = [["winner", karts.find((k) => k.place === 1)?.id]];
  else {
    want = people.map((k) => ["chase", k.id]);
    [cols, rows] = gridFor(want.length);
    for (let i = 1; want.length < cols * rows; i++) want.push(["board", `B${i}`]); // freie Felder: Karte und Rangliste statt einer weiteren 3D-Ansicht
  }
  if (want.length === 1) cols = rows = 1;
  const before = views.length;
  views = want.map(([mode, id]) => views.find((v) => v.mode === mode && v.id === id) ?? makeView(mode, id));
  hud.layout(views, cols, rows);
  if (views.length !== before) thin = 0;
  world.setDetail(QUALITY[quality], thinness());
  world.setShadows(QUALITY[quality].shadows && views.length <= 2); // je Ansicht ein eigener Schattendurchlauf
}

function moveCamera(v, time, dt, aspect) {
  const cam = v.cam;
  const people = state.karts.filter((k) => !k.bot).length;
  if (v.mode === "orbit") {
    if (people) { // Fahrzeuge vorführen
      const p = pointAt(track, 5), a = p.h + Math.sin(time * 0.22) * 0.75, r = Math.min(22, 11 + people * 2.2);
      cam.position.set(p.x + Math.sin(a) * r, p.y + 3.6, p.z + Math.cos(a) * r);
      cam.lookAt(p.x, p.y + 1.6, p.z);
      cam.setViewOffset(100, 100, aspect < 1 ? 0 : -14, aspect < 1 ? -18 : -4, 100, 100); // Platz für das Menü links, im Hochformat oben
    } else { // Streckenflug
      const p = pointAt(track, time * 26, Math.sin(time * 0.3) * 12), q = pointAt(track, time * 26 + 45);
      cam.position.set(p.x, p.y + 11 + Math.sin(time * 0.4) * 4, p.z);
      cam.lookAt(q.x, q.y + 1, q.z);
      cam.clearViewOffset();
    }
    cam.fov = 58;
  } else {
    const k = riders.get(v.id)?.k;
    if (!k) return;
    v.shown = k;
    if (v.mode === "winner") {
      const a = k.h + Math.PI + Math.sin(time * 0.3) * 1.2 + Math.PI * 0.8;
      cam.position.set(k.x + Math.sin(a) * 9, k.y + 3.2, k.z + Math.cos(a) * 9);
      cam.lookAt(k.x, k.y + 1.4, k.z);
      cam.setViewOffset(100, 100, -18, 0, 100, 100);
      cam.fov = 55;
    } else {
      if (v.yaw === null || Math.hypot(cam.position.x - k.x, cam.position.z - k.z) > 30) { v.yaw = k.h; v.y = k.y; v.slope = pointAt(track, k.s).slope; }
      // Teils dem Fahrzeug, teils dem Straßenverlauf folgen: Lenkzuckungen bewegen das Fahrzeug, nicht das ganze Bild
      const ahead = wrapAngle(pointAt(track, k.s + 9).h - k.h);
      const guide = Math.abs(ahead) < 1.2 ? ahead * 0.45 : 0;
      v.yaw += wrapAngle(k.h + guide - k.drift * 0.08 - v.yaw) * (1 - Math.exp(-5 * dt));
      v.y = k.fall ? v.y : damp(v.y, k.y, 12, dt);
      const f = [Math.sin(v.yaw), Math.cos(v.yaw)];
      v.kick = Math.max(0, v.kick - dt * 1.2);
      v.shake = Math.max(0, v.shake - dt * 2.2);
      const sh = v.shake * v.shake * 0.3, back = 6.6 + Math.abs(k.v) * 0.025 + v.kick * 1.1;
      const slope = (v.slope = damp(v.slope, pointAt(track, k.s).slope, 6, dt));
      cam.position.set(k.x - f[0] * back + Math.sin(time * 47) * 0.5 * sh, v.y + 3.35 - slope * back * 0.6 + Math.sin(time * 61) * 0.5 * sh, k.z - f[1] * back);
      cam.lookAt(k.x + f[0] * 7, v.y + 1.3 + slope * 6, k.z + f[1] * 7);
      v.roll = damp(v.roll, -k.steer * 0.012 - k.drift * 0.014, 4, dt);
      cam.rotateZ(v.roll);
      const base = aspect < 1.1 ? 80 : aspect > 2.2 ? 56 : 66;
      v.fov = damp(v.fov ?? base, base + (k.boost > 0 ? 14 : 0) + Math.max(0, k.v - 30) * 0.3, 6, dt);
      cam.fov = v.fov;
    }
  }
  cam.aspect = aspect; // erst hier: setViewOffset stellt es auf 1 : 1, dann wäre das Bild verzerrt
  cam.updateProjectionMatrix();
}

function drawViews(target) {
  const full = target ? target.height : renderer.domElement.height;
  const w = Math.floor((target ? target.width : renderer.domElement.width) * zoom), h = Math.floor(full * zoom);
  const pr = renderer.getPixelRatio();
  renderer.setRenderTarget(target);
  renderer.autoClear = true;
  world.settle();
  const tags = views.length > 2 ? 45 : 75;
  let filled = null; // wer in den Zeichenlisten gerade fehlt
  views.forEach((v, i) => {
    if (v.mode === "board") return;
    const vw = Math.floor(w / cols), vh = Math.floor(h / rows), x = (i % cols) * vw, y = full - (Math.floor(i / cols) + 1) * vh;
    if (target) {
      target.viewport.set(x, y, vw, vh);
      target.scissor.set(x, y, vw, vh);
      target.scissorTest = true;
      renderer.setRenderTarget(target);
    } else {
      renderer.setViewport(x / pr, y / pr, vw / pr, vh / pr);
      renderer.setScissor(x / pr, y / pr, vw / pr, vh / pr);
      renderer.setScissorTest(true);
    }
    const chase = v.mode === "chase";
    const hidden = new Set();
    for (const [id, s] of riders) {
      // Fahrzeuge direkt vor der Linse ausblenden
      if (chase && id !== v.id && s.root.position.distanceTo(v.cam.position) < 5.4) hidden.add(id);
      s.label.visible = !s.blink && !hidden.has(id) && (chase ? id !== v.id && Math.hypot(s.k.x - v.cam.position.x, s.k.z - v.cam.position.z) < tags : state.phase === "lobby");
    }
    const missing = [...hidden].join();
    if (missing !== filled) { filled = missing; fleet.fill(riders, hidden, world.clock.value); }
    const focus = v.mode === "orbit" || !v.shown ? pointAt(track, 5) : v.shown;
    world.focusSun(V(focus.x + Math.sin(focus.h) * 14, focus.y, focus.z + Math.cos(focus.h) * 14));
    world.followCamera(v.cam.position);
    const pointScale = vh / (2 * Math.tan((v.cam.fov * Math.PI) / 360));
    fx.points.material.uniforms.scale.value = pointScale;
    world.setPointScale(pointScale);
    renderer.render(world.scene, v.cam);
  });
  if (target) {
    target.viewport.set(0, 0, w, h);
    target.scissor.set(0, 0, w, h);
    target.scissorTest = false;
  } else renderer.setScissorTest(false);
}

// --- Hauptschleife ---------------------------------------------------------------------
let last = performance.now() / 1000, settle = 0, hudAt = 0, mapAt = 0, wrong = new Map();

function frame(stamp = performance.now()) {
  requestAnimationFrame(frame);
  // Zeitstempel des Bildes statt der Uhr: sonst zittert die Bewegung mit der Rechenzeit
  const now = stamp / 1000, raw = now - last, dt = Math.min(0.1, raw);
  const inRace = state?.phase === "playing" || state?.phase === "countdown";
  if ((!inRace || halfRate) && raw < 0.027) return; // Lobby und Zieltafel: 30 Bilder pro Sekunde reichen
  last = now;
  const began = performance.now();
  if (!state || !buffer.length || !world) return;

  const t = now - offset - delay;
  const karts = sample(t);
  for (const [id, s] of riders) if (!state.byId.has(id)) { s.dispose(); riders.delete(id); fx.dropTrail(id); sound.stopEngine(id); }
  arrangeViews(karts);
  karts.forEach((k, i) => updateRider(k, i, karts.length, now, dt));
  while (pending.length && pending[0].at <= t) handleEvent(pending.shift(), now);

  for (const k of karts) {
    const a = riders.get(k.id), b = k.hook && riders.get(k.hook);
    if (b) fx.beam(k.id, a.root.position.clone().setY(a.root.position.y + 0.6), b.root.position.clone().setY(b.root.position.y + 0.6), now);
  }
  drawWeapons(now, dt);

  world.update(now, dt, new Set(state.taken));
  fx.update(dt, now);

  // Anzeigen aus Text und Karte müssen nicht mit jedem Bild neu gezeichnet werden
  const { lite } = QUALITY[quality];
  const drawHud = now - hudAt > (lite > 1 ? 0.15 : 0.09), drawMap = inRace && now - mapAt > (lite > 1 ? 0.12 : 0.06);
  if (drawHud) hudAt = now;
  if (drawMap) mapAt = now;
  const aspect = wide / cols / (high / rows), people = karts.filter((k) => !k.bot);
  views.forEach((v, i) => {
    if (v.mode === "board") return;
    moveCamera(v, now, dt, aspect);
    if (v.mode === "orbit" || v.mode === "winner") return;
    const k = v.shown;
    if (!k) return;
    const against = v.mode === "chase" && k.v > 6 && !k.spin && Math.cos(k.h - pointAt(track, k.s).h) < -0.3;
    wrong.set(v.id, against ? (wrong.get(v.id) ?? 0) + dt : 0);
    if (drawHud) hud.update(i, k, state, wrong.get(v.id) > 0.8);
  });
  if (drawHud) for (const k of people) sound.engine(k.id, Math.abs(k.v), { boost: k.boost > 0, air: k.air, drift: k.drift !== 0, kind: ride, active: inRace && k.fin === null, count: people.length });
  if (drawMap) hud.map(karts);
  if (drawHud) hud.board(karts);

  if (warm && !(inRace && state.phase === "playing")) preload();
  if (post) post.render(drawViews);
  else drawViews(null);

  script += (performance.now() - began) / 1000;
  if (inRace && !document.hidden && now > settle) measure(raw, now);
  else script = 0;
}

/** Alles einmal winzig zeichnen, auch Verstecktes und noch weit Entferntes: Shader, Formen und Bilder liegen dann
 *  auf dem Grafikchip, bevor das Rennen läuft. Sonst hakt es jedes Mal, wenn etwas zum ersten Mal ins Bild kommt. */
function preload() {
  warm = false;
  const before = [], swap = [], cam = views[0].cam, map = renderer.shadowMap.autoUpdate;
  world.scene.traverse((o) => {
    before.push([o, o.visible, o.frustumCulled]);
    o.visible = true;
    o.frustumCulled = false;
    if (o.userData.lite) swap.push(o);
  });
  renderer.shadowMap.autoUpdate = false;
  const pools = [...fleet.group.children, ...weapons.group.children].filter((o) => o.isInstancedMesh).map((m) => [m, m.count]);
  for (const [m] of pools) m.count = 1;
  world.settle();
  renderer.setRenderTarget(post?.target ?? null);
  renderer.setViewport(0, 0, 2, 2);
  renderer.setScissor(0, 0, 2, 2);
  renderer.setScissorTest(true);
  renderer.render(world.scene, cam);
  for (const o of swap) o.geometry = o.geometry === o.userData.lite ? o.userData.full : o.userData.lite;
  renderer.render(world.scene, cam);
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, wide, high);
  renderer.shadowMap.autoUpdate = map;
  for (const [m, count] of pools) m.count = count;
  for (const [o, visible, culled] of before) { o.visible = visible; o.frustumCulled = culled; }
}

// --- Tempo messen und nachregeln ----------------------------------------------------------
let frames = [], sum = 0, script = 0, rate = 0, busy = 0;
let bad = 0, good = 0, before = null, ceiling = 1, sinceRaise = 99;

/** Der Countdown ist die Messstrecke: jedes Rennen bekommt wieder die Chance auf volle Bildrate */
function newRace() {
  frames = [];
  sum = script = bad = good = 0;
  before = null;
  ceiling = 1;
  halfRate = false;
}

/** Jede Sekunde. Geregelt wird über die Zahl der Bildpunkte, das geht ohne Aussetzer; die Stufe wechselt nur im Notfall. */
function measure(raw, now) {
  frames.push(raw);
  sum += raw;
  if (sum < 1) return;
  const n = frames.length;
  // Die langsamsten 10 % zählen nicht: einzelne Aussetzer sagen nichts über das Tempo
  const kept = frames.sort((a, b) => a - b).slice(0, Math.max(1, Math.ceil(n * 0.9)));
  const mean = kept.reduce((a, b) => a + b, 0) / kept.length, own = script / n;
  rate = Math.round(1 / mean);
  busy = Math.round(own * 1000);
  frames = [];
  sum = script = 0;
  sinceRaise++;
  if (!autoQuality || halfRate) return;

  if (mean < 1 / 45) {
    bad = 0;
    before = null;
    // Läuft es länger flüssig, vorsichtig wieder schärfer werden
    if (++good >= 8 && share < ceiling - 0.01) { share = Math.min(ceiling, share * 1.15); good = 0; sinceRaise = 0; applyShare(); remember(); }
    return;
  }
  good = 0;
  if (++bad < 2) return;
  bad = 0;
  if (sinceRaise < 5) ceiling = share / 1.15; // das war zu viel, in diesem Rennen nicht noch einmal
  if (own > 0.02 || (before && mean > before.mean * 0.93)) {
    // Weniger Bildpunkte helfen nicht: Es bremsen Prozessor oder Formen. Schärfe zurück, erst Kulisse ausdünnen, dann ruhige 30 Bilder.
    if (before) share = before.share;
    before = null;
    if (thinness() < 3) thin++;
    else halfRate = true;
    applyShare();
  } else if (share > MIN_SHARE) {
    before = { mean, share };
    share = Math.max(MIN_SHARE, share * Math.max(0.6, Math.min(0.88, 1 / 52 / mean)));
    applyShare();
  } else if (quality > 0 && (state.phase === "countdown" || mean > 1 / 28)) {
    quality--;
    share = quality ? 1 : 0.8;
    before = null;
    settle = now + 1;
    applyQuality();
  } else halfRate = true;
  remember();
}

const remember = () => { try { sessionStorage.setItem("kartGrafik", JSON.stringify({ quality, share })); } catch { /* egal */ } };

/** Knopf zeigt Stufe, Auflösung und zuletzt gemessene Bilder pro Sekunde: hilft, wenn es auf einem Fernseher hakt */
setInterval(() => {
  const width = Math.floor(renderer.domElement.width * zoom), height = Math.floor(renderer.domElement.height * zoom);
  const text = `Grafik (Q): ${QUALITY[quality].name} · ${width}×${height}${rate ? ` · ${rate} Bilder/s · Skript ${busy} ms` : ""}`, b = document.querySelector('[data-act="quality"]');
  if (b.textContent !== text) b.textContent = text;
  const mute = document.querySelector('[data-act="sound"]'), label = !sound.running ? "Ton an (OK oder M)" : sound.muted ? "Ton an (M)" : "Ton aus (M)";
  if (mute.textContent !== label) mute.textContent = label;
}, 1000);

// --- Bedienung ---------------------------------------------------------------------------
const actions = {
  sound() { if (!sound.running) sound.start(); else sound.toggle(); },
  quality() { autoQuality = false; share = 1; halfRate = false; quality = (quality + QUALITY.length - 1) % QUALITY.length; remember(); applyQuality(); el("status").textContent = `Grafik: ${QUALITY[quality].name}`; setTimeout(() => (el("status").textContent = ""), 1500); },
  full() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); },
};
for (const b of document.querySelectorAll("[data-act]")) b.onclick = () => actions[b.dataset.act]();
// Viele Fernseher erlauben Ton sofort, die übrigen nach dem ersten Druck auf die Fernbedienung
sound.start();
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k !== "m" && !sound.running) sound.start();
  if (k === "m") actions.sound();
  if (k === "q") actions.quality();
  if (k === "f") actions.full();
});
el("start").onclick = el("next").onclick = () => { sound.start(); send({ type: "start_round" }); };

applyQuality();
connect();
frame();
if (params.has("debug")) window.__kart = { riders, renderer, get scene() { return world.scene; }, get post() { return post; }, get state() { return state; }, get views() { return views; }, get tempo() { return { quality, share, halfRate, rate, busy, delay, jitter }; } };
