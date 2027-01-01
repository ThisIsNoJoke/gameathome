// tests/eine-runde.test.ts — GEMEINSAM (Branch "basis"). Am echten Server: Es gibt nie zwei Räume nebeneinander, egal welchen Link ein Gerät benutzt.
import { afterAll, beforeAll, expect, test } from "bun:test";
import { GAMES } from "../src/games/registry";

const port = 20_000 + Math.floor(Math.random() * 20_000), base = `127.0.0.1:${port}`;
let srv: ReturnType<typeof Bun.spawn>;
beforeAll(async () => {
  srv = Bun.spawn(["bun", "run", "src/server.ts"], { env: { ...process.env, PORT: String(port), OPEN_GAMES: "" }, stdout: "ignore", stderr: "inherit" });
  await until(() => fetch(`http://${base}/health`).then((r) => r.ok, () => false));
});
afterAll(() => srv.kill());

async function until(ok: () => boolean | Promise<boolean>, ms = 9000): Promise<void> {
  for (const end = Date.now() + ms; Date.now() < end; await Bun.sleep(40)) if (await ok()) return;
  throw new Error("Zeit abgelaufen");
}
function device(path: string, query: Record<string, string>) {
  const d = { state: "wartet", last: null as any, ws: new WebSocket(`ws://${base}${path}?${new URLSearchParams(query)}`), say: (m: object) => d.ws.send(JSON.stringify(m)) };
  d.ws.onopen = () => { d.state = "offen"; };
  d.ws.onclose = () => { d.state = "zu"; };
  d.ws.onmessage = (e) => { if (typeof e.data === "string") { const m = JSON.parse(e.data); if (m.t !== "ping") d.last = m; } };
  return d;
}
const rooms = async () => ((await (await fetch(`http://${base}/api/games`)).json()) as { id: string; rooms: { code: string; players: string[] }[] }[]).flatMap((g) => g.rooms.map((r) => ({ game: g.id, ...r })));
const page = async (path: string) => (await fetch(`http://${base}${path}`, { redirect: "manual", headers: { "user-agent": "Mobi" } })).status;

test("Alle landen im selben Raum, alte Codes und fremde Spiele legen keinen neuen an, ein neues Spiel beendet das alte", async () => {
  const people = ["annaanna", "benbenben"].map((pid) => device("/ws/party", { pid, name: pid }));
  const play = async (game: string) => {
    await until(() => people.every((p) => p.last?.phase === "vote"));
    for (const p of people) p.say({ t: "vote", game });
    await until(() => people[0].last.members.every((m: { vote: string }) => m.vote === game));
    people[0].say({ t: "go" });
    await until(() => people[0].last.phase === "playing");
  };
  await until(() => people.every((p) => p.last?.members?.length === 2));
  await play("breitseite");

  // Ohne Code, mit altem Code, mit Unsinn: immer dieselbe Runde
  const crew = [{ pid: "annaanna", name: "Anna" }, { pid: "benbenben", name: "Ben", room: "ALT2" }, { pid: "cleocleo", name: "Cleo", room: "zu lang" }].map((q) => device("/ws/breitseite", q as Record<string, string>));
  const strangers = [device("/ws/kistenkracher", { pid: "dorodoro", name: "Doro", room: "FREM" }), device("/ws", { role: "pad", room: "FREM" })];
  await until(() => crew.every((c) => c.state === "offen") && strangers.every((s) => s.state === "zu"));
  await until(async () => (await rooms())[0]?.players.length === 3);
  expect(await rooms()).toMatchObject([{ game: "breitseite", players: ["Anna", "Ben", "Cleo"] }]);
  expect(await Promise.all(["/g/breitseite/", "/g/breitseite/?room=ALT2", "/g/kistenkracher/?room=ALT2", "/pad?room=ALT2"].map(page))).toEqual([200, 200, 302, 302]);

  for (const p of people) p.say({ t: "again" });
  await play("kistenkracher");
  await until(() => crew.every((c) => c.state === "zu"));
  const next = device("/ws/kistenkracher", { pid: "annaanna", name: "Anna" }), late = device("/ws/breitseite", { pid: "benbenben", name: "Ben", room: "ALT2" });
  await until(() => next.state === "offen" && late.state === "zu");
  await until(async () => (await rooms()).length === 1);
  expect(await rooms()).toMatchObject([{ game: "kistenkracher", players: ["Anna"] }]);
}, 30_000);

test("Kein Spiel baut eigene Raum-Links oder fragt nach einem Code", async () => {
  const files = ["src/kit/*.ts", "src/games/*/client/*", "public/tv/*", "public/pad/*", "public/start/*", "public/games/*/*"].flatMap((g) => [...new Bun.Glob(g).scanSync(".")]).filter((f) => /\.(ts|js|html)$/.test(f)).filter((f) => !/app\.js$|qrcode\.js$/.test(f));
  expect(files.length).toBeGreaterThan(GAMES.length);
  const bad: string[] = [];
  for (const f of files) if (/[?&]room=|Raumcode<|set\("room"|get\("room"\)/.test(await Bun.file(f).text())) bad.push(f);
  expect(bad).toEqual([]);
});

test("iPhone: Das Symbol auf dem Home-Bildschirm öffnet den persönlichen Link, nichts anderes", async () => {
  const start = async (q: string) => (await (await fetch(`http://${base}/app.webmanifest${q}`)).json()).start_url;
  expect(await start("?p=annaanna")).toBe("/join?p=annaanna");
  for (const q of ["", "?p=kurz", "?p=https://woanders.example"]) expect(await start(q)).toBe("/join");
  const html = await (await fetch(`http://${base}/join`)).text();
  expect(html).toContain("apple-mobile-web-app-capable");
  expect((await fetch(`http://${base}/start/icon.png`)).headers.get("content-type")).toBe("image/png");
});
