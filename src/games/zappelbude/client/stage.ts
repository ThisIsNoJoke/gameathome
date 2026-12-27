// client/stage.ts — Die Bühne: macht die Musik, tanzt vor, zeigt Punkte. Läuft auf Fernseher, Laptop oder dem Server-Handy selbst.
import { GRADES, stars } from "../choreo";
import { iconPose, MOVE, poseAt } from "../moves";
import { SONG, SONGS } from "../songs";
import type { FileSong, RateMsg, State } from "../server";
import { findBeat } from "./beat";
import { drawDancer, lookFor, THEMES, type Look, type Theme } from "./dancer";
import { connect, esc, query, random, store, type Net } from "./net";
import { beatAt, COLORS, dancerRow, LEVELS, starRow, videoDialog } from "./shared";
import { RATE, render } from "./synth";
import { Video } from "./video";

declare const qrcode: ((type: number, level: string) => { addData(s: string): void; make(): void; createSvgTag(o: object): string }) | undefined;

export function stage(): void {
  document.body.className = "stage";
  document.body.innerHTML = `<canvas id="view"></canvas>
    <section id="lobby" hidden>
      <div id="left"><h1>Zappel&shy;bude</h1><div id="songs"></div><div id="levels"></div><div class="dancers"></div><div id="fix"><button id="shift">Takt um einen halben Schlag verschieben</button><button id="retap">Takt neu klopfen</button></div></div>
      <div id="right"><div id="qr"></div><p id="join"></p><ul id="crew"></ul><p id="msg"></p><button id="start">Tanzen</button></div>
    </section>
    <div id="video"></div><section id="tap" hidden><h2></h2><p></p><div id="dots"></div></section>
    <div id="title" hidden></div><ol id="score" hidden></ol><div id="big"></div>
    <section id="result" hidden></section>
    <button id="unlock" hidden><b>Einmal tippen</b><span>dann darf dieser Bildschirm Musik machen</span></button>
    <button id="stop" hidden aria-label="Tanz abbrechen">✕</button><input id="file" type="file" accept="audio/*" hidden>
    <div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;
  const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
  const canvas = $<HTMLCanvasElement>("#view"), g = canvas.getContext("2d")!;
  let room = (query.get("room") ?? "").toUpperCase();
  if (!/^[A-Z0-9]{4}$/.test(room)) {
    room = random(4, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
    const u = new URL(location.href); u.searchParams.set("room", room); u.searchParams.set("watch", "1"); history.replaceState(null, "", u);
  }
  let st: State | null = null, joinUrl = "", net: Net, note = "";

  // ---------- Musik ----------
  const ctx = new AudioContext({ latencyHint: "playback" }), volume = ctx.createGain();
  volume.connect(ctx.destination);
  let cache: { song: string; buffer: AudioBuffer } | null = null, fileBuffer: AudioBuffer | null = null, playing: { key: string; src: AudioBufferSourceNode } | null = null, loading = "";
  const audible = () => ctx.state === "running";
  const tell = () => { net.send({ t: "audio", on: audible() }); if (st) show(); };
  ctx.onstatechange = tell;
  // Kommt man über die Startseite, ist Ton oft schon erlaubt
  void ctx.resume().catch(() => {});
  addEventListener("pointerdown", () => { if (!audible()) void ctx.resume(); });

  async function prepare(id: string): Promise<AudioBuffer | null> {
    if (id === "datei") return fileBuffer;
    const song = SONG.get(id);
    if (!song) return null;
    if (cache?.song === id) return cache.buffer;
    // In Häppchen rechnen, damit das Bild nicht stehen bleibt
    const out = await render(song, () => new Promise((r) => setTimeout(r, 0)));
    const buffer = ctx.createBuffer(2, out.l.length, RATE);
    buffer.copyToChannel(out.l as Float32Array<ArrayBuffer>, 0); buffer.copyToChannel(out.r as Float32Array<ArrayBuffer>, 1);
    cache = { song: id, buffer };
    return buffer;
  }
  async function load(id: string): Promise<void> {
    if (loading === id) return;
    loading = id;
    const ok = await prepare(id);
    loading = "";
    if (ok && st?.phase === "load" && st.song === id && st.speaker) net.send({ t: "ready", song: id });
  }
  function silence(): void { if (playing) { try { playing.src.stop(); } catch { /* lief noch nicht */ } playing = null; } }
  async function music(s: State): Promise<void> {
    const run = s.run, want = s.phase === "play" && run && s.speaker && run.song !== "extern" && run.song !== "youtube" && audible() ? `${run.song}@${run.startAt}` : null;
    if (playing?.key === want) return;
    if (!want || !run) { if (s.phase !== "result") silence(); return; }
    const buffer = await prepare(run.song);
    if (!buffer || playing?.key === want || st?.run?.startAt !== run.startAt) return;
    silence();
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.connect(volume);
    // Wann erklingt der erste Tanzschlag? Vorspiel der Datei davor, Verzögerung des Lautsprechers abziehen
    const lead = run.song === "datei" ? s.file?.first ?? 0 : 0, late = ctx.outputLatency || ctx.baseLatency || 0;
    const when = ctx.currentTime + (net.local(run.startAt) - performance.now()) / 1000 - lead - late;
    if (when >= ctx.currentTime) src.start(when); else src.start(0, ctx.currentTime - when);
    const total = (run.bars.length * 240) / run.bpm;
    volume.gain.cancelScheduledValues(0); volume.gain.setValueAtTime(1, ctx.currentTime);
    if (run.song === "datei") { const end = Math.max(ctx.currentTime, when + lead + total); volume.gain.setValueAtTime(1, end); volume.gain.linearRampToValueAtTime(0, end + 1.4); }
    playing = { key: want, src };
  }

  // ---------- YouTube ----------
  const beatKey = (id: string) => `zb-yt-${id}`;
  const video = new Video($("#video"), {
    info: (id, title) => {
      // Einmal geklopft, für immer gemerkt (auf diesem Bildschirm)
      let known: { bpm?: unknown; first?: unknown } = {};
      try { known = JSON.parse(store.get(beatKey(id)) ?? "{}") ?? {}; } catch { /* unlesbar: neu klopfen */ }
      net.send({ t: "ytinfo", id, title, bpm: known.bpm, first: known.first });
    },
    error: (id, error) => net.send({ t: "ytinfo", id, error }),
    clock: (c, ended) => { const now = performance.now(); net.send(c ? { t: "clock", playing: true, at: net.server(now), pos: (now - c.zero) / 1000, duration: c.duration } : { t: "clock", playing: false, ended }); },
  });
  const askVideo = videoDialog((m) => { note = ""; net.send(m); });
  function videoFor(s: State): void {
    const mine = s.speaker && s.song === "youtube" && !!s.yt, on = mine && (s.phase === "tap" || s.phase === "load" || s.phase === "play");
    document.body.classList.toggle("video", on);
    if (mine && !s.yt!.error && !s.yt!.title) void video.load(s.yt!.id);
    if (mine && s.yt!.bpm) store.set(beatKey(s.yt!.id), JSON.stringify({ bpm: s.yt!.bpm, first: s.yt!.first }));
    video.run(on);
  }

  async function openFile(f: File): Promise<void> {
    note = `„${f.name}“ wird angehört …`; show();
    try {
      const buffer = await ctx.decodeAudioData(await f.arrayBuffer());
      const l = buffer.getChannelData(0), r = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : l, step = Math.max(1, Math.round(buffer.sampleRate / 11_025)), mono = new Float32Array(Math.floor(l.length / step));
      for (let i = 0; i < mono.length; i++) { let x = 0; for (let k = 0; k < step; k++) x += l[i * step + k] + r[i * step + k]; mono[i] = x / step / 2; }
      await new Promise((ok) => setTimeout(ok, 30));
      const beat = findBeat(mono, buffer.sampleRate / step);
      if (!beat || beat.bars < 8) note = "Darin finde ich keinen klaren Takt. Nehmt „Musik von woanders“ und tippt ihn selbst.";
      else { fileBuffer = buffer; note = ""; net.send({ t: "file", name: f.name.replace(/\.[^.]+$/, ""), ...beat } satisfies FileSong & { t: string }); }
    } catch { note = "Diese Datei kann der Browser nicht abspielen."; }
    show();
  }
  $<HTMLInputElement>("#file").onchange = (e) => { const el = e.target as HTMLInputElement, f = el.files?.[0]; el.value = ""; if (f) void openFile(f); };

  // ---------- Oberfläche ----------
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!b || !st) return;
    if (b.dataset.song === "datei" && (!st.file || st.song === "datei")) $("#file").click();
    else if (b.dataset.song === "youtube" && (!st.yt || st.song === "youtube")) askVideo();
    else if (b.id === "retap" || (b.id === "shift" && st.song === "youtube")) net.send({ t: b.id });
    else if (b.id === "shift" && st.file) {
      // Verhört: Taktanfang wandert in halben Schlägen, nach acht Mal ist man wieder am Anfang
      const f = st.file, half = 30 / f.bpm;
      net.send({ t: "file", ...f, first: (f.first + half) % (half * 8) });
    }
    else if (b.dataset.song) { note = ""; net.send({ t: "song", v: b.dataset.song }); }
    else if (b.dataset.level) net.send({ t: "level", v: Number(b.dataset.level) });
    else if (b.dataset.dancer) net.send({ t: "dancer", v: b.dataset.dancer });
    else if (b.id === "start" || b.dataset.do === "again") net.send({ t: "start" });
    else if (b.id === "stop" || b.dataset.do === "lobby") net.send({ t: "lobby" });
  });

  function show(): void {
    const s = st;
    if (!s) return;
    const lobby = s.phase === "lobby" || s.phase === "load";
    $("#lobby").hidden = !lobby; $("#tap").hidden = s.phase !== "tap"; $("#result").hidden = s.phase !== "result";
    $("#score").hidden = $("#title").hidden = s.phase !== "play"; $("#stop").hidden = s.phase !== "play" && s.phase !== "tap";
    $("#unlock").hidden = audible() || !s.speaker || s.song === "extern";
    if (lobby) {
      $("#songs").innerHTML = [...SONGS.map((x) => [x.id, x.title, `${x.style}, ${x.bpm} Schläge`]), ["datei", s.file ? s.file.name : "Eigene Musikdatei", s.file ? `${Math.round(s.file.bpm)} Schläge, tippen zum Wechseln` : "von diesem Gerät"], ["youtube", s.yt?.title || "YouTube-Video", s.yt ? (s.yt.bpm ? `${Math.round(s.yt.bpm)} Schläge, wechseln` : "Takt noch klopfen") : "Link einfügen, braucht Internet"], ["extern", "Musik von woanders", "Takt selbst tippen"]]
        .map(([id, title, sub]) => `<button data-song="${id}" aria-pressed="${s.song === id}" style="--c:${THEMES[id].sky}"><b>${esc(title)}</b><span>${esc(sub)}</span></button>`).join("");
      $("#levels").innerHTML = LEVELS.map((l, i) => `<button data-level="${i}" aria-pressed="${s.level === i}">${l}</button>`).join("");
      $(".dancers").innerHTML = dancerRow(s);
      $("#retap").hidden = s.song !== "youtube" || !s.yt?.bpm;
      $("#fix").hidden = !s.speaker || (s.song !== "datei" && $("#retap").hidden);
      $("#crew").innerHTML = s.players.map((p) => `<li class="${p.on ? "" : "off"}" style="--c:${COLORS[p.color]}">${esc(p.name)}</li>`).join("");
      $("#msg").textContent = note || s.error || (s.song === "youtube" && s.yt?.error) || (s.song === "youtube" && !s.yt?.title ? "Das Video wird geladen …" : "") || (s.phase === "load" ? "Die Kapelle stimmt sich ein …" : s.players.length ? "" : "Handy zücken, QR-Code scannen, mittanzen.");
      $<HTMLButtonElement>("#start").disabled = !s.players.length || s.phase === "load";
      $("#join").innerHTML = `<b>${s.code}</b><span>${esc(joinUrl.replace(/^https?:\/\//, "").split("?")[0])}</span>`;
    }
    if (s.phase === "tap") {
      const yt = s.song === "youtube";
      $("#tap h2").textContent = yt ? "Klopft den Takt ein" : "Startet jetzt eure Musik";
      $("#tap p").textContent = yt ? `Sobald die Musik spielt, tippt ${s.players.find((p) => p.on)?.name ?? "ihr"} am Handy auf jeden Schlag.` : "Dann tippt am Handy auf jeden Schlag mit.";
    }
    if (s.phase === "tap") $("#dots").innerHTML = s.error ? esc(s.error) : Array.from({ length: 16 }, (_, i) => `<i class="${i < s.taps ? "on" : ""}"></i>`).join("");
    if (s.phase === "play") { $("#title").textContent = s.run!.title; scores(s); }
    if (s.phase === "result") {
      const rows = [...s.players].sort((a, b) => b.points - a.points);
      $("#result").innerHTML = `<h2>${rows.length > 1 && rows[0].points > rows[1].points ? `${esc(rows[0].name)} hat am besten gezappelt` : rows.length > 1 && rows[0].points ? "Unentschieden!" : "Geschafft!"}</h2><p>${esc(s.run?.title ?? "")}</p>
        <ol>${rows.map((p) => `<li style="--c:${COLORS[p.color]}"><b>${esc(p.name)}</b>${starRow(stars(p.points))}<span>${p.grades[3]}× Super</span><strong>${p.points.toLocaleString("de")}</strong></li>`).join("")}</ol>
        <div><button data-do="again">Noch einmal</button><button data-do="lobby">Anderes Lied</button></div>`;
    }
  }
  function scores(s: State, fresh = false): void {
    const order = s.players.map((_, i) => i).sort((a, b) => s.players[b].points - s.players[a].points), box = $("#score");
    if (box.children.length !== s.players.length) box.innerHTML = s.players.map(() => `<li><b></b><strong></strong><em></em></li>`).join("");
    s.players.forEach((p, i) => {
      const li = box.children[i] as HTMLElement, [name, pts, word] = li.children as unknown as HTMLElement[];
      li.style.setProperty("--c", COLORS[p.color]); li.style.order = String(order.indexOf(i)); li.classList.toggle("off", !p.on);
      name.textContent = p.name; pts.textContent = String(p.points);
      if (fresh && p.last !== null) { word.textContent = GRADES[p.last]; word.className = `g${p.last}`; word.getAnimations().forEach((a) => a.cancel()); word.animate([{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1, offset: 0.2 }, { transform: "scale(1)", opacity: 1, offset: 0.8 }, { transform: "scale(1)", opacity: 0 }], { duration: 1500, fill: "forwards" }); }
    });
  }

  net = connect(room, "tv" + random(10, "abcdefghijkmnpqrstuvwxyz"), "", {
    open: () => { $("#net").hidden = true; tell(); },
    lost: () => { $("#net").hidden = false; },
    state: (s) => {
      const old = st;
      st = s;
      if (s.phase === "load" && s.speaker) { if (s.song === "datei" ? fileBuffer : cache?.song === s.song) net.send({ t: "ready", song: s.song }); else void load(s.song); }
      if (old && s.phase === "lobby" && old.song !== s.song) note = "";
      show();
      videoFor(s);
      void music(s);
    },
    rate: (m: RateMsg) => { if (!st) return; m.r.forEach((r, i) => { const p = st!.players[i]; if (p) { p.points = r.points; p.last = r.last; } }); if (st.phase === "play") scores(st, true); },
  });
  void fetch("/api/info").then((r) => r.json()).then((i: { advertisedHost?: string }) => {
    const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
    joinUrl = `${location.protocol}//${local && i.advertisedHost ? i.advertisedHost : location.host}/g/zappelbude/?room=${room}`;
    if (typeof qrcode !== "undefined") { const q = qrcode(0, "M"); q.addData(joinUrl); q.make(); $("#qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
    show();
  }).catch(() => {});

  // ---------- Zeichnen ----------
  let w = 0, h = 0, dpr = 1;
  const size = () => { dpr = Math.min(1.5, devicePixelRatio || 1); w = innerWidth; h = innerHeight; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); };
  addEventListener("resize", size); size();
  const trail: { x: number; y: number; t: number }[] = [], shown = { count: "" };

  function booth(theme: Theme, beat: number, cx: number, floor: number): void {
    const pulse = 1 - (((beat % 1) + 1) % 1), reach = Math.hypot(w, h);
    g.fillStyle = theme.sky; g.fillRect(0, 0, w, h);
    g.save(); g.translate(cx, floor - h * 0.36); g.rotate(beat * 0.02); g.fillStyle = theme.ray; g.beginPath();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.moveTo(0, 0); g.arc(0, 0, reach, a, a + Math.PI / 16); g.closePath(); }
    g.fill(); g.restore();
    // Boden
    g.fillStyle = theme.floorEdge; g.fillRect(0, floor + h * 0.02, w, h);
    g.fillStyle = theme.floor; g.fillRect(0, floor - h * 0.05, w, h * 0.09);
    g.fillStyle = theme.sky; g.globalAlpha = 0.35 + pulse * 0.3; g.beginPath(); g.ellipse(cx, floor + h * 0.0, h * 0.42, h * 0.035, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    // Markise mit Bogenkante und Glühbirnen
    const n = Math.max(8, Math.round(w / (h * 0.13)) | 1), bw = w / n, top = h * 0.055, r = bw / 2;
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fff3dc" : theme.stripe; g.beginPath(); g.rect(i * bw, 0, bw + 0.5, top); g.arc((i + 0.5) * bw, top, r, 0, Math.PI); g.fill(); }
    g.fillStyle = "#0002"; g.fillRect(0, 0, w, h * 0.014);
    const odd = Math.floor(beat) % 2 !== 0;
    for (let i = 0; i <= n; i++) { const on = (i % 2 === 1) === odd, x = i * bw, y = top + h * 0.012; g.fillStyle = theme.bulb; g.globalAlpha = on ? 0.25 * pulse + 0.1 : 0; g.beginPath(); g.arc(x, y, h * 0.03, 0, 7); g.fill(); g.globalAlpha = on ? 1 : 0.55; g.beginPath(); g.arc(x, y, h * 0.0125, 0, 7); g.fill(); g.globalAlpha = 1; }
  }

  function frame(): void {
    requestAnimationFrame(frame);
    if (!st) return;
    const s = st, now = performance.now(), run = s.phase === "play" ? s.run : null, theme = THEMES[s.run && s.phase !== "lobby" ? s.run.song : s.song] ?? THEMES.extern;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bpm = run?.bpm ?? SONG.get(s.song)?.bpm ?? 110, beat = run ? beatAt(run, net.server(now)) : (now * bpm) / 60_000, small = w < h, look = lookFor(s.dancer, theme);
    // In der Aufstellung steht die Figur zwischen den Tafeln, beim Tanzen in der Mitte
    const tv = document.body.classList.contains("video"), clip = tv && !small ? $("#video").offsetLeft : w;
    // Neben dem Video tanzt die Figur im freien Platz links davon
    const cx = tv && !small ? clip * 0.62 : run || small ? w / 2 : w * 0.53, floor = run ? h * (small ? 0.66 : 0.8) : h * 0.9;
    booth(theme, beat, cx, floor);
    if (s.phase === "result" || (small && !run)) return void ($("#big").textContent = "");
    const bars = run?.bars ?? [{ m: "wippen" }], pose = poseAt(bars, run ? beat : ((beat % 4) + 4) % 4), size = Math.min(h * (run ? 0.33 : 0.31), w * (small ? 0.4 : 0.2)), bounce = Math.sin(((beat % 1) + 1) * Math.PI * 2);
    g.fillStyle = "#0003"; g.beginPath(); g.ellipse(cx + pose.x * size, floor, size * 0.42, size * 0.05, 0, 0, 7); g.fill();
    // Schweif des Handschuhs: zeigt, welchen Weg das Handy nehmen soll
    if (run && trail.length > 1) {
      g.lineCap = "round"; g.strokeStyle = look.glove;
      for (let i = 1; i < trail.length; i++) { const age = (now - trail[i].t) / 260; if (age > 1) continue; g.globalAlpha = (1 - age) * 0.6; g.lineWidth = size * 0.15 * (1 - age); g.beginPath(); g.moveTo(trail[i - 1].x, trail[i - 1].y); g.lineTo(trail[i].x, trail[i].y); g.stroke(); }
      g.globalAlpha = 1;
    }
    g.save(); g.translate(cx, floor); g.scale(size, size);
    const { hand } = drawDancer(g, pose, look, { outline: "#fff8e8", width: 0.075, bounce });
    g.restore();
    trail.push({ x: cx + hand[0] * size, y: floor + hand[1] * size, t: now });
    while (trail.length && now - trail[0].t > 280) trail.shift();
    if (run) upcoming(run.bars, beat, theme, look, small);

    let count = "";
    if (run?.paused || (tv && video.stuck)) count = run ? "Das Video macht Pause" : "Läuft das Video? Sonst einmal darauf tippen";
    else if (run && beat < 0 && beat >= -4) count = String(Math.ceil(-beat));
    else if (run && beat < -4) count = "Handy gut festhalten!";
    if (count !== shown.count) { shown.count = count; const b = $("#big"); b.textContent = count; b.classList.toggle("text", count.length > 1); if (count.length === 1) b.animate([{ transform: "scale(1.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.25 }, { transform: "scale(.9)", opacity: 0.2 }], { duration: 60_000 / bpm }); }
  }

  /** Laufband mit den nächsten Schritten; was im Rahmen steht, wird gerade getanzt */
  function upcoming(bars: { m: string; gold: boolean }[], beat: number, theme: Theme, look: Look, small: boolean): void {
    const c = Math.min(h * 0.17, w * (small ? 0.24 : 0.12)), gap = c * 0.12, y = h - c - h * 0.022, x0 = small ? gap : w / 2 - c / 2, pos = beat / 4;
    for (let i = Math.max(0, Math.floor(pos) - 1); i < bars.length; i++) {
      // Karten rücken erst im letzten Schlag weiter, dann kann man sie in Ruhe lesen
      const f = pos - Math.floor(pos), slide = Math.floor(pos) + Math.max(0, (f - 0.75) * 4), x = x0 + (i - Math.max(0, slide)) * (c + gap);
      if (x > w) break;
      const now = i === Math.floor(Math.max(0, pos)), { m, gold } = bars[i];
      if (x < x0 - c - gap) continue;
      g.globalAlpha = x < x0 - 1 ? Math.max(0, 1 - (x0 - x) / c) : 1;
      g.fillStyle = gold ? "#ffcf33" : now ? "#fff8e8" : "#fff3dcd0";
      g.beginPath(); g.roundRect(x, y, c, c, c * 0.14); g.fill();
      if (now) { g.strokeStyle = theme.stripe; g.lineWidth = c * 0.05; g.stroke(); }
      g.save(); g.beginPath(); g.roundRect(x, y, c, c, c * 0.14); g.clip(); g.translate(x + c / 2, y + c * 0.8); g.scale(c * 0.36, c * 0.36);
      drawDancer(g, iconPose(m), look, { flat: { body: "#2b1620", glove: theme.stripe } });
      g.restore();
      g.fillStyle = "#2b1620"; g.textAlign = "center"; g.font = `700 ${c * 0.115}px system-ui, sans-serif`; g.fillText(MOVE.get(m)!.name, x + c / 2, y + c * 0.945, c * 0.92);
      g.globalAlpha = 1;
    }
  }
  frame();
  // Bildschirm anlassen, soweit der Browser das ohne HTTPS erlaubt
  const awake = () => { void navigator.wakeLock?.request("screen").catch(() => {}); };
  addEventListener("pointerdown", awake); document.addEventListener("visibilitychange", () => { if (!document.hidden) awake(); }); awake();
}
