// src/protocol/messages.ts

export type Role = "screen" | "pad";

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
};

export type ArenaSize = {
  w: number;
  h: number;
};

export type ScreenStateMessage = {
  type: "state";
  room: string;
  tick: number;
  arena: ArenaSize;
  players: PlayerSnapshot[];
};

export type PadStateMessage = {
  type: "pad_state";
  room: string;
  playerId: string;
  score: number;
  color: string;
};

export type ServerMessage = JoinMessage | ScreenStateMessage | PadStateMessage;

export function clampAxis(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

export function parsePlayerInput(raw: string | Uint8Array): PlayerInputMessage | null {
  try {
    const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw);
    const parsed = JSON.parse(text) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const seqRaw = parsed.seq;
    const seq = typeof seqRaw === "number" && Number.isFinite(seqRaw) ? Math.max(0, Math.floor(seqRaw)) : 0;

    return {
      dx: clampAxis(parsed.dx),
      dy: clampAxis(parsed.dy),
      action: Boolean(parsed.action),
      seq,
    };
  } catch {
    return null;
  }
}

export function encodeServerMessage(msg: ServerMessage): string {
  return JSON.stringify(msg);
}
