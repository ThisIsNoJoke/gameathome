// src/games/turbo-kartel/engine.ts — autoritative Rennlogik von Turbo Kartel (ohne Netzwerkcode)
import { inRange, pointAt, project, TRACKS, wrapAngle, type Track } from "./track";

export type Phase = "lobby" | "countdown" | "playing" | "finished";

export const PLAYER_COLORS = [
  "#22d3ee", "#f97316", "#a3e635", "#f43f5e", "#eab308", "#c084fc", "#3b82f6", "#f9a8d4", "#10b981", "#e2e8f0",
] as const;

export const KART_TICK_RATE = 30;
export const MAX_RACERS = PLAYER_COLORS.length;
export const MIN_FIELD = 6; // mit Bots auffüllen
export const LAPS = 3;
export const PILOTS = ["pixel", "knolle", "qualle", "motte", "brocken"] as const;
export const ITEMS = ["turbo", "bolzen", "dreier", "oel", "falle", "haken", "welle", "schild"] as const;
export type Item = (typeof ITEMS)[number];

type BotSkill = {
  /** Tempo im Verhältnis zum Menschen: weit vorn, gleichauf, weit hinten (Gummiband) */ pace: [min: number, even: number, max: number];
  drift: boolean;
  items: "none" | "harmless" | "all";
  /** Wartezeit vor dem Einsatz eines Moduls, 1 = 1,3 bis 6,3 Sekunden */ wait: number;
  /** Startet vor den Menschen */ front: boolean;
};
const BOT_SKILLS: BotSkill[] = [
  { pace: [0.5, 0.58, 0.62], drift: false, items: "none", wait: 1, front: false },
  { pace: [0.6, 0.68, 0.74], drift: false, items: "harmless", wait: 3, front: false },
  { pace: [0.7, 0.78, 0.85], drift: false, items: "harmless", wait: 2, front: false },
  { pace: [0.78, 0.87, 0.95], drift: true, items: "all", wait: 2, front: true },
  { pace: [0.86, 0.95, 1.04], drift: true, items: "all", wait: 1, front: true },
  { pace: [0.94, 1, 1.08], drift: true, items: "all", wait: 0.5, front: true },
];
export const BOT_LEVELS = ["Kinderleicht", "Sehr leicht", "Leicht", "Mittel", "Schwer", "Extrem"] as const;
export const BOT_DEFAULT = 2;
const JUMP_PACE = 0.7;
/** Fährt für Menschen ohne Verbindung und nach dem Ziel, unabhängig von der gewählten Stärke */
const AUTOPILOT = BOT_SKILLS[4];

const SUBSTEPS = 2;
const DT = 1 / (KART_TICK_RATE * SUBSTEPS);
const MAX_SPEED = 38;
const ACCEL = 20;
const GRAVITY = 30;
const JUMP_VY = 11;
const KART_RADIUS = 1.7;
/** Wie schnell das Lenkrad von Menschen dem Daumen folgt (pro Sekunde): hin weich, zurück zur Mitte flotter */
const WHEEL_IN = 9;
const WHEEL_BACK = 15;
export const SPARKS_PER_ITEM = 5;
const SPARK_RESPAWN = 6 * KART_TICK_RATE;
const HOOK_RANGE = 130;
const WAVE_RADIUS = 22;
export const SHOT_SPEED = 78;
const SHOT_LIFE = 2.6 * KART_TICK_RATE;
const SHOT_RADIUS = 2.3;
const SHOT_BOUNCES = 3;
const SHOT_AIM = 0.1; // Zielhilfe: höchstens knapp 6 Grad
const OIL_RADIUS = 3;
const OIL_LIFE = 25 * KART_TICK_RATE;
const DRIFT_LEVELS = [0.5, 1.2, 2.1]; // Sekunden bis Stufe 1..3
const DRIFT_BOOST = [0, 0.7, 1.2, 1.8];
const TURN = 1.55; // Drehung in rad/s bei vollem Lenkeinschlag
const DRIFT_IN = 0.35; // so viele Sekunden dauert der Übergang ins Querfahren
const FINISH_GRACE = 30 * KART_TICK_RATE;
const POINTS = [10, 8, 6, 5, 4, 3, 2, 1];
const BOT_NAMES = ["Zahnrad", "Kolben", "Ritzel", "Bolzen", "Lötzinn", "Kupfer", "Magneto-Udo", "Sicherung", "Relais", "Dynamo"];

export type KartInput = { steer: number; drift: boolean; brake: boolean; item: boolean };
const NEUTRAL: KartInput = { steer: 0, drift: false, brake: false, item: false };

export type Kart = {
  id: string;
  name: string;
  color: string;
  pilot: number;
  bot: boolean;
  points: number;

  input: KartInput;
  lastInputTick: number;
  itemHeld: boolean;
  driftHeld: boolean;
  wheel: number; // tatsächlicher Lenkeinschlag, folgt der Eingabe geglättet

  x: number;
  y: number;
  z: number;
  h: number;
  v: number;
  vy: number;
  kx: number; // Rückstoß-Geschwindigkeit
  kz: number;
  seg: number;
  s: number;
  d: number;
  dist: number; // zurückgelegte Strecke ab Startlinie
  air: boolean;
  trick: boolean;
  drift: -1 | 0 | 1;
  driftTime: number;
  boost: number;
  spin: number;
  shield: number;
  safe: number; // unverwundbar nach Treffer/Respawn
  falling: number; // Sekunden bis zum Zurücksetzen, 0 = nein
  hookTarget: string | null;
  hookTime: number;
  sparks: number;
  item: Item | null;
  place: number;
  finishTick: number | null;

  lane: number; // Bot-Ideallinie
  botItemAt: number;
};

export type Trap = { id: number; owner: string; x: number; y: number; z: number; armed: number; oil?: { s: number; d: number; until: number } };
/** Bolzen: fliegt geradeaus, h = Flugrichtung */
export type Shot = { id: number; owner: string; x: number; y: number; z: number; h: number; seg: number; bounces: number; until: number };

export type KartEvent = {
  t: "boost" | "spark" | "item" | "hit" | "block" | "wave" | "hook" | "fall" | "land" | "bump" | "lap" | "finish" | "trap" | "trick" | "strike" | "shot" | "oil";
  id: string;
  /** Zusatzwert: Boost-Stufe, Modulname, Ziel-ID, bei "strike" der Name des Getroffenen ... */
  v?: string | number;
};

export type KartState = {
  tick: number;
  phase: Phase;
  round: number;
  phaseTicks: number;
  raceTick: number;
  track: Track;
  trackIndex: number;
  botLevel: number; // Index in BOT_LEVELS
  karts: Map<string, Kart>;
  sparkBack: number[]; // Tick, ab dem Funke i wieder da ist
  traps: Trap[];
  shots: Shot[];
  nextTrapId: number;
  events: KartEvent[];
  rng: () => number;
};

export function createKartState(rng: () => number = Math.random): KartState {
  return {
    tick: 0,
    phase: "lobby",
    round: 0,
    phaseTicks: 0,
    raceTick: 0,
    track: TRACKS[0],
    trackIndex: 0,
    botLevel: BOT_DEFAULT,
    karts: new Map(),
    sparkBack: TRACKS[0].sparks.map(() => 0),
    traps: [],
    shots: [],
    nextTrapId: 1,
    events: [],
    rng,
  };
}

function makeKart(state: KartState, id: string, name: string, bot: boolean): Kart {
  const used = new Set([...state.karts.values()].map((k) => k.color));
  const usedPilots = [...state.karts.values()].map((k) => k.pilot);
  const count = (p: number) => usedPilots.filter((q) => q === p).length;
  const pilot = PILOTS.map((_, i) => i).sort((a, b) => count(a) - count(b) || a - b)[0];
  return {
    id, name, bot, pilot,
    color: PLAYER_COLORS.find((c) => !used.has(c)) ?? PLAYER_COLORS[0],
    points: 0,
    input: { ...NEUTRAL }, lastInputTick: state.tick, itemHeld: false, driftHeld: false, wheel: 0,
    x: 0, y: 0, z: 0, h: 0, v: 0, vy: 0, kx: 0, kz: 0, seg: 0, s: 0, d: 0, dist: 0,
    air: false, trick: false, drift: 0, driftTime: 0, boost: 0, spin: 0, shield: 0, safe: 0, falling: 0,
    hookTarget: null, hookTime: 0, sparks: 0, item: null, place: 0, finishTick: null,
    lane: (state.rng() - 0.5) * 8, botItemAt: 0,
  };
}

function placeAt(state: KartState, k: Kart, s: number, d: number): void {
  const t = state.track;
  const p = pointAt(t, s, d);
  Object.assign(k, { x: p.x, y: p.y, z: p.z, h: p.h, vy: 0, kx: 0, kz: 0, d, air: false, trick: false, drift: 0, driftTime: 0, falling: 0 });
  k.s = ((s % t.length) + t.length) % t.length;
  k.seg = Math.floor(k.s / t.step) % t.x.length;
}

const racing = (s: KartState) => s.phase === "playing" || s.phase === "countdown";
export const humans = (s: KartState) => [...s.karts.values()].filter((k) => !k.bot);

export function addRacer(state: KartState, id: string, name?: string): Kart | null {
  const clean = name?.trim();
  const existing = state.karts.get(id);
  if (existing && !existing.bot) {
    if (clean) existing.name = clean;
    return existing;
  }
  const kartName = clean || `Spieler ${humans(state).length + 1}`;
  if (racing(state)) {
    // Einstieg mitten im Rennen: Fahrzeug eines Bots übernehmen
    const bot = [...state.karts.values()].filter((k) => k.bot && k.finishTick === null).sort((a, b) => b.place - a.place)[0];
    if (bot) {
      state.karts.delete(bot.id);
      Object.assign(bot, { id, name: kartName, bot: false, points: 0, input: { ...NEUTRAL }, lastInputTick: state.tick });
      state.karts.set(id, bot);
      return bot;
    }
  }
  if (state.karts.size >= MAX_RACERS) {
    const bot = [...state.karts.values()].find((k) => k.bot);
    if (racing(state) || !bot) return null;
    state.karts.delete(bot.id);
  }
  const kart = makeKart(state, id, kartName, false);
  state.karts.set(id, kart);
  if (racing(state)) placeAt(state, kart, -8, 0);
  if (racing(state)) kart.dist = -8;
  return kart;
}

export function removeRacer(state: KartState, id: string): void {
  const k = state.karts.get(id);
  if (!k || k.bot) return;
  state.karts.delete(id);
  if (humans(state).length === 0) {
    state.karts.clear();
    state.phase = "lobby";
    return;
  }
  if (racing(state)) {
    k.id = `~${state.nextTrapId++}`;
    k.bot = true;
    state.karts.set(k.id, k);
  }
}

export function selectTrack(state: KartState, index: number): void {
  if (racing(state) || !TRACKS[index]) return;
  state.trackIndex = index;
  state.track = TRACKS[index];
  state.sparkBack = state.track.sparks.map(() => 0);
  state.traps = [];
  state.shots = [];
  if (state.phase === "finished") {
    for (const k of state.karts.values()) if (k.bot) state.karts.delete(k.id);
    state.phase = "lobby";
  }
}

export function selectBotLevel(state: KartState, level: number): void {
  if (!racing(state) && BOT_LEVELS[level]) state.botLevel = level;
}

export function startRace(state: KartState): boolean {
  if (racing(state) || humans(state).length === 0) return false;
  // Nächstes Rennen nach der Zieltafel: nächste Strecke
  if (state.phase === "finished") selectTrack(state, (state.trackIndex + 1) % TRACKS.length);
  for (let i = 0; state.karts.size < MIN_FIELD; i++) {
    const id = `~bot${i}`; // "~" kann in keiner Spieler-Id vorkommen
    if (!state.karts.has(id)) state.karts.set(id, makeKart(state, id, BOT_NAMES[(i + state.round) % BOT_NAMES.length], true));
  }
  state.phase = "countdown";
  state.phaseTicks = 4 * KART_TICK_RATE;
  state.raceTick = 0;
  state.round++;
  state.traps = [];
  state.shots = [];
  state.sparkBack = state.track.sparks.map(() => 0);

  // Starke Bots vorn, danach Menschen nach Punkten aufsteigend: spannende Aufholjagd. Leichte Bots stehen hinten.
  const front = BOT_SKILLS[state.botLevel].front ? 1 : -1;
  const grid = [...state.karts.values()].sort((a, b) => (Number(b.bot) - Number(a.bot)) * front || a.points - b.points);
  grid.forEach((k, i) => {
    const s = -7 - Math.floor(i / 2) * 6 - (i % 2) * 2.5;
    placeAt(state, k, s, i % 2 ? 3.6 : -3.6);
    Object.assign(k, {
      dist: s, v: 0, wheel: 0, boost: 0, spin: 0, shield: 0, safe: 0, hookTarget: null, hookTime: 0,
      sparks: 0, item: null, place: i + 1, finishTick: null, input: { ...NEUTRAL },
      botItemAt: 0, lane: (state.rng() - 0.5) * 9,
    });
  });
  return true;
}

export function setInput(state: KartState, id: string, input: KartInput): void {
  const k = state.karts.get(id);
  if (!k || k.bot) return;
  k.input = input;
  k.lastInputTick = state.tick;
}

/** Treffer; Schild und Schonzeit fangen ihn ab. by = wer ihn ausgelöst hat */
function hit(state: KartState, k: Kart, by: string, how?: string): boolean {
  if (k.safe > 0 || k.falling > 0) return false;
  if (k.shield > 0) {
    k.shield = 0;
    k.safe = 0.6;
    state.events.push({ t: "block", id: k.id });
    return false;
  }
  k.spin = 1.1;
  k.safe = 2.6;
  k.boost = 0;
  k.drift = 0;
  k.driftTime = 0;
  k.v *= 0.35;
  state.events.push(how ? { t: "hit", id: k.id, v: how } : { t: "hit", id: k.id });
  if (by !== k.id) state.events.push({ t: "strike", id: by, v: k.name });
  return true;
}

function giveBoost(state: KartState, k: Kart, seconds: number, level: number): void {
  k.boost = Math.max(k.boost, seconds);
  state.events.push({ t: "boost", id: k.id, v: level });
}

function rollItem(state: KartState, k: Kart): Item {
  // hinten eher Aufholhilfen, vorn eher Verteidigung
  const back = (k.place - 1) / Math.max(1, state.karts.size - 1);
  const weights: Record<Item, number> = {
    turbo: 1 + back * 2,
    bolzen: k.place === 1 ? 0.4 : 1.8,
    dreier: k.place === 1 ? 0 : 0.5 + back,
    oel: 1.9 - back * 1.3,
    falle: 1.2 - back,
    haken: k.place === 1 ? 0 : 0.6 + back * 2,
    welle: 1,
    schild: 1.8 - back,
  };
  if (k.bot && BOT_SKILLS[state.botLevel].items !== "all") weights.bolzen = weights.dreier = weights.oel = weights.falle = weights.haken = weights.welle = 0;
  let r = state.rng() * ITEMS.reduce((a, i) => a + weights[i], 0);
  return ITEMS.find((i) => (r -= weights[i]) <= 0) ?? "turbo";
}

/** Wer genau voraus fährt: kleinster Winkel zur Fahrtrichtung, null = niemand im Schussfeld */
function inSights(state: KartState, k: Kart, angle: number, range: number): number | null {
  let best: number | null = null;
  for (const o of state.karts.values()) {
    if (o === k || o.falling > 0 || o.finishTick !== null || Math.abs(o.y - k.y) > 6) continue;
    const off = wrapAngle(Math.atan2(o.x - k.x, o.z - k.z) - k.h);
    if (Math.hypot(o.x - k.x, o.z - k.z) < range && Math.abs(off) < angle && (best === null || Math.abs(off) < Math.abs(best))) best = off;
  }
  return best;
}

function shoot(state: KartState, k: Kart, spread: number[]): void {
  const h = k.h + (inSights(state, k, SHOT_AIM, 60) ?? 0);
  for (const a of spread) state.shots.push({ id: state.nextTrapId++, owner: k.id, x: k.x, y: k.y + 0.9, z: k.z, h: h + a, seg: k.seg, bounces: SHOT_BOUNCES, until: state.tick + SHOT_LIFE });
  if (state.shots.length > 24) state.shots.splice(0, state.shots.length - 24);
  state.events.push({ t: "shot", id: k.id, v: spread.length });
}

/** false = Bolzen ist verbraucht */
function stepShot(state: KartState, shot: Shot): boolean {
  if (state.tick > shot.until) return false;
  const t = state.track, steps = 4, move = SHOT_SPEED / KART_TICK_RATE / steps;
  for (let i = 0; i < steps; i++) {
    shot.x += Math.sin(shot.h) * move;
    shot.z += Math.cos(shot.h) * move;
    const p = project(t, shot.x, shot.z, shot.seg);
    shot.seg = p.i;
    if (Math.abs(p.d) > t.edge) {
      if (inRange(t.open, p.s) || shot.bounces-- <= 0) return false;
      const wall = pointAt(t, p.s, Math.sign(p.d) * (t.edge - 0.1));
      shot.x = wall.x;
      shot.z = wall.z;
      shot.h = wall.h - wrapAngle(shot.h - wall.h); // Leitplanke: Einfalls- gleich Ausfallswinkel
    }
    shot.y = pointAt(t, p.s, p.d).y + 0.9;
    for (const k of state.karts.values()) {
      if (k.id === shot.owner || k.falling > 0 || k.finishTick !== null || Math.abs(k.y + 0.9 - shot.y) > 2.5 || Math.hypot(k.x - shot.x, k.z - shot.z) > SHOT_RADIUS) continue;
      if (hit(state, k, shot.owner)) {
        k.kx += Math.sin(shot.h) * 7;
        k.kz += Math.cos(shot.h) * 7;
      }
      return false;
    }
    const mine = state.traps.find((m) => !m.oil && Math.abs(m.y - shot.y) < 3 && Math.hypot(m.x - shot.x, m.z - shot.z) < SHOT_RADIUS);
    if (mine) { // räumt Magnetfallen weg
      mine.armed = Infinity;
      return false;
    }
  }
  return true;
}

function useItem(state: KartState, k: Kart): void {
  const item = k.item;
  if (!item || k.spin > 0 || k.falling > 0) return;
  if (item === "turbo") giveBoost(state, k, 2.2, 3);
  else if (item === "schild") k.shield = 7;
  else if (item === "bolzen") shoot(state, k, [0]);
  else if (item === "dreier") shoot(state, k, [-0.09, 0, 0.09]);
  else if (item === "oel") {
    const s = (k.s - 6 + state.track.length) % state.track.length;
    if (k.air || inRange(state.track.gaps, s)) return; // in der Luft behalten
    const p = pointAt(state.track, s, k.d);
    state.traps.push({ id: state.nextTrapId++, owner: k.id, x: p.x, y: p.y, z: p.z, armed: state.tick + 8, oil: { s, d: k.d, until: state.tick + OIL_LIFE } });
    if (state.traps.length > 24) state.traps.shift();
    state.events.push({ t: "oil", id: k.id });
  } else if (item === "falle") {
    const p = pointAt(state.track, k.s - 4.5, k.d);
    state.traps.push({ id: state.nextTrapId++, owner: k.id, x: p.x, y: p.y, z: p.z, armed: state.tick + 12 });
    if (state.traps.length > 24) state.traps.shift();
    state.events.push({ t: "trap", id: k.id });
  } else if (item === "welle") {
    state.events.push({ t: "wave", id: k.id });
    for (const o of state.karts.values()) {
      const gap = Math.hypot(o.x - k.x, o.z - k.z);
      if (o === k || gap > WAVE_RADIUS || Math.abs(o.y - k.y) > 6) continue;
      if (hit(state, o, k.id)) {
        o.kx += ((o.x - k.x) / (gap || 1)) * 14;
        o.kz += ((o.z - k.z) / (gap || 1)) * 14;
      }
    }
  } else {
    const target = [...state.karts.values()]
      .filter((o) => o !== k && o.finishTick === null && o.falling === 0 && o.dist > k.dist && o.dist - k.dist < HOOK_RANGE)
      .sort((a, b) => a.dist - b.dist)[0];
    if (!target) return; // Modul behalten, bis jemand in Reichweite ist
    if (target.shield > 0) hit(state, target, k.id);
    else {
      k.hookTarget = target.id;
      k.hookTime = 2.2;
      state.events.push({ t: "hook", id: k.id, v: target.id });
    }
  }
  k.item = null;
  state.events.push({ t: "item", id: k.id, v: item });
}

const nearGap = (t: Track, k: Kart) => t.gaps.some(([a]) => a - k.s > -25 && a - k.s < 60);

function botInput(state: KartState, k: Kart): KartInput {
  const t = state.track;
  const skill = k.bot ? BOT_SKILLS[state.botLevel] : AUTOPILOT;
  const look = 9 + k.v * 0.42;
  // unter Wellenbewegung um die eigene Linie; vor Sprüngen mittig
  const sway = Math.sin(state.tick / 70 + k.lane * 3) * 1.5;
  const jump = nearGap(t, k);
  let lane = jump ? k.lane * 0.3 : k.lane + sway;
  for (const trap of state.traps) {
    if (Math.hypot(trap.x - k.x, trap.z - k.z) < 26) {
      const p = project(t, trap.x, trap.z, (k.seg + 4) % t.x.length);
      if (Math.abs(p.d - lane) < (trap.oil ? 4 : 3)) lane = p.d > 0 ? p.d - 5 : p.d + 5;
    }
  }
  const aim = pointAt(t, k.s + look, lane);
  const diff = wrapAngle(Math.atan2(aim.x - k.x, aim.z - k.z) - k.h);
  const steer = Math.max(-1, Math.min(1, -diff * 3.2));
  const bend = pointAt(t, k.s + 14).k;
  const drift = skill.drift && !jump && k.v > 26 && (k.drift ? Math.abs(bend) > 0.007 && k.driftTime < 1.7 : Math.abs(bend) > 0.015 && Math.abs(steer) > 0.25);

  let item = false;
  if (k.item && skill.items !== "none") {
    if (k.botItemAt === 0) k.botItemAt = state.tick + Math.floor((40 + state.rng() * 150) * skill.wait);
    if (state.tick >= k.botItemAt) {
      const close = [...state.karts.values()].some((o) => o !== k && Math.hypot(o.x - k.x, o.z - k.z) < WAVE_RADIUS * 0.7);
      const aimed = (k.item !== "bolzen" && k.item !== "dreier") || inSights(state, k, k.item === "dreier" ? 0.16 : 0.08, 55) !== null;
      item = aimed && (k.item !== "welle" || close) && state.tick % 2 === 0;
    }
  } else k.botItemAt = 0;
  return { steer, drift, brake: false, item };
}

function stepKart(state: KartState, k: Kart, input: KartInput, rubber: number): void {
  const t = state.track;
  for (const key of ["boost", "spin", "shield", "safe", "hookTime"] as const) k[key] = Math.max(0, k[key] - DT);

  if (k.falling > 0) {
    k.falling -= DT;
    k.vy -= GRAVITY * DT;
    k.y += k.vy * DT;
    k.x += Math.sin(k.h) * k.v * DT;
    k.z += Math.cos(k.h) * k.v * DT;
    k.v *= 1 - DT;
    if (k.falling <= 0) {
      const gap = t.gaps.find(([a, b]) => k.s > a - 25 && k.s < b + 2);
      const target = gap ? gap[1] + 8 : k.s;
      k.dist += target - k.s;
      placeAt(state, k, target, 0);
      k.v = 14;
      k.safe = 2;
    }
    return;
  }

  // --- Lenken & Driften ---
  const human = input === k.input;
  if (human) k.wheel += (input.steer - k.wheel) * (1 - Math.exp(-(Math.abs(input.steer) < Math.abs(k.wheel) ? WHEEL_BACK : WHEEL_IN) * DT));
  else k.wheel = input.steer;
  const steer = k.spin > 0 ? 0 : k.wheel;
  const grip = Math.min(1, k.v / 12) * (k.air ? 0.45 : 1);
  if (input.drift && !k.driftHeld) {
    if (k.air && !k.trick && k.spin === 0) {
      k.trick = true;
      state.events.push({ t: "trick", id: k.id });
    }
  }
  k.driftHeld = input.drift;
  if (input.drift && !k.drift && !k.air && k.v > 20 && k.spin === 0 && Math.abs(input.steer) > 0.2) {
    k.drift = input.steer > 0 ? 1 : -1; // Absicht des Daumens zählt, nicht das nachlaufende Lenkrad
    k.driftTime = 0;
  }
  if (k.drift && (!input.drift || k.v < 14)) {
    const level = DRIFT_LEVELS.filter((x) => k.driftTime >= x).length;
    if (level > 0 && !input.drift) giveBoost(state, k, DRIFT_BOOST[level], level);
    k.drift = 0;
    k.driftTime = 0;
  }
  if (k.drift) {
    k.driftTime += DT * (0.75 + 0.5 * Math.max(0, steer * k.drift));
    // Der Drift folgt von selbst der Kurve, der Daumen zieht enger oder weiter. Er dreht nie stärker als normales Lenken,
    // und Gegenlenken hebt ihn fast auf: Querfahren soll Schub bringen und nicht von der Straße werfen.
    const bend = (-k.drift * wrapAngle(pointAt(t, k.s + 12).h - pointAt(t, k.s).h) * k.v) / 12;
    const hold = Math.max(0.3, Math.min(0.9, bend)), into = steer * k.drift;
    const slide = into > 0 ? hold + (TURN * 0.85 - hold) * into : hold * (1 + into * 1.15);
    k.h -= k.drift * (into * TURN + (slide - into * TURN) * Math.min(1, k.driftTime / DRIFT_IN)) * grip * DT;
  } else {
    k.h -= steer * TURN * grip * DT;
    // sanfte Lenkhilfe fürs Handy: je weniger Eingabe, desto stärker zur Fahrtrichtung ausrichten
    const help = human ? Math.max(0, 1 - Math.abs(steer) / 0.35) : Number(Math.abs(steer) < 0.12);
    if (help > 0 && k.spin === 0) {
      const along = wrapAngle(pointAt(t, k.s + 5).h - k.h);
      if (Math.abs(along) < 1.2) k.h += along * 1.6 * help * DT;
    }
  }

  // --- Tempo ---
  let top = MAX_SPEED * rubber;
  if (k.boost > 0) top *= 1.36;
  else if (Math.abs(k.d) > t.halfWidth && !k.air) top *= 0.62;
  if (k.hookTime > 0 && k.hookTarget) {
    const o = state.karts.get(k.hookTarget);
    if (!o || o.falling > 0 || o.dist - k.dist < 3) k.hookTime = 0;
    else top *= 1.42;
  }
  for (const o of state.karts.values()) if (o.hookTime > 0 && o.hookTarget === k.id) top *= 0.78;
  if (k.spin > 0) top *= 0.3;
  if (input.brake) top = -8;
  const rate = input.brake ? 42 : k.v > top ? 26 : k.boost > 0 || k.hookTime > 0 ? 55 : ACCEL * (1.25 - 0.6 * Math.max(0, k.v / MAX_SPEED));
  k.v += Math.max(-rate * DT, Math.min(rate * DT, top - k.v));

  k.x += (Math.sin(k.h) * k.v + k.kx) * DT;
  k.z += (Math.cos(k.h) * k.v + k.kz) * DT;
  k.kx *= 1 - 3.5 * DT;
  k.kz *= 1 - 3.5 * DT;

  // --- Strecke ---
  const p = project(t, k.x, k.z, k.seg);
  let ds = p.s - k.s;
  if (ds > t.length / 2) ds -= t.length;
  if (ds < -t.length / 2) ds += t.length;
  const lapBefore = Math.floor(k.dist / t.length);
  k.dist += ds;
  k.seg = p.i;
  k.s = p.s;
  k.d = p.d;

  if (Math.abs(k.d) > t.edge - 1) {
    if (inRange(t.open, k.s)) {
      if (Math.abs(k.d) > t.edge + 0.6) return fall(state, k);
    } else {
      const side = Math.sign(k.d);
      const wall = pointAt(t, k.s, side * (t.edge - 1));
      k.x = wall.x;
      k.z = wall.z;
      k.d = side * (t.edge - 1);
      const into = wrapAngle(k.h - wall.h) * -side; // > 0: fährt in die Wand
      if (into > 0) {
        if (into > 0.25 && k.v > 15) state.events.push({ t: "bump", id: k.id });
        k.v *= 1 - Math.min(0.5, into * 0.5);
        k.h += side * into * 0.75;
      }
      const out = (k.kx * -Math.cos(wall.h) + k.kz * Math.sin(wall.h)) * side;
      if (out > 0) k.kx = k.kz = 0;
    }
  }

  const ground = inRange(t.gaps, k.s) ? -Infinity : pointAt(t, k.s, k.d).y;
  if (!k.air && ground === -Infinity) k.air = true;
  if (k.air) {
    k.vy -= GRAVITY * DT;
    k.y += k.vy * DT;
    if (k.y <= ground) {
      if (k.y < ground - 2) return fall(state, k);
      k.air = false;
      k.y = ground;
      k.vy = 0;
      state.events.push({ t: "land", id: k.id });
      if (k.trick) giveBoost(state, k, 0.9, 2);
      k.trick = false;
    } else if (k.y < pointAt(t, k.s, k.d).y - 6) return fall(state, k);
  } else k.y = ground;

  if (!k.air) {
    for (const pad of t.pads) {
      if (Math.abs(k.s - pad.s) > 2.6 || Math.abs(k.d - pad.d) > pad.w) continue;
      if (pad.kind === "jump") {
        k.air = true;
        k.vy = JUMP_VY;
        k.v = Math.max(k.v, 34); // Sprung klappt immer, auch aus dem Stand
        giveBoost(state, k, 0.5, 1);
      } else if (k.boost < 0.8) giveBoost(state, k, 1, 2);
    }
  }

  if (k.falling === 0) {
    for (let i = 0; i < t.sparks.length; i++) {
      if (state.sparkBack[i] > state.tick) continue;
      const sp = t.sparks[i];
      if (Math.abs(sp.s - k.s) > 2.2 || Math.abs(sp.d - k.d) > 2.4 || k.item) continue;
      state.sparkBack[i] = state.tick + SPARK_RESPAWN;
      k.sparks++;
      state.events.push({ t: "spark", id: k.id, v: k.sparks });
      if (k.sparks >= SPARKS_PER_ITEM) {
        k.sparks = 0;
        k.item = rollItem(state, k);
      }
    }
    for (const trap of state.traps) {
      if (trap.oil) { // bleibt liegen, bis er versickert
        if (trap.armed <= state.tick && !k.air && k.safe === 0 && Math.abs(trap.y - k.y) < 3 && Math.hypot(trap.x - k.x, trap.z - k.z) < OIL_RADIUS) hit(state, k, trap.owner, "oel");
        continue;
      }
      if (trap.armed > state.tick || Math.hypot(trap.x - k.x, trap.z - k.z) > 2.6 || Math.abs(trap.y - k.y) > 3) continue;
      trap.armed = Infinity; // verbraucht
      hit(state, k, trap.owner);
    }
  }

  const lap = Math.floor(k.dist / t.length);
  if (lap > lapBefore && k.finishTick === null) {
    if (lap >= LAPS) {
      k.finishTick = state.raceTick;
      state.events.push({ t: "finish", id: k.id });
    } else if (lap > 0) state.events.push({ t: "lap", id: k.id, v: lap + 1 });
  }
}

function fall(state: KartState, k: Kart): void {
  k.falling = 1.3;
  k.drift = 0;
  k.driftTime = 0;
  k.boost = 0;
  k.hookTime = 0;
  k.trick = false;
  state.events.push({ t: "fall", id: k.id });
}

function collide(state: KartState): void {
  const list = [...state.karts.values()].filter((k) => k.falling === 0);
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const gap = Math.hypot(dx, dz);
      if (gap >= KART_RADIUS * 2 || Math.abs(a.y - b.y) > 2) continue;
      const nx = gap > 0.01 ? dx / gap : 1;
      const nz = gap > 0.01 ? dz / gap : 0;
      const push = (KART_RADIUS * 2 - gap) / 2;
      a.x -= nx * push;
      a.z -= nz * push;
      b.x += nx * push;
      b.z += nz * push;
      const va = Math.sin(a.h) * a.v * nx + Math.cos(a.h) * a.v * nz + a.kx * nx + a.kz * nz;
      const vb = Math.sin(b.h) * b.v * nx + Math.cos(b.h) * b.v * nz + b.kx * nx + b.kz * nz;
      const impact = va - vb;
      if (impact <= 0) continue;
      const kick = Math.min(9, 1.5 + impact * 0.5);
      a.kx -= nx * kick;
      a.kz -= nz * kick;
      b.kx += nx * kick;
      b.kz += nz * kick;
      if (impact > 5) state.events.push({ t: "bump", id: a.id }, { t: "bump", id: b.id });
    }
  }
}

function rank(state: KartState): Kart[] {
  const order = [...state.karts.values()].sort((a, b) => {
    if (a.finishTick !== null || b.finishTick !== null) return (a.finishTick ?? Infinity) - (b.finishTick ?? Infinity);
    return b.dist - a.dist;
  });
  // Plätze bereits angekommener Fahrer bleiben fest
  order.forEach((k, i) => (k.place = i + 1));
  return order;
}

export function stepKartEngine(state: KartState): void {
  state.tick++;
  state.events = [];
  if (state.phase === "countdown") {
    if (--state.phaseTicks <= 0) state.phase = "playing";
    return;
  }
  if (state.phase !== "playing" && state.phase !== "finished") return;

  state.raceTick++;
  const people = humans(state);
  const [slow, even, fast] = BOT_SKILLS[state.botLevel].pace;
  const lead = Math.max(...people.map((k) => k.dist));
  for (const k of state.karts.values()) {
    // Bots, Angekommene und Spieler mit weggebrochener Verbindung fahren automatisch
    const auto = k.bot || k.finishTick !== null || state.tick - k.lastInputTick > KART_TICK_RATE;
    const input = auto ? botInput(state, k) : k.input;
    if (input.item && !k.itemHeld && k.finishTick === null) useItem(state, k);
    k.itemHeld = input.item;
    // Gummiband nur für Bots; vor Sprüngen nie so langsam, dass sie in die Lücke fallen
    const rubber = k.bot ? Math.max(nearGap(state.track, k) ? Math.max(JUMP_PACE, slow) : slow, Math.min(fast, even + (lead - k.dist) / 1500)) : 1;
    for (let i = 0; i < SUBSTEPS; i++) stepKart(state, k, input, rubber);
  }
  collide(state);
  state.shots = state.shots.filter((x) => stepShot(state, x));
  state.traps = state.traps.filter((t) => t.armed !== Infinity && !(t.oil && t.oil.until < state.tick));
  const order = rank(state);

  if (state.phase !== "playing") return;
  const first = people.reduce((a, k) => Math.min(a, k.finishTick ?? Infinity), Infinity);
  if (people.every((k) => k.finishTick !== null) || state.raceTick - first > FINISH_GRACE) {
    state.phase = "finished";
    order.forEach((k, i) => (k.points += POINTS[i] ?? 0));
    for (const k of order) k.item = null;
  }
}

export function lapOf(state: KartState, k: Kart): number {
  return Math.max(1, Math.min(LAPS, Math.floor(k.dist / state.track.length) + 1));
}

export function driftLevel(k: Kart): number {
  return k.drift ? DRIFT_LEVELS.filter((x) => k.driftTime >= x).length : 0;
}
