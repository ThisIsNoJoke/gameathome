// tests/lebenszeichen.test.ts — GEMEINSAM (Branch "basis"). Wer fehlt, wird bemerkt, und wer zurückkommt, spielt weiter (src/pulse.ts, public/start/live.js)
import { afterAll, beforeAll, expect, test } from "bun:test";
import { RoomManager } from "../src/game/rooms";
import { GAMES } from "../src/games/registry";
import type { Conn } from "../src/games/types";
import { driver, type Seat } from "../src/kit/rooms";
import { AWAY_MS, CUT_MS, MARK, model, Pulse } from "../src/pulse";
import breitseite from "../src/games/breitseite/server";

function setup() {
  let now = 1_000_000;
  const away: string[] = [];
  type Fake = { name: string; cut: boolean; asked: number; send(d: string): void; terminate(): void };
  const p = new Pulse<Fake>((l, on) => away.push(`${l.name} ${on ? "weg" : "da"}`), () => now);
  const line = (name: string, game = "breitseite", page = name + "seite1", hello = true) => {
    const l: Fake = { name, cut: false, asked: 0, send: () => { l.asked++; }, terminate: () => { l.cut = true; p.close(l); } };
    p.open(l, { game, pid: name + "pid", name, watch: false });
    if (hello) p.message(l, MARK + JSON.stringify({ t: "hi", dev: name + "geraet", page, app: true, ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605 Safari/604" }));
    return Object.assign(l, { say: (m: object) => p.message(l, MARK + JSON.stringify(m)) });
  };
  /** Zeit vergeht, alle in alive antworten */
  const wait = (ms: number, alive: { say(m: object): unknown }[] = []) => { for (let t = 0; t < ms; t += 1000) { now += 1000; p.tick(); for (const l of alive) l.say({ t: "pong", at: now - 20 }); } };
  return { p, line, wait, away, jump: (ms: number) => { now += ms; p.tick(); }, texts: () => p.status().log.map((e) => `${e.who}: ${e.text}`), state: (n = 0) => p.status().devices[n] };
}

test("Wer nicht mehr antwortet, gilt nach Sekunden als weg und wird dann getrennt, wer antwortet, bleibt", () => {
  const { line, wait, away, state, texts } = setup(), anna = line("anna"), ben = line("benno");
  wait(20_000, [anna, ben]);
  expect(away).toEqual([]);
  expect(state()).toMatchObject({ name: "anna", state: "da", rtt: 20, app: true, model: "iPhone, iOS 18.1, Safari" });
  wait(AWAY_MS + 1000, [ben]);
  expect(away).toEqual(["anna weg"]); expect(anna.cut).toBe(false); expect(state().state).toBe("still");
  // Nur ein Aussetzer: Jede Nachricht zählt als Lebenszeichen
  anna.say({ t: "probe" });
  expect(away).toEqual(["anna weg", "anna da"]); expect(state()).toMatchObject({ state: "da", drops: 1 });
  wait(CUT_MS + 2000, [ben]);
  expect(anna.cut).toBe(true); expect(ben.cut).toBe(false);
  wait(4000, [ben]);
  expect(state().state).toBe("weg");
  // Die Web-App wurde neu gestartet, die Kennung ist neu, die Person nicht
  line("anna", "breitseite", "annaseite2");
  expect(state()).toMatchObject({ n: 1, state: "da", drops: 2 });
  expect(texts().at(-1)).toMatch(/^anna \(1\): Wieder da nach \d/);
});

test("Gesperrtes Handy wird sofort vertreten, kurzes Ausblenden beim Seitenwechsel steht nicht im Protokoll", () => {
  const { line, wait, away, state, texts } = setup(), anna = line("anna");
  anna.say({ t: "hid", hid: true }); anna.say({ t: "probe", hid: false });
  expect(away).toEqual(["anna weg", "anna da"]);
  wait(5000, [anna]);
  expect(texts().some((t) => /gesperrt/.test(t))).toBe(false);
  anna.say({ t: "hid", hid: true });
  wait(5000, [anna]);
  expect(away.at(-1)).toBe("anna weg"); expect(state().state).toBe("hintergrund"); // antwortet im Hintergrund weiter
  anna.say({ t: "probe", hid: false });
  expect(away.at(-1)).toBe("anna da");
  expect(texts().slice(-2)).toEqual(["anna (1): Handy gesperrt oder andere App offen", "anna (1): Nach 5,0 s wieder im Vordergrund"]);
});

test("Neue Leitung derselben Seite löst die alte ab, ein zweiter Tab nicht", () => {
  const { line } = setup(), old = line("anna"), tab = line("anna", "breitseite", "annaseite9");
  expect(old.cut).toBe(false);
  line("anna");
  expect(old.cut).toBe(true); expect(tab.cut).toBe(false);
});

test("Stand der Server selbst, wird niemand getrennt. Seiten ohne live.js bleiben unbehelligt", () => {
  const { line, wait, jump, texts } = setup(), anna = line("anna"), alt = line("altes", "breitseite", "x", false);
  wait(3000, [anna]);
  jump(60_000);
  expect(anna.cut).toBe(false); expect(texts().at(-1)).toMatch(/^Server: Stand 60 s still/);
  wait(40_000, [anna]);
  expect(alt.cut).toBe(false); expect(alt.asked).toBe(0);
});

test("Meldungen: nur Lebenszeichen werden abgefangen, Flut und Unsinn schaden nicht, pid bleibt geheim", () => {
  const { p, line, state } = setup(), anna = line("anna");
  expect(p.message(anna, '{"t":"in"}')).toBe(false); expect(p.message(anna, new Uint8Array([1, 2]))).toBe(false);
  for (const bad of ["", "{", "null", "[]", '{"t":"hi","dev":5}', '{"log":[null,5,{"text":3}]}', '{"t":"pong","at":"x","fps":1e99}']) expect(p.message(anna, MARK + bad)).toBe(true);
  for (let i = 0; i < 200; i++) anna.say({ t: "log", log: [{ text: "Fehler\n" + "x".repeat(999), bad: true }] });
  expect(state().errors).toBeLessThanOrEqual(30);
  expect(Math.max(...p.status().log.map((e) => e.text.length))).toBeLessThanOrEqual(300);
  expect(JSON.stringify(p.status())).not.toContain("annapid");
  expect(model("Mozilla/5.0 (Linux; Android 14; SM-G991B) AppleWebKit/537 Chrome/120 Mobile Safari/537")).toBe("SM-G991B, Android 14, Chrome");
});

test("Baukasten: Der Computer vertritt, Platz und Partie bleiben, sync schickt alles von vorn", () => {
  const got: any[] = [], c: Conn = { pid: "weganna", room: "WEG1", name: "Anna", watch: false, send: (d) => { got.push(typeof d === "string" ? JSON.parse(d) : { t: "bin" }); } };
  const say = (m: object) => breitseite.message(c, JSON.stringify(m)), seat = () => got.findLast((m) => m.t === "lobby").seats[got.findLast((m) => m.t === "lobby").you];
  breitseite.open(c); say({ t: "start" }); breitseite.tick(); breitseite.tick();
  breitseite.away!(c, true);
  expect(seat()).toMatchObject({ name: "Anna", on: false, bot: 0 });
  breitseite.away!(c, false);
  expect(seat()).toMatchObject({ on: true });
  got.length = 0; say({ t: "sync" }); breitseite.tick(); breitseite.tick();
  expect(got.map((m) => m.t)).toEqual(["lobby", "start", "s", "bin"]);
  breitseite.close(c);
  const s: Seat = { pid: "a", name: "A", color: 0, team: 0, bot: 0, on: true, away: true, offAt: 1000 };
  expect([driver(s, 1500), driver(s, 4000), driver({ ...s, away: false }, 4000)]).toEqual([0, 2, 0]);
});

test("Alle Spiele: Schließt die alte Leitung erst nach der neuen, bleibt der Spieler drin", () => {
  for (const g of GAMES) {
    let news = 0; // manche Spiele senden nur bei Änderungen
    const conn = (send: () => void): Conn => ({ pid: "doppelanna", room: "DOPP", name: "Anna", watch: false, send }), tv: Conn = { ...conn(() => {}), pid: "doppeltv", watch: true }, old = conn(() => {}), fresh = conn(() => { news++; });
    g.open(tv); g.open(old); g.tick(); g.open(fresh); g.close(old);
    for (let i = 0; i < 60; i++) g.tick();
    g.message(fresh, JSON.stringify({ t: "ping", at: 1, c: 1 }));
    expect(`${g.id} ${g.rooms().find((r) => r.code === "DOPP")?.players.length}`).toBe(`${g.id} 1`);
    expect(news).toBeGreaterThan(0);
    g.close(fresh); g.close(tv);
  }
});

test("Orb Rush: Die alte Leitung wirft den zurückgekehrten Spieler nicht hinaus", () => {
  const m = new RoomManager(), ws = () => ({ data: { id: "anna", roomCode: "ORBS", role: "pad" } }) as never, old = ws(), fresh = ws();
  m.joinPad("ORBS", "anna", old, "Anna");
  const { room } = m.joinPad("ORBS", "anna", fresh, "Anna");
  m.leave(old);
  expect(room.pads.get("anna")).toBe(fresh);
  m.leave(fresh);
  expect(room.pads.size).toBe(0);
  for (const t of room.reconnectTimers.values()) clearTimeout(t);
});

// ---------- live.js im nachgestellten Browser gegen einen echten WebSocket-Server ----------
let srv: ReturnType<typeof Bun.serve>, mute = false;
beforeAll(() => {
  srv = Bun.serve({ port: 0, fetch: (req, s) => (s.upgrade(req, { data: undefined }) ? undefined : new Response("ok")), websocket: {
    open(ws) { ws.send(MARK + JSON.stringify({ t: "ping", at: 7 })); ws.send("Spielstand"); },
    message(ws, m) { if (!mute) ws.send(m === MARK + '{"t":"probe","hid":false}' ? MARK + '{"t":"ping","at":8}' : `Echo ${String(m)}`); },
  } });
});
afterAll(() => { void srv.stop(true); });

test("live.js: Spiele sehen keine Lebenszeichen, eine stumme Leitung wird nach dem Aufwachen genau einmal als geschlossen gemeldet", async () => {
  const on: Record<string, ((e: object) => void)[]> = {}, listen = (k: string, f: (e: object) => void) => { (on[k] ??= []).push(f); }, kept = new Map<string, string>(), timers: ReturnType<typeof setInterval>[] = [];
  const location = new URL(`http://127.0.0.1:${srv.port}/g/breitseite/`), doc = { hidden: false, addEventListener: listen }, win = { WebSocket } as any;
  new Function("window", "document", "location", "navigator", "sessionStorage", "matchMedia", "addEventListener", "requestAnimationFrame", "setInterval", await Bun.file("public/start/live.js").text())(
    win, doc, location, { userAgent: "Test" }, { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) },
    () => ({ matches: false }), listen, () => 0, (f: () => void, ms: number) => timers.push(setInterval(f, ms)));
  const ws = new win.WebSocket(`ws://${location.host}/ws/breitseite?pid=x`) as WebSocket, got: string[] = [], closed: number[] = [];
  ws.onmessage = (e) => got.push(String(e.data)); ws.onclose = (e) => closed.push(e.code);
  const until = async (ok: () => boolean) => { for (let i = 0; i < 200 && !ok(); i++) await Bun.sleep(25); expect(ok()).toBe(true); };
  await until(() => got.length > 2);
  expect(got[0]).toBe("Spielstand");
  expect(got.every((m) => !m.startsWith(MARK))).toBe(true);
  expect(got.some((m) => m.includes('"t":"hi"') && m.includes('"ua":"Test"'))).toBe(true); // die Vorstellung kam beim Server an
  for (const f of on.visibilitychange) f({});
  await Bun.sleep(2600);
  expect(closed).toEqual([]); expect(ws.readyState).toBe(1);
  mute = true;
  for (const f of on.visibilitychange) f({});
  await until(() => closed.length > 0);
  expect(closed).toEqual([4008]); expect(ws.readyState).toBe(3);
  expect(kept.get("live-log")).toContain("Leitung war tot");
  await Bun.sleep(300);
  expect(closed.length).toBe(1);
  timers.forEach(clearInterval);
}, 15_000);
