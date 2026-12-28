// scripts/perf.ts — GEMEINSAM. Leistungstest: echter Server, echte WebSockets, nachgestelltes Funknetz.
//   bun run perf                                     Breitseite, 3 Menschen und 3 Computer, alle Netze gleichzeitig, 30 s
//   bun run perf --spieler 8 --computer 8 --karte weite --sekunden 60
//   bun run perf --spiel querschlaeger --computer 0
// Läuft auch in Termux auf dem Host-Handy: So sieht man, was genau dieses Gerät schafft.
// "Bild" rechnet mit demselben Abspielkopf wie die Handys (src/kit/playback.ts), 60 Bilder je Sekunde.
import { readFileSync } from "node:fs";
import net from "node:net";
import { patch, unframe } from "../src/kit/delta";
import { Playback } from "../src/kit/playback";
import { wire } from "../src/games/breitseite/pack";
import type { LobbyMsg } from "../src/kit/rooms";

const arg = (key: string, standard: string) => { const i = process.argv.indexOf(`--${key}`); return i > 0 ? process.argv[i + 1] ?? standard : standard; };
const GAME = arg("spiel", "breitseite"), PEOPLE = Number(arg("spieler", "3")), BOTS = Number(arg("computer", "3")), MAP = arg("karte", ""), SECONDS = Number(arg("sekunden", "30")), FRAME = 1000 / 60;

/** delay: ein Weg in ms, jitter: mittlere Schwankung, every/stall: alle so viele ms bleibt alles so lange stecken (TCP wartet auf ein verlorenes Paket) */
type Net = { name: string; delay: number; jitter: number; every: number; stall: number; /** Byte je ms, fehlt = unbegrenzt */ rate?: number };
const NETS: Net[] = [
  { name: "Host selbst", delay: 0, jitter: 0, every: Infinity, stall: 0 },
  { name: "WLAN", delay: 3, jitter: 8, every: 2500, stall: 120 },
  { name: "schlechtes WLAN", delay: 5, jitter: 20, every: 1500, stall: 250 },
  { name: "Tunnel/Internet", delay: 35, jitter: 12, every: 4000, stall: 200 },
  { name: "enge Leitung", delay: 30, jitter: 8, every: 5000, stall: 150, rate: 5 },
];

function proxy(to: number, n: Net): Promise<number> {
  const pipe = (from: net.Socket, into: net.Socket) => {
    const queue: Buffer[] = []; // Timer dürfen sich überholen, die Daten nicht
    let last = 0, until = 0, free = 0, next = performance.now() + Math.random() * n.every;
    from.on("data", (chunk) => {
      const d = chunk as Buffer;
      const now = performance.now();
      if (now > next) { until = now + n.stall * (0.5 + Math.random()); next = now + n.every * (0.5 + Math.random()); }
      if (n.rate) free = Math.max(free, now) + d.length / n.rate;
      last = Math.max(last, Math.max(now, until, free) + n.delay - Math.log(1 - Math.random()) * n.jitter);
      if (!queue.length && last - now < 0.5) { into.write(d); return; }
      queue.push(d); setTimeout(() => into.write(queue.shift()!), last - now);
    });
    from.on("close", () => into.destroy()); from.on("error", () => into.destroy());
  };
  return new Promise((ok) => {
    const s = net.createServer((c) => { c.setNoDelay(); const up = net.connect(to, "127.0.0.1"); up.setNoDelay(); pipe(c, up); pipe(up, c); });
    s.listen(0, "127.0.0.1", () => ok((s.address() as net.AddressInfo).port));
  });
}
const freePort = () => new Promise<number>((ok) => { const s = net.createServer(); s.listen(0, "127.0.0.1", () => { const p = (s.address() as net.AddressInfo).port; s.close(() => ok(p)); }); });
const at = (list: number[], p: number) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) * p)] ?? 0;
/** Rechenzeit eines Prozesses in ms; null, wo es /proc nicht gibt */
const cpu = (pid: number) => { try { const f = readFileSync(`/proc/${pid}/stat`, "utf8").split(") ")[1].split(" "); return (Number(f[11]) + Number(f[12])) * 10; } catch { return null; } };

class Phone {
  readonly ws: WebSocket;
  lobby: LobbyMsg | null = null;
  readonly arrivals: { at: number; n: number }[] = []; readonly sizes: number[] = [];
  play: Playback<unknown> | null = null;
  private raw: unknown = null; private got = 0; private order = 0; private ms = 50;
  readonly answers: number[] = []; readonly pings: number[] = []; frames = 0; still = 0; uneven = 0; readonly delays: number[] = [];
  private sent = new Map<number, number>(); private ack = 0; private head = -1; private measuring = false;
  constructor(port: number, readonly i: number) {
    this.ws = new WebSocket(`ws://127.0.0.1:${port}/ws/${GAME}?${new URLSearchParams({ room: "PERF", pid: `messung${i}`, name: `Test ${i}` })}`);
    this.ws.binaryType = "arraybuffer";
    this.ws.onmessage = (e) => {
      const text = typeof e.data === "string", m = text ? JSON.parse(e.data) : { t: "d", ...unframe(e.data as ArrayBuffer) }, now = performance.now();
      if (m.t === "lobby") this.lobby = m;
      else if (m.t === "start") { this.raw = null; this.got = 0; this.ms = m.ms; this.play = new Playback(m.ms); }
      else if (m.t === "pong") this.pings.push(now - m.at);
      else if (m.t === "s" || m.t === "d") {
        this.raw = m.t === "s" ? m.s : text ? patch(this.raw, m.d) : wire.patch(this.raw as never, m.d);
        this.got = m.n;
        this.play?.push(m.n, this.raw, now);
        if (this.measuring) { this.arrivals.push({ at: now, n: m.n }); this.sizes.push(text ? e.data.length : e.data.byteLength); }
        // Breitseite meldet, welche Eingabe zuletzt ankam: Zeit vom Daumen bis zur Antwort
        const q = (this.raw as { p?: { q?: number }[] }).p?.[this.lobby?.you ?? -1]?.q;
        if (q && q !== this.ack) { this.ack = q; const t = this.sent.get(q); if (t && this.measuring) this.answers.push(now - t); }
      }
    };
  }
  send(m: object): void { if (this.ws.readyState === 1) this.ws.send(JSON.stringify(m)); }
  measure(): void { this.measuring = true; }
  steer(now: number): void { const a = now / 1500 + this.i; this.sent.set(++this.order, now); this.send({ t: "in", x: Math.cos(a), y: Math.sin(a), a: 0, b: 0, q: this.order, got: this.got }); }
  frame(now: number, dt: number): void {
    const p = this.play, t = p?.advance(now, () => {});
    if (!p || t === null || t === undefined || !p.a || !p.b) return;
    const head = (p.a.n + (p.b.n - p.a.n) * t) * this.ms, step = head - this.head;
    if (this.measuring && this.head >= 0) { this.frames++; if (step < dt * 0.1) this.still++; if (Math.abs(step - dt) > dt * 0.5) this.uneven++; this.delays.push(p.delay); }
    this.head = head;
  }
}

async function measure(n: Net): Promise<Record<string, string>> {
  const port = await freePort();
  const srv = Bun.spawn(["bun", "run", "src/server.ts"], { env: { ...process.env, PORT: String(port), OPEN_GAMES: "1" }, stdout: "ignore", stderr: "inherit" });
  const until = async (what: string, ok: () => boolean | Promise<boolean>) => { for (let i = 0; i < 150; i++) { if (await ok()) return; await Bun.sleep(100); } throw new Error(`${n.name}: ${what} hat nicht geklappt`); };
  try {
    await until("Serverstart", () => fetch(`http://127.0.0.1:${port}/health`).then((r) => r.ok, () => false));
    const via = await proxy(port, n), phones = Array.from({ length: PEOPLE }, (_, i) => new Phone(via, i));
    await until("Beitreten", () => phones.every((p) => p.lobby && p.lobby.you >= 0) && phones.some((p) => p.lobby!.boss));
    const boss = phones.find((p) => p.lobby!.boss)!;
    if (MAP) boss.send({ t: "set", key: "map", v: MAP });
    const bots = () => boss.lobby!.seats.filter((s) => s.bot).length;
    for (let i = 0; i < 40 && bots() !== BOTS; i++) {
      const seats = boss.lobby!.seats, was = bots(), size = (t: number) => seats.filter((s) => s.team === t).length;
      if (was > BOTS) boss.send({ t: "kick", i: seats.findIndex((s) => s.bot) }); else boss.send({ t: "bot+", team: size(0) > size(1) ? 1 : 0 });
      await until("Aufstellung", () => bots() !== was);
    }
    boss.send({ t: "start" });
    await until("Start", () => phones.every((p) => p.play));
    let before = performance.now(), sent = 0;
    const loop = setInterval(() => {
      const now = performance.now();
      // Feste Bildabstände: Schwankungen des Testprogramms sollen nicht als Ruckler zählen
      while (before + FRAME <= now) { before += FRAME; for (const p of phones) p.frame(before, FRAME); }
      if (now - sent > 45) { sent = now; for (const p of phones) p.steer(now); }
    }, 4);
    const pings = setInterval(() => { for (const p of phones) p.send({ t: "ping", at: performance.now() }); }, 500);
    await Bun.sleep(6000); // Countdown, die ersten Truppen und das Einpendeln des Puffers
    phones.forEach((p) => p.measure());
    const c0 = cpu(srv.pid), t0 = performance.now();
    await Bun.sleep(SECONDS * 1000);
    const c1 = cpu(srv.pid), took = performance.now() - t0;
    clearInterval(loop); clearInterval(pings);
    const sum = (f: (p: Phone) => number) => phones.reduce((k, p) => k + f(p), 0), all = (f: (p: Phone) => number[]) => phones.flatMap(f);
    const gaps = all((p) => p.arrivals.slice(1).map((x, i) => x.at - p.arrivals[i].at)), sizes = all((p) => p.sizes), frames = sum((p) => p.frames);
    phones.forEach((p) => p.ws.close());
    return {
      "Takte je Sekunde": (phones[0].arrivals.length / (took / 1000)).toFixed(1),
      "Server-CPU (ein Kern)": c0 === null || c1 === null ? "?" : `${(((c1 - c0) / took) * 100).toFixed(1)} %`,
      "Daten je Handy": `${(sum((p) => p.sizes.reduce((a, b) => a + b, 0)) / PEOPLE / (took / 1000) / 1024).toFixed(1)} KB/s`,
      "Paket üblich / groß": `${at(sizes, 0.5)} / ${at(sizes, 0.99)} Byte`,
      "Ping": `${at(all((p) => p.pings), 0.5).toFixed(0)} ms`,
      "Lücke 99 % / längste": `${at(gaps, 0.99).toFixed(0)} / ${at(gaps, 1).toFixed(0)} ms`,
      "Puffer": `${at(all((p) => p.delays), 0.5).toFixed(0)} ms`,
      "Bild steht": `${((sum((p) => p.still) / frames) * 100).toFixed(1)} %`,
      "Bild ungleichmäßig": `${((sum((p) => p.uneven) / frames) * 100).toFixed(1)} %`,
      ...(all((p) => p.answers).length ? { "Daumen bis Antwort": `${at(all((p) => p.answers), 0.5).toFixed(0)} ms` } : {}),
    };
  } finally { srv.kill(); }
}

console.log(`${GAME}${MAP ? ` (${MAP})` : ""}: ${PEOPLE} Menschen, ${BOTS} Computer, ${SECONDS} s je Netz, alle gleichzeitig …\n`);
const results = await Promise.all(NETS.map(measure)), rows = Object.keys(results[0]), wide = Math.max(...rows.map((r) => r.length)) + 2, col = 18;
console.log(" ".repeat(wide) + NETS.map((n) => n.name.padStart(col)).join(""));
for (const r of rows) console.log(r.padEnd(wide) + results.map((x) => (x[r] ?? "").padStart(col)).join(""));
process.exit(0);
