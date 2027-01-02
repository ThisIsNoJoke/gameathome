// client/play/more.ts — Geschichten für die Bilder aus benannten Teilen (more/): Der Name sagt, wie sich ein Teil bewegt, die Seite sagt, was mit dem Gegenstück geschieht
import * as sound from "../sound";
import { each } from "../more";
import { layers, type Page } from "../more/page";
import { bounds } from "./cut";
import { drive, GROUND, hang, Jobs, lap, lim, mix, Sky, sunny, sunPieces, toss, wheels, windUp, type Spot } from "./kit";
import type { Act, Piece, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, min, max, hypot, PI, random } = Math;
/** Was die Geschichte gerade verlangt. Fragt niemand mehr danach, geht es von selbst zurück auf null, auch wenn ein Tipp sie abbricht. */
type Mood = "nod" | "bite" | "cheer" | "raise" | "spout" | "lean";
const tall = (p: Page) => { const b = bounds(p.bits.flatMap((q) => q.areas)); return { left: p.at[0] - b.x, right: b.x + b.w - p.at[0], up: p.at[1] - b.y, down: b.y + b.h - p.at[1] }; };
const stands = (areas: string[]) => { const b = bounds(areas); return b.y + b.h > 850; };

function script(p: Page): Script {
  const l = layers(p), air = p.gait === "fly" || p.gait === "swim", pieces: Record<string, Piece> = {};
  if (p.sun) Object.assign(pieces, sunPieces(l.sky, [p.sun[0], p.sun[1]]));
  l.clouds.forEach((i, k) => { pieces[`wolke${k}`] = { areas: [i], pivot: [p.clouds![k][0], p.clouds![k][1]], kind: "sky", thick: 60 }; });
  l.far.forEach((areas, k) => { const { at, areas: d } = p.far![k], b = bounds(d); pieces[`fern${k}`] = { areas, pivot: stands(d) ? [at[0], b.y + b.h - 8] : at, kind: "sky", thick: 40 }; });
  pieces.figur = { pivot: p.at, kind: air ? "sky" : "walk" };
  // Was weiter vorn gemalt ist, ist auch dicker: So liegt es von beiden Seiten obenauf
  l.bits.forEach((b, i) => { pieces[b.bit.name] = { areas: b.areas, ink: b.ink, black: b.black, pivot: b.bit.at, on: b.bit.on ?? "figur", thick: 34 + i * 11 }; });
  if (l.thing) pieces.ding = { areas: l.thing.areas, ink: l.thing.ink, black: l.thing.black, pivot: l.thing.bit.at, thick: 60, kind: "loose" };
  return { scale: p.scale, land: { ridge: l.hill >= 0 ? l.hill : l.floor, floor: l.floor, band: [p.level, 1190] }, pieces, setup: (st) => stage(st, p, air) };
}

function stage(st: Theater, p: Page, air: boolean) {
  const S = p.scale, F = p.faces, size = tall(p), jobs = new Jobs(), fig = st.get("figur"), ding = p.thing ? st.get("ding") : null, ride = p.gait === "drive", sail = p.gait === "sail", toy = p.gait === "toy";
  const pick = (...names: string[]) => p.bits.filter((b) => names.some((n) => b.name.startsWith(n))).map((b) => st.get(b.name));
  const heads = pick("kopf", "turm", "antenne"), jaw = pick("kiefer"), legs = pick("bein"), tails = pick("schwanz"), ears = pick("ohr"), arms = pick("arm").filter(() => !ride), cranes = ride ? pick("arm") : [], forks = pick("gabel"), blades = pick("schild"), wings = pick("fluegel"), fins = pick("flosse"), threads = pick("tentakel"), rotors = pick("rotor"), reels = pick("haspel"), lights = pick("licht", "eis"), flags = pick("fahne"), eyes = pick("auge"), trunk = pick("ruessel"), water = pick("fontaene"), house = pick("haus"), parts = pick("teil"), spins = pick("rad").map((t) => wheels(fig, [t], bounds(p.bits.find((b) => b.name === t.name)!.areas).w / 2));
  for (const t of st.things) if (t !== fig && t !== ding) t.upright = false;

  // ---------- Himmel ----------
  const sky = new Sky(st), side = (x: number) => lim((x - 800) / 800, -0.92, 0.92) * 0.86, sun = p.sun ? sunny(st, jobs, side(p.sun[0]) * 0.8) : null;
  const shines = sun ? sun.home.x / st.half(-850) : 9;
  /** Neben der Sonne, nicht davor */
  const beside = (v: number) => abs(v - shines) > 0.45 ? v : lim(shines + (v >= shines ? 0.48 : -0.48), -0.9, 0.9);
  p.clouds?.forEach(([x, y], i) => { const t = st.get(`wolke${i}`); sky.add(t, hang(st, t, beside(side(x)), 0.72, 130 + y * 0.3, -420)); });
  p.far?.forEach(({ at: [x, y], areas }, i) => {
    const t = st.get(`fern${i}`);
    if (stands(areas)) Object.assign(t, { x: st.half(-560) * side(x), y: GROUND - 6, z: -560, s: 0.95 });
    else sky.add(t, hang(st, t, beside(side(x)), p.gait === "swim" ? 0.85 : 0.72, 150 + y * 0.45, -420));
  });

  // ---------- Figur ----------
  const reach = max(size.left, size.right), front = (F > 0 ? size.right : size.left) * S, tail = (F > 0 ? size.left : size.right) * S;
  const edge = () => max(30, st.half(0) - reach * S * 0.92), low = GROUND + size.down * S + 24, high = () => max(low + 60, min(GROUND + 430, st.ceiling(0) - size.up * S - 90));
  fig.grab = true; fig.faces = F; fig.reach = reach; fig.bounce = 0.15;
  const draught = sail ? 78 * S : 0, floor = GROUND - draught;
  fig.x = -F * edge(); fig.y = air ? high() : floor; fig.z = 0;
  if (toy) { fig.x = 0; fig.grab = false; }
  const mood: Record<Mood, number> = { nod: 0, bite: 0, cheer: 0, raise: 0, spout: 0, lean: 0 }, asked: Record<Mood, number> = { nod: -9, bite: -9, cheer: -9, raise: -9, spout: -9, lean: -9 };
  const set = (k: Mood, v: number) => { mood[k] = v; asked[k] = st.t; };
  /** Hin zu einem Wert und dort bleiben, solange gefragt wird */
  function* be(k: Mood, to: number, s = 0.3, stay = 0): Act { const a = mood[k]; yield* st.tween(s, (q) => set(k, mix(a, to, q))); for (let n = 0; n < stay; n += st.dt) { set(k, to); yield; } }
  function* nod(times = 2, far = 0.3): Act { for (let i = 0; i < times; i++) yield* st.tween(0.34, (_, a) => set("nod", sin(a * PI) * far)); }
  function* cheer(s = 0.9): Act { yield* st.tween(s, (_, a) => set("cheer", sin(a * PI))); }
  /** Platz am Körper auf der Bühne */
  const spot: [number, number] = p.spot ?? [p.at[0], p.at[1] - size.up + 30];
  const box = p.thing ? bounds(p.thing.areas) : { x: 0, y: 0, w: 0, h: 0 }, D = S * lim(250 / max(box.w, box.h), 1, 1.5);
  /** Hängt darunter statt obenauf zu sitzen */
  const below = air && spot[1] > p.at[1] + 60 && p.plot === "fetch", deep = (34 + p.bits.length * 11) / 2 + 22;
  const there = (): Spot => { const q = st.point(fig, spot); return { x: q.x, y: q.y - (below ? box.h * D : 0), z: q.z + deep * S, s: D }; };

  // ---------- Gegenstück ----------
  const flyer = p.plot === "sneeze" || (air && p.plot === "friend"), wet = p.gait === "swim" && p.plot === "chase", round = p.plot === "ball";
  const wide = box.w / 2 * D, rest = p.thing ? box.y + box.h - p.thing.at[1] - 4 : 0, limit = () => max(60, st.half(70) - wide - 30);
  /** eaten: gerade im Mund. tame: folgt von selbst seinem Platz. */
  let eaten = false, gone = 0, free = 0, step = 0, went = fig.x, going = 0, homeX = F * limit() * 0.86;
  const float = () => wet ? GROUND + 190 : GROUND + 430;
  if (ding) {
    ding.grab = ding.peel = true; ding.s = D; ding.rest = rest; ding.bounce = 0.35; ding.x = homeX; ding.z = 70; ding.reach = box.w / 2;
    ding.y = flyer || wet ? float() : GROUND + rest * D;
    if (round) { ding.round = box.w / 2; ding.bounce = 0.55; }
    if (ride && p.plot === "lift") { ding.x = F * (p.spot![0] - p.at[0]) > 0 ? homeX : -homeX; homeX = ding.x; }
  }
  const held = () => Boolean(ding?.parent), loose = () => ding && !ding.grip && !ding.parent && !eaten, home = () => lim(homeX, -limit(), limit());
  const ground = () => flyer || wet ? float() : GROUND + rest * D;
  const wear = () => { const t = ding!; if (t.grip || t.parent) return; st.stick(t, fig); Object.assign(t, { x: spot[0] - p.at[0], y: p.at[1] - spot[1] - (below ? box.h * D / S : 0), z: deep, s: D / S, r: 0, upright: false }); t.plop(4); fig.plop(1.5); sound.blip("plop", 3); };
  const unwear = () => { const t = ding!; if (!t.parent) return; st.loosen(t); t.s = D; t.upright = true; };
  function* put(x: number, h = 190, s = 0.6, turn = 0): Act { const t = ding!; unwear(); const goal = lim(x, -limit(), limit()); yield* toss(st, t, () => ({ x: goal, y: ground(), z: 70, s: D }), s, h, turn); if (!t.grip) { homeX = goal; t.r = 0; t.plop(3); sound.blip("plop"); } }
  /** Hüpft auf der Stelle, ohne die Geschichte anzuhalten */
  function* skip(t: Thing, h = 70, n = 1): Act { for (let i = 0; i < n && !t.grip && !t.parent; i++) { yield* st.tween(0.36, (_, a) => { if (!t.grip) t.lift = sin(a * PI) * h; }); t.lift = 0; t.plop(3); sound.blip("plop", 2 + i); } t.lift = 0; }
  const bounce = (h = 70, n = 1) => { if (ding && loose()) jobs.add(skip(ding, h, n)); };
  /** Mit drei Bissen weg, dann wächst es woanders nach. Läuft zu Ende, auch wenn jemand dazwischentippt. */
  function* munch(): Act {
    const t = ding!;
    if (eaten) return;
    eaten = true; unwear(); t.grab = false; t.mode = "rest"; t.vx = t.vy = 0;
    const a = { x: t.x, y: t.y + t.lift, z: t.z }; t.lift = 0;
    yield* st.tween(0.45, (k, q) => { const o = there(); t.x = mix(a.x, o.x, k); t.y = mix(a.y, o.y - box.h * D * 0.3, k) + sin(q * PI) * 60; t.z = mix(a.z, o.z + 30, k); });
    for (let i = 1; i <= 3; i++) { yield* st.tween(0.3, (_, q) => { set("bite", sin(q * PI)); set("nod", sin(q * PI) * 0.12); const o = there(); t.x = o.x; t.y = o.y - box.h * t.s * 0.3; }); t.s = D * (1 - i * 0.3); sound.blip("plop", 4 - i); fig.plop(0.8); }
    t.hidden = true;
    yield* st.tween(0.8, (_, q) => { set("bite", abs(sin(q * PI * 3)) * 0.6); });
    sound.blip("chime", 2);
    yield* st.wait(0.9);
    homeX = lim(-homeX * (0.75 + random() * 0.25), -limit(), limit());
    Object.assign(t, { hidden: false, x: homeX, y: GROUND + rest * D, z: 70, r: 0, rv: 0, s: 0.03 }); sound.blip("plop", 5);
    yield* st.tween(0.5, (k) => { t.s = max(0.03, D * k); });
    t.s = D; t.plop(-4); t.grab = true; eaten = false; gone = 0;
  }
  function kick(v: number, up = 260): void { const t = ding!; unwear(); t.mode = "fall"; t.vx = v; t.vy = up; sound.blip("boing"); }

  // ---------- Gehen, fahren, schweben ----------
  /** In die Nähe einer Stelle; das Ziel steht beim Losgehen fest */
  function* to(x: number, speed = p.step === "slow" ? 230 : 330, y?: number): Act {
    const goal = lim(x, -edge(), edge());
    if (ride || sail) { yield* drive(st, fig, () => goal, speed * 1.5); return; }
    const way = goal - fig.x;
    if (air) {
      const a = { x: fig.x, y: fig.y }, b = y ?? high(), s = max(0.7, hypot(way, b - a.y) / speed);
      yield* st.tween(s, (k, q) => { if (abs(way) > 30) st.look(fig, way); fig.x = mix(a.x, goal, k); fig.y = mix(a.y, b, k); set("lean", sin(q * PI) * min(0.16, abs(way) / 2500)); });
      return;
    }
    if (p.step === "hop") {
      const n = max(1, Math.round(abs(way) / 150)), x0 = fig.x;
      if (abs(way) < 12) return;
      for (let i = 0; i < n; i++) { const a = x0 + way * i / n, b = x0 + way * (i + 1) / n; yield* st.tween(0.4, (k, q) => { st.look(fig, way); fig.x = mix(a, b, k); fig.lift = sin(q * PI) * 95; fig.stretch = -0.07 * sin(q * PI); }); fig.lift = fig.stretch = 0; fig.plop(2.4); if (i % 2 === 0) sound.blip("plop", i % 3); yield* st.wait(0.06); }
      return;
    }
    let v = 0;
    for (let n = 0; n < 9; n += st.dt) { const d = goal - fig.x; if (abs(d) < 5) break; v = min(speed * lim(abs(d) / 90, 0.25, 1), v + speed * 4 * st.dt); st.look(fig, d); fig.x += Math.sign(d) * min(abs(d), v * st.dt); yield; }
    fig.plop(1);
  }
  /** Wohin die Figur gerade schaut */
  const looks = () => fig.dir;
  function* turn(x: number): Act { if (!ride && !sail) yield* st.face(fig, () => x - fig.x); }
  /** Bis dicht vor das Gegenstück, so herum, wie die Figur ohnehin kommt */
  function* near(gap = 0, speed?: number): Act {
    const t = ding!, d = ride || sail ? F : t.x >= fig.x ? 1 : -1;
    yield* to(t.x - d * (front + wide + gap), speed);
    yield* turn(t.x);
  }
  function* leap(x: number, h: number, s = 0.8): Act {
    const a = fig.x, b = lim(x, -edge(), edge());
    yield* st.tween(0.22, (k) => { fig.stretch = 0.14 * k; });
    sound.blip("boing");
    yield* st.tween(s, (_, q) => { fig.x = mix(a, b, q); fig.lift = sin(q * PI) * h; fig.stretch = -0.06 * sin(q * PI); if (ride) set("lean", -cos(q * PI) * 0.2 * min(1, sin(q * PI) * 2)); });
    fig.lift = fig.stretch = 0; fig.plop(3.5); sound.blip("thud");
  }
  /** Kunststück am eigenen Platz */
  function* trick(): Act {
    if (p.gait === "fly") { const x = fig.x, y = fig.y, r = min(110, (st.ceiling(0) - fig.y) * 0.4); sound.blip("whoosh"); yield* st.tween(1.3, (k) => { fig.x = x + sin(k * 2 * PI) * r * 1.4 * looks(); fig.y = y + (1 - cos(k * 2 * PI)) * r * 0.5; set("lean", -sin(k * 2 * PI) * 0.3); }); fig.x = x; fig.y = y; return; }
    if (p.gait === "swim") { sound.blip("whoosh"); if (water.length) yield* spout(); else { const a = fig.y; yield* st.tween(1, (_, q) => { fig.y = a + sin(q * 2 * PI) * 60; set("lean", -cos(q * 2 * PI) * 0.22 * sin(q * PI)); }); fig.y = a; } return; }
    if (ride || sail) { sound.blip("horn"); yield* st.hop(fig, sail ? 18 : 55, 0.4); return; }
    yield* st.all(st.hop(fig, 75, 0.45), cheer(0.7));
  }
  function* spout(): Act { sound.blip("whoosh"); yield* st.tween(1.5, (_, q) => set("spout", min(1, q * 5, (1 - q) * 3))); }
  function* round1(): Act { yield* lap(st, fig, 1150); yield* drive(st, fig, () => -F * edge() * 0.3, 620); }
  /** Auf dem Rücken, dem Dach, dem Kopf oder am Haken */
  function* aboard(s = 0.6, h = 180): Act { const t = ding!; if (!loose()) return; yield* toss(st, t, there, s, h, 0); wear(); }

  // ---------- Was mit dem Gegenstück geschieht ----------
  function* play1(): Act {
    const t = ding;
    if (!t) { yield* pieces1(); return; }
    if (t.grip || eaten) { yield* trick(); return; }
    if (held() && p.plot !== "load" && p.plot !== "lift") { yield* put(-looks() * limit() * 0.8); yield* st.wait(0.3); }
    switch (p.plot) {
      case "ball": {
        if (air) {
          // Auf der Nase balancieren und hoch damit
          yield* to(t.x - F * front * 0.4, 420, low + 130); yield* aboard(0.4, 60);
          for (let i = 0; i < 3 && held(); i++) { yield* st.tween(0.25, (k) => set("lean", 0.1 * k)); unwear(); sound.blip("boing"); set("lean", -0.16); yield* toss(st, t, there, 0.85, 190 + i * 40, 0); wear(); }
          yield* to(-fig.x * 0.4, 380); yield* st.wait(0.3); if (held()) { unwear(); kick(looks() * 420, 500); }
          yield* trick(); return;
        }
        yield* near(10); yield* nod(1, 0.35);
        if (!loose()) return;
        let d = looks(); kick(d * 620, 420); fig.plop(1.5);
        yield* st.wait(0.9); yield* turn(t.x); yield* near(20, 430);
        if (!loose()) return;
        // Und jetzt mit dem Kopf: zweimal hoch, dann weit weg
        for (let i = 0; i < 2 && loose(); i++) { const c = there(), high = { x: c.x, y: c.y + 10, z: 70, s: D }; yield* toss(st, t, () => high, i ? 0.7 : 0.45, i ? 170 : 90, 0); if (!loose()) return; sound.blip("boing"); fig.plop(2.5); set("nod", -0.3); }
        d = looks(); if (abs(fig.x) > 60) d = fig.x > 0 ? -1 : 1;
        kick(d * 650, 500); yield* st.wait(0.35); yield* turn(t.x); yield* st.hop(fig, 60, 0.4); yield* cheer(); return;
      }
      case "snack": {
        if (air) yield* to(t.x - (t.x >= fig.x ? 1 : -1) * front * 0.5, 380, max(low, GROUND + 250)); else yield* near(-10);
        sound.blip("sniff"); yield* nod(2, 0.22);
        if (!loose()) return;
        yield* jobs.wait(munch()); yield* trick(); return;
      }
      case "friend": {
        bounce(60, 2); yield* (air ? to(t.x - (t.x > fig.x ? 1 : -1) * front * 0.9, 300) : near(40)); yield* nod(1); bounce(80, 2); yield* st.wait(0.7); yield* trick(); yield* st.wait(0.2);
        yield* aboard(0.7, 220);
        if (!held()) return;
        yield* st.wait(0.3);
        if (ride) yield* round1(); else { yield* to(-Math.sign(t.x || 1) * edge() * 0.7); yield* to(edge() * 0.3 * looks() * -1); }
        yield* st.wait(0.4); if (held()) yield* put(fig.x + looks() * (front + wide + 60), 200); bounce(60, 1); yield* trick(); return;
      }
      case "hat": {
        if (air) yield* to(t.x - looks() * front * 0.3, 330); else yield* near(20);
        yield* nod(1); yield* aboard(0.7, 240);
        if (!held()) return;
        yield* st.wait(0.35); yield* cheer(0.7); yield* to(-Math.sign(fig.x || 1) * edge() * 0.75, p.step ? undefined : 240);
        // Es rutscht! Oh, doch nicht.
        yield* st.tween(0.9, (_, q) => { if (held()) t.r = sin(q * PI * 3) * 0.28; }); if (held()) t.r = 0;
        yield* st.wait(0.3);
        if (held()) { unwear(); sound.blip("boing"); yield* toss(st, t, there, 0.9, 260, PI * 2); wear(); }
        yield* trick(); return;
      }
      case "sneeze": {
        yield* to(t.x - F * front * 1.3); yield* st.wait(0.2);
        yield* toss(st, t, there, 1.3, 90, 0);
        if (!loose()) return;
        // Kitzelt auf der Nase …
        wear(); sound.blip("sniff"); yield* st.wait(0.5); sound.blip("sniff"); yield* nod(2, -0.14);
        sound.blip("inhale"); yield* st.tween(0.9, (k) => { set("nod", -0.42 * k); fig.stretch = -0.09 * k; });
        sound.blip("sneeze"); fig.stretch = 0; fig.plop(5); st.shake(0.5);
        const x = fig.x, d = looks();
        if (held()) { unwear(); jobs.add(put(x + d * 900, 260, 1.1, PI * 6)); }
        yield* st.tween(0.4, (k, q) => { set("nod", 0.5 * (1 - q)); fig.x = lim(x - d * 110 * k, -edge(), edge()); });
        yield* st.wait(0.9); yield* st.hop(fig, 40, 0.35);
        // Nicht schlimm: Es kommt zurück und dreht eine Runde um den Kopf
        if (loose()) { const c = there(); yield* st.tween(2.2, (k) => { if (!loose()) return; const a = k * 4 * PI; t.x = mix(homeX, c.x + cos(a) * 190, min(1, k * 4)); t.y = mix(ground(), c.y + 130 + sin(a * 2) * 40, min(1, k * 4)); t.z = 70 + sin(a) * 120; }); if (loose()) yield* put(x + d * 420, 60, 0.9); }
        return;
      }
      case "over": {
        const d = ride ? F : t.x >= fig.x ? 1 : -1, far = front + wide + 30, room = () => t.x + d * (tail + wide + 30);
        // Genug Platz dahinter?
        if (room() * d > edge()) { yield* put(t.x - d * (room() * d - edge()), 120, 0.5); }
        yield* to(t.x - d * (far + 40)); yield* turn(t.x); yield* (ride ? st.wait(0.3) : nod(1));
        yield* to(t.x - d * (far + 190), 260); yield* turn(t.x); yield* st.wait(0.2);
        if (!loose()) return;
        jobs.add((function* (): Act { yield* st.wait(0.55); bounce(26); })());
        yield* leap(t.x + d * (tail + wide + 40), ride ? 210 : 230, 0.95); yield* st.wait(0.35);
        if (ride) { yield* round1(); yield* leap(fig.x + F * 60, 60, 0.4); } else { yield* turn(t.x); yield* trick(); if (loose()) yield* leap(t.x - d * (front + wide + 60), 230, 0.95); yield* cheer(); }
        return;
      }
      case "honk": {
        yield* near(70, 380); yield* st.tween(0.25, (_, q) => set("lean", sin(q * PI) * 0.05));
        yield* st.wait(0.3); sound.blip("horn"); fig.plop(2); yield* st.wait(0.5);
        // Die Ente hat es nicht eilig
        bounce(24, 1); yield* st.wait(0.6); sound.blip("horn"); yield* st.hop(fig, sail ? 14 : 34, 0.3); yield* st.wait(0.25);
        for (let i = 0; i < 3 && loose(); i++) { const a = t.x, z = t.z; yield* st.tween(0.38, (k, q) => { if (!loose()) return; t.x = mix(a, a + F * 26, k); t.z = mix(z, z - 130, k); t.lift = sin(q * PI) * 46; }); t.lift = 0; t.plop(2); sound.blip("plop", i); }
        yield* st.wait(0.2); sound.blip("horn");
        if (sail) { yield* lap(st, fig, 620); yield* drive(st, fig, () => 0, 420); } else yield* round1();
        if (loose()) { homeX = t.x; const z = t.z; jobs.add(st.tween(0.6, (k) => { if (loose()) t.z = mix(z, 70, k); })); bounce(70, 2); }
        yield* st.wait(0.4); yield* trick(); return;
      }
      case "load": {
        if (!held()) { yield* near(30); yield* st.wait(0.2); bounce(30); yield* st.wait(0.5); yield* aboard(0.7, 220); yield* st.wait(0.3); }
        yield* round1();
        // Zu scharf gebremst
        if (held()) { const x = fig.x; yield* st.tween(0.25, (_, q) => set("lean", sin(q * PI) * 0.09)); yield* put(x + F * (front + wide + 90), 170, 0.6, -PI * 2); }
        yield* st.wait(0.4); sound.blip("horn"); bounce(40); yield* st.wait(0.6);
        yield* aboard(0.7, 260); yield* trick(); return;
      }
      case "lift": {
        const gap = (p.spot![0] - p.at[0]) * S;
        if (!held()) { yield* to(t.x - gap, 300); yield* st.wait(0.3); yield* aboard(0.35, 20); yield* st.wait(0.25); }
        if (!held()) return;
        yield* be("raise", 1, 1, 0.3); sound.blip("chime", 2);
        const keep = function* (a: Act): Act { while (!a.next().done) { set("raise", 1); yield; } };
        yield* keep(round1()); yield* be("raise", 0, 0.9); yield* st.wait(0.2);
        if (held()) yield* put(fig.x + gap + (gap > 0 ? 40 : -40), 30, 0.35);
        yield* trick(); return;
      }
      case "push": {
        yield* near(-8, 260); yield* be("raise", 0.4, 0.3);
        if (!loose()) return;
        const d = ride ? F : looks(), x0 = fig.x, x1 = lim(fig.x + d * 330, -edge(), edge()), g = t.x - fig.x, room = limit() - abs(x1 + g);
        for (let i = 0; i < 2 && loose(); i++) { const a = fig.x, b = mix(x0, x1 + (room < 0 ? d * room : 0), (i + 1) / 2); sound.blip("thud"); yield* st.tween(0.9, (k) => { fig.x = mix(a, b, k); set("nod", 0.16); if (loose()) { t.x = lim(fig.x + g, -limit(), limit()); t.r = -(t.x - x0 - g) * 0.004; } }); fig.plop(1.5); yield* st.wait(0.25); }
        // Da rollt es zurück und stupst
        if (loose()) { const a = t.x, r = t.r; homeX = a; yield* st.wait(0.3); fig.plop(1); t.r = r * 0.4; bounce(60); }
        yield* st.wait(0.3); if (ride) yield* round1(); yield* trick(); return;
      }
      case "fetch": case "visit": {
        yield* trick();
        const down = () => p.plot === "visit" ? GROUND + box.h * D + size.down * S * 0.7 : max(low, ground() + (below ? (spot[1] - p.at[1]) * S + box.h * D : 30));
        yield* to(t.x - (spot[0] - p.at[0]) * S * looks() * F, 340, down());
        if (!loose()) return;
        if (p.plot === "visit") { for (let i = 0; i < 3; i++) { sound.blip("sniff"); yield* nod(1, 0.3); t.plop(2.5); } sound.blip("chime", 3); t.sway(2); yield* to(-fig.x * 0.6, 420); yield* trick(); return; }
        yield* st.wait(0.2); yield* hook(0.5);
        if (!held()) return;
        yield* st.wait(0.2); sound.blip("chime", 2); yield* to(-Math.sign(fig.x || 1) * edge() * 0.8, 330); yield* trick();
        if (below) { yield* to(fig.x, 300, down()); if (held()) yield* put(there().x, 10, 0.3); bounce(50, 2); yield* to(fig.x * 0.4, 300); } return;
      }
      case "chase": {
        // Fangen: erst der Große den Kleinen, dann andersherum
        const swim = function* (x: number, s: number): Act { const a = t.x, b = lim(x, -limit(), limit()), y = t.y; yield* st.tween(s, (k, q) => { if (!loose()) return; st.look(t, b - a); t.x = mix(a, b, k); t.y = mix(y, float() + sin(q * 2 * PI) * 50, k); t.z = 90; }); homeX = b; };
        yield* to(t.x - (t.x > fig.x ? 1 : -1) * (front + 40), 330, max(low, float() + 110)); yield* nod(1, 0.15); sound.blip("plop", 4);
        const d = t.x > 0 ? -1 : 1;
        if (loose()) jobs.add(swim(d * limit(), 1.3)); yield* st.wait(0.35); yield* to(d * edge() * 0.8, 420, max(low, float() + 120)); yield* st.wait(0.3);
        if (loose()) jobs.add(swim(-d * limit() * 0.7, 1.7)); yield* st.wait(0.15); yield* to(-d * edge() * 0.5, 430); yield* st.wait(0.3);
        yield* trick(); bounce(40, 2); return;
      }
    }
  }
  /** Am Haken, unter dem Bauch oder auf dem Kopf */
  function* hook(s: number): Act { yield* aboard(s, below ? 10 : 200); }

  // ---------- Spielzeug: Die Teile springen herunter, tanzen und kommen zurück ----------
  const away = () => parts.filter((t) => !t.parent && !t.grip);
  for (const t of parts) { t.grab = t.peel = true; t.rest = bounds(p.bits.find((b) => b.name === t.name)!.areas).y + bounds(p.bits.find((b) => b.name === t.name)!.areas).h - t.home[1]; t.bounce = 0.35; }
  const seat = (t: Thing): Spot => { const q = st.point(fig, t.home); return { x: q.x, y: q.y, z: q.z + 20, s: S }; };
  const snap = (t: Thing) => { t.join(fig); t.upright = false; t.plop(4); fig.plop(1); sound.blip("plop", parts.indexOf(t) % 6); };
  function* back(t: Thing, h = 180): Act { yield* toss(st, t, () => seat(t), 0.55, h, 0); if (!t.grip && !t.parent) snap(t); }
  function* pieces1(): Act {
    const list = [...parts].reverse().filter((t) => t.parent && !t.grip), n = parts.length, row = (i: number) => mix(-1, 1, n > 1 ? i / (n - 1) : 0.5) * (st.half(120) - 90);
    fig.plop(2); yield* st.wait(0.3);
    for (const [i, t] of list.entries()) { if (!t.parent || t.grip) continue; st.loosen(t); t.upright = true; sound.blip("plop", i); jobs.add(toss(st, t, () => ({ x: row(parts.indexOf(t)), y: GROUND + t.rest * t.s, z: 130, s: S }), 0.75, 210, 0)); yield* st.wait(0.32); }
    yield* st.wait(0.8);
    for (let i = 0; i < 2; i++) { for (const t of parts) { if (!t.parent && !t.grip) jobs.add(skip(t, 75)); yield* st.wait(0.11); } yield* st.wait(0.45); }
    yield* st.tween(0.9, (_, q) => { for (const [i, t] of parts.entries()) if (!t.parent && !t.grip) t.r = sin(q * PI * 4 + i * PI) * 0.16 * sin(q * PI); });
    for (const t of parts) if (!t.parent && !t.grip) { yield* back(t, 220); yield* st.wait(0.06); }
    yield* st.tween(0.35, (_, q) => { fig.lift = sin(q * PI) * 30; }); fig.lift = 0; fig.plop(3.5); sound.blip("chime", 4);
  }

  // ---------- In jedem Bild ----------
  const sign = (t: Thing) => t.home[0] < p.at[0] ? -1 : 1;
  function update(dt: number): void {
    jobs.run(); sky.update(dt); sun?.update(dt);
    for (const k of Object.keys(mood) as Mood[]) if (st.t - asked[k] > 0.1) mood[k] += (0 - mood[k]) * min(1, dt * 7);
    const dx = fig.x - went, busy = !fig.grip && abs(dx) < 300; went = fig.x;
    going += ((fig.grip ? 1 : busy ? min(1, abs(dx) / max(0.001, dt) / 240) : 0) - going) * min(1, dt * 10);
    step += fig.grip ? dt * 12 : busy ? abs(dx) * 0.035 : 0;
    const t = st.t, low2 = fig.mode !== "rest" || Boolean(fig.grip), flying = p.gait === "fly" || fig.lift > 20 || low2;
    // Haltung: nickt, lehnt sich in die Bewegung, watschelt auf zwei Beinen
    fig.upright = low2;
    if (!low2 && !(ride || sail)) { const waddle = legs.length === 2 && !air ? sin(step) * 0.07 * going : 0, drift = air ? sin(t * 1.5) * 0.03 : 0; fig.r += (waddle + drift - mood.lean * F - fig.r) * min(1, dt * 12); }
    else if (!low2) { if (sail) fig.r += (sin(t * 1.4) * 0.022 - fig.r) * min(1, dt * 5); else if (mood.lean) fig.r = -mood.lean * F; else fig.r *= 1 - min(1, dt * 8); }
    if (air && !low2 && (!st.open || going < 0.1)) fig.y += cos(t * 1.9) * 9 * dt * 1.9;
    heads.forEach((h, i) => { h.r = -F * (mood.nod + sin(t * 1.4 + i) * 0.025 + sin(step) * 0.03 * going); });
    jaw.forEach((j) => { j.r = -F * max(0, mood.bite * 0.3 + sin(t * 0.9) * 0.02); });
    legs.forEach((q, i) => { const a = step + (i % 2 ? PI : 0) + (i > 1 ? PI : 0); q.r = sin(a) * 0.34 * going * (legs.length > 2 ? 1 : 0.5); q.lift = max(0, cos(a)) * 26 * going; });
    tails.forEach((q) => { q.r = sin(t * (p.gait === "swim" ? 4 + going * 6 : 3.4)) * (0.07 + going * 0.1 + mood.cheer * 0.14); if (p.gait === "swim") q.wx = 0.9 + sin(t * 5) * 0.1; });
    ears.forEach((q, i) => { q.r = sign(q) * (sin(t * 1.7 + i * 2) * 0.03 + min(0.5, abs(fig.lift) * 0.003)) + sin(step * 1.3 + i) * 0.07 * going; });
    arms.forEach((q) => { const s = sign(q); q.r = s * (sin(t * 1.6 + s) * 0.05 + mood.cheer * (0.75 + sin(t * 15) * 0.2) + (low2 ? 0.5 + sin(t * 16) * 0.2 : 0)) + sin(step + s) * 0.16 * going; });
    const reachUp = mood.raise + (ding?.grip && !held() && ride && p.plot === "lift" ? 0.25 : 0);
    cranes.forEach((q) => { q.r = -F * reachUp * 0.3 + sin(t * 2) * 0.006; }); pick2.forEach((q) => { q.r = F * reachUp * 0.3 + sin(t * 2.4) * 0.05 * (0.4 + going); });
    forks.forEach((q) => { q.lift = reachUp * 330; }); blades.forEach((q) => { q.r = -F * (reachUp - 0.25 * going) * 0.14; });
    // Umgedreht bleibt es trotzdem vorn
    if (held() && ding) ding.z = cos(fig.ry) < 0 ? -deep : deep;
    if (held() && ding && p.plot === "lift") { if (forks.length) ding.lift = reachUp * 330; else { const q = st.point(pick2[0], [375, 690]), o = fig.g.worldToLocal(q); ding.x = o.x; ding.y = o.y - box.h * D / S * 0.96; ding.r = sin(t * 2.4) * 0.06 * (1 + going); } } else if (held() && ding) { ding.lift = 0; if (p.plot !== "hat") ding.r = sin(t * 3) * 0.04 + sin(step) * 0.08 * going; }
    wings.forEach((q, i) => { const quick = size.up + size.down < 620 ? 24 : 9, s = F * (i % 2 ? 0.8 : 1); q.r = flying ? s * sin(t * (p.gait === "fly" ? quick : 20)) * 0.3 : s * sin(t * 1.3) * 0.02; });
    fins.forEach((q, i) => { q.r = sin(t * 3.2 + i * 1.7) * (0.12 + going * 0.14); });
    threads.forEach((q, i) => { q.r = sin(t * 2.1 + i * 0.9) * 0.13 - fig.r * 0.8; q.wy = 1 + sin(t * 2.6 + i) * 0.07; });
    rotors.forEach((q) => { q.wy = cos(t * (10 + going * 14)); });
    reels.forEach((q) => { q.r -= F * dt * (0.8 + going * 5); });
    lights.forEach((q) => { q.wy = q.wx = 1 + max(0, sin(t * 5)) * 0.05 * (0.3 + going); });
    flags.forEach((q) => { q.r = sin(t * 2.6) * 0.05; q.wx = 0.95 + sin(t * 4) * 0.05; });
    eyes.forEach((q, i) => { q.r = sin(t * 1.5 + i * 1.3) * 0.08; q.wy = 1 - max(0, sin(t * 0.8 + 1) - 0.97) * 12; });
    trunk.forEach((q) => { q.r = -F * (sin(t * 1.5) * 0.09 - mood.cheer * 0.9 - mood.nod * 0.8); });
    water.forEach((q) => { q.wy = max(0.05, mood.spout * (1 + sin(t * 22) * 0.06)); q.wx = 0.4 + q.wy * 0.6; });
    house.forEach((q) => { q.r = sin(step * 0.6) * 0.04 * going; });
    if (p.step === "slow" && !low2) fig.stretch = sin(step * 0.9) * 0.05 * going;
    if (fig.grip || fig.mode !== "rest") for (const q of st.things) { if (q.parent === fig && q.name.startsWith("rad")) q.r -= F * dt * 3; } else for (const q of spins) q(dt);

    if (!ding) { if (away().length) free += dt; else free = 0; return; }
    // Das Gegenstück lebt auch für sich
    if (flyer || wet) {
      if (p.plot === "sneeze") ding.wx = ding.parent ? 0.8 + sin(t * 4) * 0.2 : 0.62 + abs(sin(t * 11)) * 0.38; else if (wet) ding.wx = 0.94 + sin(t * 9) * 0.06;
      if (loose() && !jobs.busy && ding.mode === "rest") { if (abs(ding.y - ground()) > 200) ding.y += (ground() - ding.y) * min(1, dt * 1.5); ding.y += cos(t * 2.1) * 20 * dt; }
    }
    if (ding.grip) homeX = ding.x; else if (loose() && !jobs.busy && ding.mode === "rest") homeX = ding.x;
    gone = loose() && abs(ding.x) > st.half(ding.z) ? gone + dt : 0;
  }
  const pick2 = pick("haken");

  /** Hier wurde der Wagen angefasst */
  let start = false, pulled = 0;
  return {
    lead: fig,
    *film(): Act {
      if (toy) { yield* st.wait(0.4); yield* pieces1(); return; }
      if (ride || sail) { yield* drive(st, fig, () => -F * edge() * 0.45, 420); yield* st.wait(0.35); }
      else { yield* to(-F * edge() * 0.5); yield* turn(F * 9999); yield* st.wait(0.25); yield* trick(); yield* st.wait(0.35); }
      yield* play1();
    },
    update(dt: number) { if (fig.grip && !start) { start = true; pulled = fig.x; } if (!fig.grip) start = false; update(dt); },
    watch(): Act | null {
      // Wer außer Sicht gerät, kommt zurück
      if (ding && gone > 1) { gone = 0; return put(0, 200); }
      if (toy && free > 7) { free = 0; return (function* (): Act { for (const t of away()) yield* back(t); })(); }
      return null;
    },
    *idle(): Act {
      if (toy) { yield* pieces1(); return; }
      if (random() < 0.6) yield* play1(); else { yield* to((fig.x > 0 ? -0.6 : 0.6) * edge()); yield* trick(); }
    },
    taken(t: Thing) { if (t === ding) { t.upright = true; t.s = D; t.lift = 0; } if (parts.includes(t)) { t.upright = true; free = 0; } },
    floor: (t: Thing) => t === fig && !air ? floor : undefined,
    drop(t: Thing): boolean {
      if (sky.has(t) || t === sun?.sun) return true;
      if (parts.includes(t)) { const q = seat(t); if (hypot(t.x - q.x, t.y - q.y) < 130) { snap(t); return true; } return false; }
      if (t === ding) {
        const o = there(), d = hypot(t.x - o.x, t.y + box.h * D * 0.3 - o.y), close = d < 210 || (abs(t.x - fig.x) < reach * S * 0.8 && t.y > fig.y - size.down * S && t.y < fig.y + size.up * S + 60);
        if (close && !eaten) {
          if (p.plot === "snack") { st.begin((function* (): Act { yield* jobs.wait(munch()); yield* trick(); })()); return true; }
          if (p.plot === "ball" && !air) { set("nod", -0.3); fig.plop(2); kick((t.x >= fig.x ? 1 : -1) * 620, 560); return true; }
          if (["friend", "hat", "load", "lift", "fetch", "ball"].includes(p.plot)) { wear(); if (!ride) st.begin(trick()); return true; }
          if (p.plot === "sneeze") { st.begin(play1()); return true; }
        }
        if (wet || flyer) { t.mode = "rest"; t.vx = t.vy = 0; return true; }
        return false;
      }
      if (t === fig && ride && fig.y < GROUND + 70) {
        // Wie ein Spielzeugauto zurückgezogen
        const pull = (pulled - fig.x) * F;
        fig.y = GROUND; fig.r = 0; fig.mode = "rest";
        if (pull > 70) st.begin(windUp(st, fig, pull, lim(pulled, -edge() * 0.5, edge() * 0.5)));
        return true;
      }
      if (t === fig && air) { st.begin(to(fig.x, 300)); return true; }
      return false;
    },
    landed(t: Thing) { sound.blip(t === fig ? "thud" : "plop"); if (t === ding) homeX = t.x; },
    tap(t: Thing): Act | void {
      if (t === fig) return toy ? pieces1() : trick();
      if (t === ding) { if (round && !t.parent) { t.mode = "fall"; t.vy = 750; t.vx = (t.x > 0 ? -1 : 1) * 260; sound.blip("boing"); return; } if (wet || flyer) t.mode = "rest"; sound.blip("plop", 4); t.plop(4); if (!t.parent && !eaten) { t.mode = "rest"; if (t.y > ground() + 20 && !wet && !flyer) t.mode = "fall"; else bounce(80, 2); } return; }
      if (t === sun?.sun) { sun.spin(); return; }
      t.plop(4);
    },
  };
}
export const MORE_SCRIPTS = each(script);
