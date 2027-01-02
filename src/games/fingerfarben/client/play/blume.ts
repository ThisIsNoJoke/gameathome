// client/play/blume.ts — Ein Bett für die Biene: Die Blume faltet ihre Blätter zu einer Decke
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix } from "./kit";
import type { Act, Piece, Script } from "./script";
import type { Theater } from "./theater";

const { sin, cos, abs, min, max, hypot, PI } = Math, S = 0.66;
const PETALS = Array.from({ length: 8 }, (_, i) => i * 45), at = (d: number, r: number): [number, number] => [800 + cos(d * PI / 180) * r, 400 + sin(d * PI / 180) * r];
export const blume: Script = {
  scale: S,
  land: { ridge: 0, floor: 0, band: [1060, 1188] },
  pieces: {
    blume: { pivot: [800, 1080], kind: "walk" },
    stiel: { areas: [1], pivot: [800, 1080], on: "blume", thick: 30 },
    blattL: { areas: [2], ink: [0], pivot: [785, 925], on: "blume", deep: 8, thick: 20 }, blattR: { areas: [3], ink: [1], pivot: [815, 855], on: "blume", deep: 8, thick: 20 },
    bluete: { pivot: [800, 400], on: "blume", deep: 14 },
    ...Object.fromEntries(PETALS.map((d, i): [string, Piece] => [`p${i}`, { areas: [4 + i], pivot: at(d, 205), on: "bluete", thick: 24, step: 7 }])),
    mitte: { areas: [12], ink: [2], pivot: [800, 400], on: "bluete", deep: 12, thick: 44 },
    augeL: { dark: 0, pivot: [762, 385], on: "mitte", deep: 4, thick: 48 }, augeR: { dark: 1, pivot: [838, 385], on: "mitte", deep: 4, thick: 48 },
    tulpe: { pivot: [235, 1090], kind: "walk" },
    halm: { areas: [13], pivot: [235, 1090], on: "tulpe", thick: 26 }, kelch: { areas: [14], pivot: [235, 870], on: "tulpe", deep: 26, thick: 36 },
    biene: { pivot: [1355, 565], kind: "sky" },
    fluegel: { areas: [16], pivot: [1355, 520], on: "biene", deep: -8, thick: 14, step: 5 }, koerper: { areas: [15, 17, 18], ink: [3], black: [2], pivot: [1355, 565], on: "biene", thick: 50, step: 5 },
  },
  setup(st: Theater) {
    const plant = st.get("blume"), bloom = st.get("bluete"), face = st.get("mitte"), eyes = [st.get("augeL"), st.get("augeR")], petals = PETALS.map((_, i) => st.get(`p${i}`)), leaf = st.get("blattR"), leafL = st.get("blattL"), tulip = st.get("tulpe"), cup = st.get("kelch"), bee = st.get("biene"), wing = st.get("fluegel"), body = st.get("koerper"), jobs = new Jobs(), edge = () => st.half(0), K = S * min(1, edge() / 560), B = 0.62;
    plant.s = K; plant.x = edge() * 0.06; plant.y = GROUND; plant.grab = false; plant.faces = 1; plant.upright = false; tulip.s = K; tulip.x = -edge() * 0.62; tulip.y = GROUND; tulip.z = 30; tulip.grab = false;
    for (const t of [bloom, face, ...petals, cup, leaf, leafL]) { t.grab = t.handle = true; t.reach = 100; } bloom.grab = bloom.handle = false;
    bee.grab = true; bee.upright = false; bee.s = B; bee.faces = -1; bee.x = edge() * 0.95; bee.y = GROUND + 540; bee.z = 90; bee.reach = 110; bee.rest = 62; bee.bounce = 0.2;
    /** where: wo die Biene ist. fold: je Blütenblatt, wie weit es zugedeckt ist. lids: Augen der Blume. lean: wie weit sie sich neigt. */
    let where: "air" | "tulip" | "bed" | "floor" = "air", lean = 0, leanTo = 0, lid = 1, lidTo = 1, droop = 0, droopTo = 0, giggle = 0, buzz = 1, film = true, tickle = 0, still = 0, asleep = 0;
    const fold = PETALS.map(() => 0), foldTo = PETALS.map(() => 0), fv = PETALS.map(() => 0), spot = { x: 0, y: 0 };
    const bed = () => { const p = st.point(bloom, [800, 447]); return { x: p.x, y: p.y, z: p.z + 42 * K }; };
    const hole = () => { const p = st.point(cup, [235, 690]); return { x: p.x, y: p.y, z: p.z - 30 }; };
    const pad = () => { const p = st.point(leaf, [1085, 715]); return { x: p.x, y: p.y + 40, z: p.z + 46 }; };
    /** Fliegt müde, mit vielen kleinen Durchhängern */
    function* flit(to: () => { x: number; y: number; z: number }, secs: number, dip = 60): Act {
      const a0 = { x: bee.x, y: bee.y, z: bee.z }; where = "air"; buzz = 1; bee.mode = "rest";
      yield* st.tween(secs, (k, a) => { if (bee.grip) return; const p = to(), x = mix(a0.x, p.x, k); bee.ry += (((x - bee.x) > 0.5 ? PI : (x - bee.x) < -0.5 ? 0 : bee.ry) - bee.ry) * min(1, st.dt * 9); bee.x = x; bee.y = mix(a0.y, p.y, k) - abs(sin(a * PI * 3)) * dip * sin(a * PI); bee.z = mix(a0.z, p.z, k); bee.r = sin(a * 20) * 0.1; });
    }
    /** Zudecken, Blatt für Blatt */
    function* tuckIn(): Act {
      where = "bed"; buzz = 0; bee.plop(3); face.plop(3); sound.blip("plop", 2); yield* st.wait(0.35);
      for (const i of [2, 1, 3, 0, 4, 7, 5, 6]) { if (where !== "bed") return; foldTo[i] = i < 5 ? 1 : 0.42; petals[i].plop(2); sound.blip("plop", 5 - (i % 5)); yield* st.wait(0.17); }
      yield* st.wait(0.3); lidTo = 0.1; sound.blip("purr"); asleep = 0.01;
    }
    function wake(fly = true): void { foldTo.fill(0); lidTo = 1; asleep = 0; if (where === "bed" && fly) { face.plop(-4); sound.blip("boing"); jobs.add(flit(() => ({ x: lim(plant.x + edge() * 0.55, -edge() + 100, edge() - 100), y: GROUND + 560, z: 90 }), 1, 10)); } }
    function* intoTulip(): Act { where = "tulip"; buzz = 0; sound.blip("plop", 3); cup.plop(3); giggle = 1; yield* st.wait(0.9); giggle = 0; }

    return {
      lead: plant,
      *film() {
        yield* flit(hole, 2.3, 110); if (bee.grip) return;
        // Kopfüber in die Tulpe, der Po schaut heraus
        yield* intoTulip(); yield* st.wait(0.35); giggle = 0.5; yield* st.wait(0.4); giggle = 0; sound.blip("sniff"); yield* st.wait(0.2);
        // Das Blatt ist auch kein Bett
        yield* flit(pad, 1.5, 50); buzz = 0; droopTo = 0.28; leaf.plop(2); yield* st.wait(0.55); droopTo = 0.62;
        for (let n = 0; n < 0.7 && !bee.grip; n += st.dt) { const p = st.point(leaf, [1085 + n * 190, 705 + n * 20]); bee.x = p.x; bee.y = p.y + 30; bee.r = -n * 0.9; yield; }
        if (!bee.grip) { bee.mode = "fall"; where = "floor"; } droopTo = 0; yield* st.wait(0.75);
        // Die Blume neigt sich herunter
        leanTo = -0.5; lidTo = 0.75; yield* st.wait(0.75); sound.blip("chime", 2); yield* st.wait(0.3);
        if (!bee.grip) { yield* flit(bed, 1.1, 20); if (!bee.grip) { jobs.add((function* (): Act { yield* st.wait(0.4); leanTo = 0; })()); yield* tuckIn(); } }
        yield* st.wait(1.6); film = false;
      },
      update(dt) {
        jobs.run();
        lean += (leanTo - lean) * min(1, dt * 3.5); droop += (droopTo - droop) * min(1, dt * 9); lid += (lidTo - lid) * min(1, dt * 7); tickle = max(0, tickle - dt);
        // Blume biegen: Der Finger zieht am Gesicht oder kitzelt ein Blatt
        const pulled = st.pull?.t, p = pulled ? st.aim(0) : null;
        if (p && (pulled === face || petals.includes(pulled!))) { leanTo = lim(-Math.atan2(p.x - plant.x, max(120, p.y - GROUND)), -0.75, 0.75); lean += (leanTo - lean) * min(1, dt * 10); if (hypot(p.x - spot.x, p.y - spot.y) > 14) { spot.x = p.x; spot.y = p.y; if (petals.includes(pulled!)) tickle = 0.5; } }
        plant.r = lean * 0.72 + sin(st.t * 1.1) * 0.018; bloom.r = lean * 0.45 + sin(st.t * 1.1 + 1) * 0.03 + tickle * sin(st.t * 30) * 0.06;
        if (tickle > 0.3 && where === "bed" && !film && asleep > 0.4) wake();
        if (asleep) asleep += dt;
        const breath = asleep ? sin(asleep * 1.9) * 0.09 : 0;
        petals.forEach((t, i) => {
          fv[i] += ((foldTo[i] - fold[i]) * 120 - fv[i] * 13) * dt; fold[i] += fv[i] * dt;
          const k = fold[i] + breath * (foldTo[i] > 0.1 ? 1 : 0.2), a = PETALS[i] * PI / 180, r = mix(205, 92, k); t.x = cos(a) * r; t.y = -sin(a) * r; t.z = mix(0, 62 + (i % 2) * 7, lim(k * 1.6)); t.r = k * 0.28; t.s = 1 + sin(st.t * 1.6 + i) * 0.012 + k * 0.06;
        });
        for (const e of eyes) e.wy = max(0.12, lid * (sin(st.t * 0.9) > 0.985 ? 0.15 : 1));
        face.r = sin(st.t * 1.3) * 0.03; leaf.r = -droop + sin(st.t * 1.4) * 0.02 + (pulled === leaf && p ? lim((p.y - st.point(leaf, [1020, 760]).y) * 0.003, -0.5, 0.5) : 0); leafL.r = sin(st.t * 1.5) * 0.02 + (pulled === leafL && p ? lim(-(p.y - st.point(leafL, [560, 850]).y) * 0.003, -0.5, 0.5) : 0);
        cup.r = sin(st.t * 1.2) * 0.03 + giggle * sin(st.t * 34) * 0.06; if (pulled === cup) cup.r += sin(st.t * 22) * 0.05;
        wing.wy = buzz ? 0.55 + 0.45 * sin(st.t * 70) : 1 - 0.12 * (1 + sin(st.t * 2)); wing.r = buzz ? sin(st.t * 64) * 0.2 : 0;
        if (bee.grip) { where = "air"; buzz = 1; still = 0; bee.s += (B - bee.s) * min(1, dt * 8); return; }
        const k = min(1, dt * 14), put = (q: { x: number; y: number; z: number }, r: number) => { bee.x += (q.x - bee.x) * k; bee.y += (q.y - bee.y) * k; bee.z += (q.z - bee.z) * k; bee.r += (r - bee.r) * k; };
        if (where === "bed") { put(bed(), plant.r + bloom.r + 0.12); bee.ry *= 1 - k; bee.s += (B * 0.95 - bee.s) * k; body.stretch = asleep ? sin(asleep * 1.9) * 0.04 : 0; }
        else if (where === "tulip") { const h = hole(); put(h, 1.25 + giggle * sin(st.t * 30) * 0.16); bee.ry *= 1 - k; still += dt; }
        else if (where === "air" && !film && !jobs.busy) { still += dt; bee.y += sin(st.t * 3) * 22 * dt; bee.r = sin(st.t * 2) * 0.08; if (bee.y < GROUND + 170) bee.y += 90 * dt; }
        else if (where === "floor" && bee.mode === "rest") { still += dt; bee.r += (0 - bee.r) * k; buzz = 0; }
        bee.s += (B - bee.s) * min(1, dt * 5);
      },
      watch() {
        if (film || jobs.busy || bee.grip) return null;
        if (where === "tulip" && still > 3) { still = 0; jobs.add(flit(() => ({ x: tulip.x + 260, y: GROUND + 560, z: 90 }), 0.9, 10)); }
        // Müde geworden: Sie fliegt von selbst ins Bett
        if ((where === "air" || where === "floor") && still > 6) { still = 0; return (function* (): Act { leanTo = lim((plant.x - bee.x) / 900, -0.4, 0.4); lidTo = 1; yield* st.wait(0.4); yield* flit(bed, 1.3, 40); if (bee.grip) return; leanTo = 0; yield* tuckIn(); })(); }
        return null;
      },
      *idle() { if (where === "bed") { face.plop(1.5); tickle = 0.25; yield* st.wait(0.4); } },
      taken(t) { film = false; droopTo = 0; still = 0; if (t === bee) { if (where === "bed") { foldTo.fill(0); lidTo = 1; asleep = 0; } giggle = 0; leanTo = 0; } else { const p = st.aim(0); if (p) { spot.x = p.x; spot.y = p.y; } } },
      drop(t) {
        if (t !== bee) { leanTo = 0; return true; }
        const b = bed(), h = hole();
        if (hypot(bee.x - b.x, bee.y - b.y) < 190 * K / S) { jobs.add(tuckIn()); where = "bed"; return true; }
        if (hypot(bee.x - h.x, bee.y - h.y) < 130) { jobs.add(intoTulip()); where = "tulip"; still = 0; return true; }
        where = "air"; still = 0; bee.mode = "rest"; return true;
      },
      landed(t) { if (t === bee) { where = "floor"; buzz = 0; still = 0; sound.blip("plop"); } },
      tap(t) {
        if (t === bee) { if (where === "bed") { wake(); return; } sound.blip("plop", 4); const x = lim(-bee.x * 0.6, -edge() * 0.7, edge() * 0.7); still = 0; jobs.add(flit(() => ({ x, y: GROUND + 520, z: 90 }), 1.1, 50)); return; }
        if (petals.includes(t)) { tickle = 0.6; t.plop(4); sound.blip("chime", petals.indexOf(t) % 6); return; }
        if (t === face) { face.plop(4); tickle = 0.6; sound.blip("chime", 2); if (where === "bed") wake(); return; }
        if (t === cup) { giggle = 1; cup.plop(4); jobs.add((function* (): Act { yield* st.wait(0.5); giggle = 0; })()); sound.blip("chime", 4); return; }
        t.plop(4); sound.blip("plop");
      },
    };
  },
};
