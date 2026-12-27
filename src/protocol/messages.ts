// src/protocol/messages.ts

export type Role = "screen" | "pad";
export type Phase = "lobby" | "countdown" | "playing" | "finished";

export type JoinMessage = {
  type: "join";
  role: Role;
  room: string;
  playerId?: string;
  color?: string;
};

export type PlayerInputMessage = {
  dx: number; // -1..1
  dy: number; // -1..1
  action: boolean;
  seq: number;
};

export type PlayerSnapshot = {
  id: string;
  name: string;
  x: number;
  y: number;
  score: number;
  color: string;
  lastInputSeq: number;
  cooldownTicks: number;
};

export type ArenaSize = {
  w: number;
  h: number;
};

export type Orb = {
  id: number;
  x: number;
  y: number;
};

export type PulseEffect = {
  x: number;
  y: number;
  color: string;
  tick: number;
};

export type ScreenStateMessage = {
  type: "state";
  room: string;
  tick: number;
  phase: Phase;
  round: number;
  timeLeft: number; // Sekunden
  arena: ArenaSize;
  players: PlayerSnapshot[];
  orbs: Orb[];
  pulses: PulseEffect[];
  winnerId: string | null;
  winnerName: string | null;
};

export type PadStateMessage = {
  type: "pad_state";
  room: string;
  playerId: string;
  score: number;
  color: string;
  phase: Phase;
  timeLeft: number;
  cooldown: number; // 0..1 (1 = bereit)
  winnerName: string | null;
};

export type ClientPingMessage = {
  type: "ping";
  t: number;
};

export type ClientStartRoundMessage = {
  type: "start_round";
};

export type ServerPongMessage = {
  type: "pong";
  t: number;
};

export type ServerMessage =
  | JoinMessage
  | ScreenStateMessage
  | PadStateMessage
  | ServerPongMessage;

export function clampAxis(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

function decode(raw: string | Uint8Array): Record<string, unknown> | null {
  try {
    const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw);
    const parsed = JSON.parse(text) as Record<string, unknown>;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function parseClientPing(raw: string | Uint8Array): ClientPingMessage | null {
  const parsed = decode(raw);
  if (!parsed || parsed.type !== "ping") return null;
  if (typeof parsed.t !== "number" || !Number.isFinite(parsed.t)) return null;
  return { type: "ping", t: parsed.t };
}

export function parseStartRound(raw: string | Uint8Array): ClientStartRoundMessage | null {
  const parsed = decode(raw);
  if (!parsed || parsed.type !== "start_round") return null;
  return { type: "start_round" };
}

export function parsePlayerInput(raw: string | Uint8Array): PlayerInputMessage | null {
  const parsed = decode(raw);
  if (!parsed || "type" in parsed) return null;

  const seqRaw = parsed.seq;
  const seq = typeof seqRaw === "number" && Number.isFinite(seqRaw) ? Math.max(0, Math.floor(seqRaw)) : 0;

  return {
    dx: clampAxis(parsed.dx),
    dy: clampAxis(parsed.dy),
    action: Boolean(parsed.action),
    seq,
  };
}

export function encodeServerMessage(msg: ServerMessage): string {
  return JSON.stringify(msg);
}
