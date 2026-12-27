// src/game/rooms.ts
import type { ServerWebSocket } from "bun";
import type { PlayerInputMessage, PlayerSnapshot, Role } from "../protocol/messages";
import {
  addPlayer,
  createEngineState,
  enqueueInput,
  removePlayer,
  stepEngine,
  type GameEngineState,
} from "./engine";

export type ClientData = {
  id: string;
  roomCode: string;
  role: Role;
  playerName?: string;
};

export type Room = {
  code: string;
  screens: Set<ServerWebSocket<ClientData>>;
  pads: Map<string, ServerWebSocket<ClientData>>;
  engine: GameEngineState;
  reconnectTimers: Map<string, ReturnType<typeof setTimeout>>;
  emptySince: number | null;
};

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const RECONNECT_GRACE_MS = 15_000;
const EMPTY_ROOM_TTL_MS = 60_000;

export class RoomManager {
  private readonly rooms = new Map<string, Room>();

  makeRoomCode(): string {
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    return this.rooms.has(code) ? this.makeRoomCode() : code;
  }

  getRoom(code: string): Room | undefined {
    return this.rooms.get(code.trim().toUpperCase());
  }

  getOrCreateRoom(rawCode?: string): Room {
    const normalized = rawCode?.trim().toUpperCase() || this.makeRoomCode();
    let room = this.rooms.get(normalized);
    if (!room) {
      room = {
        code: normalized,
        screens: new Set(),
        pads: new Map(),
        engine: createEngineState(),
        reconnectTimers: new Map(),
        emptySince: null,
      };
      this.rooms.set(normalized, room);
    }
    room.emptySince = null;
    return room;
  }

  joinScreen(roomCode: string, ws: ServerWebSocket<ClientData>): Room {
    const room = this.getOrCreateRoom(roomCode);
    room.screens.add(ws);
    room.emptySince = null;
    return room;
  }

  joinPad(
    roomCode: string,
    playerId: string,
    ws: ServerWebSocket<ClientData>,
    playerName?: string
  ): { room: Room; player: PlayerSnapshot } {
    const room = this.getOrCreateRoom(roomCode);

    // Laufenden Reconnect-Timer abbrechen, falls derselbe Slot zurückkommt
    const pendingTimer = room.reconnectTimers.get(playerId);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      room.reconnectTimers.delete(playerId);
    }

    room.pads.set(playerId, ws);
    room.emptySince = null;
    const player = addPlayer(room.engine, playerId, playerName);
    return { room, player };
  }

  leave(ws: ServerWebSocket<ClientData>): void {
    const { id, roomCode, role } = ws.data;
    const room = this.rooms.get(roomCode);
    if (!room) return;

    if (role === "screen") {
      room.screens.delete(ws);
    } else {
