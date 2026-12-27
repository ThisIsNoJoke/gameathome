// client/phone.ts — Das Handy in der Hand: Lied wählen, Bewegungen messen (Sensor oder Wischen), Rückmeldung per Farbe und Vibration.
import { GRADES, INTRO, stars, TAPS } from "../choreo";
import { MOVE } from "../moves";
import { SONGS } from "../songs";
import type { State } from "../server";
import { Shake, Swipe, type Hit } from "./motion";
import { connect, esc, query, random, store, type Net } from "./net";
import { beatAt, COLORS, dancerRow, LEVELS, songName, starRow, videoDialog } from "./shared";

type Permission = { requestPermission?: () => Promise<string> };
const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms); } catch { /* iPhone */ } };
const ARROW = { v: "M12 2l6 7h-4v6h4l-6 7-6-7h4V9H6z", h: "M2 12l7-6v4h6V6l7 6-7 6v-4H9v4z", any: "M12 3a9 9 0 109 9h-3a6 6 0 11-6-6v4l6-5.500-6-5.500z", still: "M5 5h14v14H5z" };

export function phone(): void {
  document.body.className = "phone";
  document.body.innerHTML = `<main id="ui"></main><section id="dance" hidden><header><b></b><strong></strong></header><div id="cue"><svg viewBox="0 0 24 24"><path/></svg><h2></h2><p></p></div><div id="grade"></div><footer></footer></section><div id="net" hidden></div>`;
  const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
  const ui = $("#ui"), dance = $("#dance");
  const own = query.get("pid") ?? query.get("partyPid") ?? store.get("zb-pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789");
  if (!query.has("pid") && !query.has("partyPid")) store.set("zb-pid", own);
  let name = (query.get("name") ?? store.get("zb-name") ?? "").trim().slice(0, 14), room = (query.get("room") ?? "").toUpperCase();
  let net: Net | null = null, st: State | null = null;

  const askVideo = videoDialog((m) => net?.send(m));

  // ---------- Eingang ohne Raum oder Namen ----------
  function door(): void {
    ui.innerHTML = `<form id="door"><h1>Zappelbude</h1><label>Dein Name<input name="n" maxlength="14" autocomplete="nickname" required value="${esc(name)}"></label>
      <label>Raumcode vom Bildschirm<input name="c" maxlength="4" pattern="[A-Za-z0-9]{4}" autocapitalize="characters" autocomplete="off" required value="${esc(room)}"></label>
      <button class="go">Mittanzen</button><a href="?watch=1">Dieses Gerät ist der Bildschirm</a></form>`;
    $<HTMLFormElement>("#door").onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(e.target as HTMLFormElement);
      name = String(f.get("n")).trim().slice(0, 14); room = String(f.get("c")).toUpperCase();
      store.set("zb-name", name); enter();
    };
  }

  // ---------- Bewegung ----------
  let sensor: "aus" | "fragt" | "an" | "port" | "geht nicht" = "aus", httpsUrl = "";
  const shake = new Shake(), swipe = new Swipe();
  function hit(x: Hit): void {
    if (st?.phase !== "play" || !net) return;
    net.send({ t: "g", k: x.k, p: Math.round(x.p * 100) / 100, at: net.server(x.t) });
    if (sensor !== "an") { buzz(12); $("#cue").animate([{ transform: x.k === "v" ? "translateY(-10px)" : "translateX(10px)" }, { transform: "none" }], 160); }
  }
  let felt = false;
  const onMotion = (e: DeviceMotionEvent) => {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x === null || a.y === null || a.z === null) return;
    felt = true;
    const x = shake.push(a.x, a.y, a.z, performance.now());
    if (x && sensor === "an") hit(x);
  };
  async function sensorOn(): Promise<void> {
    const D = (globalThis as { DeviceMotionEvent?: Permission }).DeviceMotionEvent;
    sensor = "fragt"; draw();
    let allowed = !!D;
    if (D?.requestPermission) {
      // iPhone und neuere Browser fragen nach, aber nur direkt nach einem Fingertipp
      const answer = await D.requestPermission().catch(() => "prompt");
      if (answer === "prompt" && isSecureContext) { sensor = "aus"; return draw(); }
      allowed = answer === "granted";
    }
    if (allowed) {
      felt = false;
      addEventListener("devicemotion", onMotion);
      await new Promise((r) => setTimeout(r, 700));
      if (felt) { sensor = "an"; net?.send({ t: "mode", v: "motion" }); return draw(); }
      removeEventListener("devicemotion", onMotion);
    }
    if (isSecureContext) { sensor = "geht nicht"; return draw(); }
    net?.send({ t: "https" });
  }
  function httpsReady(port: number | null): void {
    if (port === null) { sensor = "geht nicht"; return draw(); }
    const u = new URL(location.href);
    u.protocol = "https:"; u.port = String(port);
    u.searchParams.set("room", room); u.searchParams.set("name", name); u.searchParams.set("back", location.port || "80");
    if (!u.searchParams.has("partyPid")) u.searchParams.set("pid", own);
    httpsUrl = u.toString(); sensor = "port"; draw();
  }
  const motionBox = (): string => sensor === "an" ? `<div class="box ok"><b>Bewegung ist an</b><p>Halte das Handy fest in der rechten Hand. Es misst, wann und wohin du dich bewegst.</p></div>`
    : sensor === "port" ? `<div class="box"><b>Noch ein Schritt</b><p>Bewegung messen Handys nur auf verschlüsselten Seiten. Den Schlüssel hat euer Server gerade selbst gemacht, deshalb warnt der Browser gleich. Tippe dort auf „Erweitert“ und dann auf „Weiter“.</p><a class="go" href="${esc(httpsUrl)}">Verstanden, weiter</a><button data-do="touch">Lieber wischen</button></div>`
    : sensor === "geht nicht" ? `<div class="box"><b>Du tanzt mit dem Daumen</b><p>Dieses Handy gibt keine Bewegungsdaten frei. Wische im Takt in die angezeigte Richtung, das zählt genauso.</p></div>`
    : `<div class="box"><b>Mit dem ganzen Arm tanzen?</b><p>Sonst wischst du im Takt mit dem Daumen.</p><button data-do="motion" ${sensor === "fragt" ? "disabled" : ""}>${sensor === "fragt" ? "Moment …" : "Bewegung einschalten"}</button></div>`;

  // ---------- Bildschirme ----------
  function draw(): void {
    const s = st;
    if (!s) return;
    const me = s.players[s.you];
    document.body.style.setProperty("--me", me ? COLORS[me.color] : "#fff3dc");
    dance.hidden = s.phase !== "play" || !me; ui.hidden = !dance.hidden;
    if (!dance.hidden) { $("#dance header b").textContent = me.name; $("#dance header strong").textContent = String(me.points); $("#dance footer").textContent = s.run?.paused ? "Das Video macht Pause, gleich geht es weiter" : sensor === "an" ? "" : "Irgendwo im Takt wischen"; return; }
    if (!me) { ui.innerHTML = `<h1>Zappelbude</h1><p class="lead">Gerade tanzen schon acht. Sobald jemand geht, bist du dran.</p>`; return; }
    if (s.phase === "tap") {
      ui.innerHTML = s.boss ? `<h1>Musik an!</h1><p class="lead">${s.error ? esc(s.error) : s.song === "youtube" ? "Das Video läuft auf dem Bildschirm. Sobald die Musik spielt, tippe auf jeden Schlag, der erste Tipp auf die „Eins“." : "Starte die Musik in ihrer App. Tippe dann auf jeden Schlag, der erste Tipp auf die „Eins“."}</p><button id="tapper"><b>${s.taps || "Tipp"}</b><span>${s.taps ? `noch ${TAPS - s.taps}` : "auf jeden Schlag"}</span></button><button data-do="lobby">Abbrechen</button>`
        : `<h1>Gleich geht es los</h1><p class="lead">${esc(s.players.find((p) => p.on)?.name ?? "")} klopft gerade den Takt ein.</p>${motionBox()}`;
      return;
    }
    if (s.phase === "result") {
      const rank = s.players.filter((p) => p.points > me.points).length + 1;
      ui.innerHTML = `<h1>${rank === 1 && s.players.some((p) => p.points < me.points) ? "Gewonnen!" : `Platz ${rank}`}</h1>${starRow(stars(me.points))}<p class="points">${me.points.toLocaleString("de")}<small> Punkte</small></p>
        <dl>${[3, 2, 1, 0].map((i) => `<div><dt>${GRADES[i]}</dt><dd>${me.grades[i]}</dd></div>`).join("")}</dl>${s.boss ? `<button class="go" data-do="start">Noch einmal</button><button data-do="lobby">Anderes Lied</button>` : ""}`;
      return;
    }
    const warn = s.error || (s.song === "youtube" && s.yt ? s.yt.error || (s.stage === "bereit" && !s.yt.title ? "Das Video wird geladen …" : "") : "") || (s.song !== "extern" && s.stage === "keine" ? "Öffnet auf Fernseher, Laptop oder dem Server-Handy den Bildschirm dazu." : s.song !== "extern" && s.stage === "stumm" ? "Tippt einmal auf den Bildschirm, damit er Ton machen darf." : "");
    const songs = [...SONGS.map((x) => [x.id, x.title, x.style]), ...(s.file ? [["datei", s.file.name, "eure Datei"]] : []), ["youtube", s.yt?.title || "YouTube-Video", s.yt ? "tippen zum Wechseln" : "Link einfügen"], ["extern", "Musik von woanders", "Musik-App, Radio …"]];
    ui.innerHTML = `<h1>Hallo ${esc(me.name)}</h1>${motionBox()}${s.boss
      ? `<div class="songs">${songs.map(([id, t, d]) => `<button data-song="${id}" aria-pressed="${s.song === id}"><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join("")}</div>
        <div class="levels">${LEVELS.map((l, i) => `<button data-level="${i}" aria-pressed="${s.level === i}">${l}</button>`).join("")}</div>
        <div class="dancers">${dancerRow(s)}</div>
        <p class="warn">${esc(warn)}</p><button class="go" data-do="start" ${s.phase === "load" ? "disabled" : ""}>${s.phase === "load" ? "Musik wird geladen …" : "Tanzen"}</button>`
      : `<p class="lead">Als Nächstes: <b>${esc(songName(s))}</b>, ${LEVELS[s.level]}. ${esc(s.players.find((p) => p.on)?.name ?? "")} startet.</p><p class="warn">${esc(warn)}</p>`}`;
  }
  ui.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!b || !net) return;
    if (b.dataset.song === "youtube" && (!st?.yt || st.song === "youtube")) askVideo();
    else if (b.dataset.song) net.send({ t: "song", v: b.dataset.song });
    else if (b.dataset.level) net.send({ t: "level", v: Number(b.dataset.level) });
    else if (b.dataset.dancer) net.send({ t: "dancer", v: b.dataset.dancer });
    else if (b.dataset.do === "motion") void sensorOn();
    else if (b.dataset.do === "touch") { sensor = "geht nicht"; draw(); }
    else if (b.dataset.do) net.send({ t: b.dataset.do });
  });
  // Takt klopfen: beim Berühren zählen, nicht erst beim Loslassen
  ui.addEventListener("pointerdown", (e) => { if ((e.target as HTMLElement).closest("#tapper")) { e.preventDefault(); net?.send({ t: "tap", at: net.server() }); buzz(15); } });

  const feed = (x: Hit | null) => { if (x && sensor !== "an") hit(x); };
  dance.addEventListener("pointerdown", (e) => { dance.setPointerCapture(e.pointerId); swipe.down(e.clientX, e.clientY, performance.now()); });
  dance.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") feed(swipe.move(e.clientX, e.clientY, performance.now())); });

  let bar = -9, beatNo = -99;
  function loop(): void {
    requestAnimationFrame(loop);
    const run = st?.run;
    if (dance.hidden || !run || !net) return;
    const beat = beatAt(run, net.server()), i = Math.max(0, Math.min(run.bars.length - 1, Math.floor((beat + 0.6) / 4))), n = Math.floor(beat);
    if (i !== bar) {
      bar = i;
      const { m, gold } = run.bars[i], move = MOVE.get(m)!;
      $("#cue path").setAttribute("d", ARROW[move.axis]); $("#cue h2").textContent = i < INTRO ? "Gleich geht’s los" : move.name; $("#cue p").textContent = gold ? `${move.hint} · zählt doppelt` : move.hint;
      dance.classList.toggle("gold", gold); dance.classList.toggle("still", move.axis === "still");
    }
    if (n !== beatNo) {
      beatNo = n;
      const move = MOVE.get(run.bars[bar].m)!, on = move.hits.includes(((n % 4) + 4) % 4);
      if (beat >= 0) $("#cue svg").animate([{ transform: `scale(${on ? 1.35 : 1.06})` }, { transform: "scale(1)" }], { duration: 45_000 / run.bpm, easing: "ease-out" });
    }
  }

  function enter(): void {
    ui.innerHTML = `<p class="lead">Verbinde …</p>`;
    const u = new URL(location.href);
    u.searchParams.set("room", room); u.searchParams.set("name", name); history.replaceState(null, "", u);
    net = connect(room, own, name, {
      open: () => { $("#net").hidden = true; if (sensor === "an") net!.send({ t: "mode", v: "motion" }); },
      lost: (tries) => {
        $("#net").hidden = false;
        const back = query.get("back");
        // Manche Browser lassen über das eigene Zertifikat keine Verbindung zu: zurück zum Wischen
        if (tries > 2 && location.protocol === "https:" && back && /^\d+$/.test(back)) {
          const b = new URL(location.href); b.protocol = "http:"; b.port = back; b.searchParams.delete("back"); b.searchParams.set("wischen", "1");
          $("#net").innerHTML = `Die verschlüsselte Verbindung klappt nicht. <a href="${esc(b.toString())}">Ohne Bewegung weiter</a>`;
        } else $("#net").textContent = "Verbindung weg, ich versuche es weiter …";
      },
      state: (s) => { if (s.phase !== st?.phase) { bar = -9; $("#grade").textContent = ""; } st = s; draw(); },
      https: httpsReady,
      rate: (m) => {
        const r = st && m.r[st.you];
        if (!st || !r) return;
        const p = st.players[st.you]; p.points = r.points; p.last = r.last;
        $("#dance header strong").textContent = String(r.points);
        const box = $("#grade"); box.textContent = GRADES[r.last]; box.className = `g${r.last}`;
        box.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)", offset: 0.15 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 1200, fill: "forwards" });
        if (r.last === 3) buzz([30, 40, 60]); else if (r.last > 0) buzz(30);
      },
    });
    if (query.has("wischen")) sensor = "geht nicht";
    // Nach dem Umweg über HTTPS gleich einschalten; manche Browser wollen dafür noch einen Tipp
    else if (isSecureContext && matchMedia("(pointer: coarse)").matches) void sensorOn();
    loop();
  }
  if (/^[A-Z0-9]{4}$/.test(room) && name) enter(); else door();
  const awake = () => { void navigator.wakeLock?.request("screen").catch(() => {}); };
  addEventListener("pointerdown", awake); document.addEventListener("visibilitychange", () => { if (!document.hidden) awake(); });
}
