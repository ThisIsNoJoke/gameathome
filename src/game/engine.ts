// src/game/engine.ts
import type { ArenaSize, PlayerInputMessage, PlayerSnapshot } from "../protocol/messages";

export const ARENA: ArenaSize = { w: 1280, h: 720 };
export const PLAYER_RADIUS = 24;
export const SPEED_PER_TICK = 10;
export const MAX_QUEUED_INPUTS = 512;

export const PLAYER_COLORS = [
  "#22d3ee",
  "#f97316",
  "#a3e635",
  "#f43f5e",
  "#eab308",
  "#c084fc",
] as const;

export type QueuedInput = {
  playerId: string;
  input: PlayerInputMessage;
};

export type GameEngineState = {
  tick: number;
  players: Map<string, PlayerSnapshot>;
  inputQueue: QueuedInput[];
  colorCursor: number;
};

export function createEngineState(): GameEngineState {
  return {
    tick: 0,
    players: new Map(),
    inputQueue: [],
    colorCursor: 0,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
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

  const player: PlayerSnapshot = {
    id,
    name: name?.trim() || `Spieler ${state.players.size + 1}`,
    x: spawn ? clamp(spawn.x, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS) : ARENA.w / 2 + (Math.random() - 0.5) * 200,
    y: spawn ? clamp(spawn.y, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS) : ARENA.h / 2 + (Math.random() - 0.5) * 200,
    score: 0,
    color,
    lastInputSeq: 0,
  };

  state.players.set(id, player);
  return player;
}

export function removePlayer(state: GameEngineState, id: string): boolean {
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

export function stepEngine(state: GameEngineState): PlayerSnapshot[] {
  state.tick++;

  while (state.inputQueue.length > 0) {
    const item = state.inputQueue.shift()!;
    const player = state.players.get(item.playerId);
    if (!player) continue;

    if (item.input.seq < player.lastInputSeq) {
      continue;
    }

    const len = Math.hypot(item.input.dx, item.input.dy);
    const nx = len > 1 ? item.input.dx / len : item.input.dx;
    const ny = len > 1 ? item.input.dy / len : item.input.dy;

    player.x = clamp(player.x + nx * SPEED_PER_TICK, PLAYER_RADIUS, ARENA.w - PLAYER_RADIUS);
    player.y = clamp(player.y + ny * SPEED_PER_TICK, PLAYER_RADIUS, ARENA.h - PLAYER_RADIUS);
    player.lastInputSeq = item.input.seq;

    if (item.input.action) {
      player.score += 1;
    }
  }

  const snapshots = Array.from(state.players.values());
  resolvePlayerCollisions(snapshots);
  return snapshots;
}
