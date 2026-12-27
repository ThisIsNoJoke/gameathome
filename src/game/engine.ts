// src/game/engine.ts
import type {
  ArenaSize,
  Orb,
  Phase,
  PlayerInputMessage,
  PlayerSnapshot,
  PulseEffect,
} from "../protocol/messages";

export const ARENA: ArenaSize = { w: 1280, h: 720 };
export const TICK_RATE = 20;
export const PLAYER_RADIUS = 24;
export const ORB_RADIUS = 15;
export const SPEED_PER_TICK = 10;
export const MAX_QUEUED_INPUTS = 512;

// Spielregeln: Orbs sammeln (+1), ACTION = Stoßwelle (2,5 s Cooldown)
// räumt Orbs im Radius auf, stößt Gegner weg und klaut bei Treffern 1 Punkt.
export const ORB_COUNT = 5;
export const ORB_SPAWN_TICKS = 40; // 2 s
export const PULSE_RADIUS = 100;
export const PULSE_KNOCKBACK = 42;
export const PULSE_COOLDOWN_TICKS = 50; // 2,5 s
export const PULSE_VISUAL_TICKS = 10; // 0,5 s
export const COUNTDOWN_TICKS = 60; // 3 s
export const ROUND_SECONDS = 60;

export const PLAYER_COLORS = [
  "#22d3ee",
  "#f97316",
  "#a3e635",
  "#f43f5e",
  "#eab308",
  "#c084fc",
  "#38bdf8",
  "#fb7185",
  "#4ade80",
  "#fbbf24",
] as const;

export type QueuedInput = {
  playerId: string;
  input: PlayerInputMessage;
};

export type GameEngineState = {
  tick: number;
  phase: Phase;
  round: number;
  phaseTicks: number;
  players: Map<string, PlayerSnapshot>;
  inputQueue: QueuedInput[];
  lastActions: Map<string, boolean>;
  orbs: Orb[];
  pulses: PulseEffect[];
  nextOrbId: number;
  nextOrbSpawnAt: number;
  winnerId: string | null;
  winnerName: string | null;
  colorCursor: number;
};

export function createEngineState(): GameEngineState {
  return {
    tick: 0,
    phase: "lobby",
    round: 0,
    phaseTicks: 0,
    players: new Map(),
    inputQueue: [],
    lastActions: new Map(),
    orbs: [],
    pulses: [],
    nextOrbId: 1,
    nextOrbSpawnAt: 0,
    winnerId: null,
    winnerName: null,
    colorCursor: 0,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function randomSpawn(): { x: number; y: number } {
  return {
    x: ARENA.w / 2 + (Math.random() - 0.5) * 320,
    y: ARENA.h / 2 + (Math.random() - 0.5) * 220,
  };
}

export function spawnOrb(state: GameEngineState): Orb {
  const margin = ORB_RADIUS + 20;
  let x = margin;
  let y = margin;

  for (let attempt = 0; attempt < 12; attempt++) {
    x = margin + Math.random() * (ARENA.w - margin * 2);
    y = margin + Math.random() * (ARENA.h - margin * 2);
    const tooCloseToPlayer = [...state.players.values()].some(
      (p) => Math.hypot(p.x - x, p.y - y) < PLAYER_RADIUS + ORB_RADIUS + 25
    );
    const tooCloseToOrb = state.orbs.some((o) => Math.hypot(o.x - x, o.y - y) < 70);
    if (!tooCloseToPlayer && !tooCloseToOrb) break;
  }

  const orb: Orb = { id: state.nextOrbId++, x, y };
  state.orbs.push(orb);
  return orb;
}

export function startRound(state: GameEngineState): void {
  state.phase = "countdown";
  state.phaseTicks = COUNTDOWN_TICKS;
  state.round++;
  state.inputQueue = [];
  state.lastActions.clear();
  state.pulses = [];
  state.orbs = [];
  state.winnerId = null;
  state.winnerName = null;
  state.nextOrbSpawnAt = state.tick + ORB_SPAWN_TICKS;

  for (const player of state.players.values()) {
    const spawn = randomSpawn();
    player.x = clamp(spawn.x, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
    player.y = clamp(spawn.y, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);
    player.score = 0;
    player.cooldownTicks = 0;
  }

  for (let i = 0; i < ORB_COUNT; i++) spawnOrb(state);
}

function beginPlay(state: GameEngineState): void {
  state.phase = "playing";
  state.phaseTicks = ROUND_SECONDS * TICK_RATE;
  state.nextOrbSpawnAt = state.tick + ORB_SPAWN_TICKS;
  if (state.orbs.length === 0) {
    for (let i = 0; i < ORB_COUNT; i++) spawnOrb(state);
  }
}

function finishRound(state: GameEngineState): void {
  state.phase = "finished";
  state.phaseTicks = 0;
  state.inputQueue = [];
  const players = [...state.players.values()].sort((a, b) => b.score - a.score);
  state.winnerId = players[0]?.id ?? null;
  state.winnerName = players[0]?.name ?? null;
}

export function addPlayer(
  state: GameEngineState,
  id: string,
  name?: string,
  spawn?: { x: number; y: number }
): PlayerSnapshot {
  const existing = state.players.get(id);
  if (existing) {
    if (name) existing.name = name;
    return existing;
  }

  const color = PLAYER_COLORS[state.colorCursor % PLAYER_COLORS.length];
  state.colorCursor++;
  const pos = spawn ?? randomSpawn();

  const player: PlayerSnapshot = {
    id,
    name: name?.trim() || `Spieler ${state.players.size + 1}`,
    x: clamp(pos.x, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS),
    y: clamp(pos.y, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS),
    score: 0,
    color,
    lastInputSeq: 0,
    cooldownTicks: 0,
  };

  state.players.set(id, player);
  return player;
}

export function removePlayer(state: GameEngineState, id: string): boolean {
  state.lastActions.delete(id);
  return state.players.delete(id);
}

export function enqueueInput(state: GameEngineState, playerId: string, input: PlayerInputMessage): boolean {
  if (!state.players.has(playerId)) return false;
  if (state.inputQueue.length >= MAX_QUEUED_INPUTS) return false;
  state.inputQueue.push({ playerId, input });
  return true;
}

function resolvePlayerCollisions(players: PlayerSnapshot[]): void {
  const minDist = PLAYER_RADIUS * 2;
  const minDistSq = minDist * minDist;

  for (let i = 0; i < players.length; i++) {
    for (let j = i + 1; j < players.length; j++) {
      const a = players[i];
      const b = players[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distSq = dx * dx + dy * dy;

      if (distSq >= minDistSq) continue;

      const dist = distSq > 0.0001 ? Math.sqrt(distSq) : 0.0001;
      const nx = distSq > 0.0001 ? dx / dist : 1;
      const ny = distSq > 0.0001 ? dy / dist : 0;
      const overlap = (minDist - dist) * 0.5;

      a.x = clamp(a.x - nx * overlap, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
      a.y = clamp(a.y - ny * overlap, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);
      b.x = clamp(b.x + nx * overlap, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
      b.y = clamp(b.y + ny * overlap, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);
    }
  }
}

function collectTouchingOrbs(state: GameEngineState, player: PlayerSnapshot): void {
  const reach = PLAYER_RADIUS + ORB_RADIUS;
  for (let i = state.orbs.length - 1; i >= 0; i--) {
    const orb = state.orbs[i];
    if (Math.hypot(orb.x - player.x, orb.y - player.y) <= reach) {
      state.orbs.splice(i, 1);
      player.score += 1;
      spawnOrb(state);
    }
  }
}

function triggerPulse(state: GameEngineState, player: PlayerSnapshot): void {
  if (player.cooldownTicks > 0) return;
  player.cooldownTicks = PULSE_COOLDOWN_TICKS;
  state.pulses.push({ x: player.x, y: player.y, color: player.color, tick: state.tick });

  for (let i = state.orbs.length - 1; i >= 0; i--) {
    const orb = state.orbs[i];
    if (Math.hypot(orb.x - player.x, orb.y - player.y) <= PULSE_RADIUS) {
      state.orbs.splice(i, 1);
      player.score += 1;
      spawnOrb(state);
    }
  }

  for (const other of state.players.values()) {
    if (other.id === player.id) continue;
    const dx = other.x - player.x;
    const dy = other.y - player.y;
    const dist = Math.hypot(dx, dy);
    if (dist > PULSE_RADIUS) continue;

    const nx = dist > 0.0001 ? dx / dist : 1;
    const ny = dist > 0.0001 ? dy / dist : 0;
    other.x = clamp(other.x + nx * PULSE_KNOCKBACK, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
    other.y = clamp(other.y + ny * PULSE_KNOCKBACK, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);

    if (other.score > 0) {
      other.score -= 1;
      player.score += 1;
    }
  }
}

export function stepEngine(state: GameEngineState): PlayerSnapshot[] {
  state.tick++;
  state.pulses = state.pulses.filter((p) => state.tick - p.tick < PULSE_VISUAL_TICKS);

  for (const player of state.players.values()) {
    if (player.cooldownTicks > 0) player.cooldownTicks--;
  }

  if (state.phase === "countdown") {
    state.inputQueue = [];
    if (--state.phaseTicks <= 0) beginPlay(state);
    return Array.from(state.players.values());
  }

  if (state.phase !== "playing") {
    state.inputQueue = [];
    return Array.from(state.players.values());
  }

  // Pro Tick zählt nur das neueste Input jedes Spielers (verhindert Speed-Hacks bei hoher Senderate)
  const latest = new Map<string, PlayerInputMessage>();
  while (state.inputQueue.length > 0) {
    const item = state.inputQueue.shift()!;
    const current = latest.get(item.playerId);
    if (!current || item.input.seq >= current.seq) {
      latest.set(item.playerId, item.input);
    }
  }

  for (const [playerId, input] of latest) {
    const player = state.players.get(playerId);
    if (!player || input.seq < player.lastInputSeq) continue;

    const len = Math.hypot(input.dx, input.dy);
    const nx = len > 1 ? input.dx / len : input.dx;
    const ny = len > 1 ? input.dy / len : input.dy;

    player.x = clamp(player.x + nx * SPEED_PER_TICK, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
    player.y = clamp(player.y + ny * SPEED_PER_TICK, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);
    player.lastInputSeq = input.seq;

    const wasPressed = state.lastActions.get(playerId) ?? false;
    if (input.action && !wasPressed) {
      triggerPulse(state, player);
    }
    state.lastActions.set(playerId, input.action);
  }

  for (const player of state.players.values()) collectTouchingOrbs(state, player);
  if (state.tick >= state.nextOrbSpawnAt && state.orbs.length < ORB_COUNT + 2) {
    spawnOrb(state);
    state.nextOrbSpawnAt = state.tick + ORB_SPAWN_TICKS;
  }

  const snapshots = Array.from(state.players.values());
  resolvePlayerCollisions(snapshots);

  if (--state.phaseTicks <= 0) finishRound(state);
  return snapshots;
}

export function timeLeftSeconds(state: GameEngineState): number {
  if (state.phase === "playing") return Math.ceil(state.phaseTicks / TICK_RATE);
  if (state.phase === "countdown") return Math.ceil(state.phaseTicks / TICK_RATE);
  if (state.phase === "finished") return 0;
  return ROUND_SECONDS;
}
