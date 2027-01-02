// client/play/schneemann.ts — Falsch zusammengesetzt: Der Schneemann kullert auseinander und baut sich neu, so gut es geht
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, toss } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, hypot, PI } = Math, S = 0.5;
type Ball = { t: Thing; r: number; away: boolean; still: number };
export const schneemann: Script = {
  scale: S,
  land: { ridge: 0, floor: 0, band: [1000, 1188] },
  pieces: {
    baum: { areas: [1, 2, 3, 4], pivot: [1325, 1050], kind: "walk", thick: 90 },
    stern: { areas: [5], pivot: [1325, 190], on: "baum", deep: 10, thick: 40 },
    kugel1: { areas: [6, 17, 18], pivot: [700, 910], thick: 150 },
    kugel2: { areas: [7, 15, 16], pivot: [700, 600], thick: 130 },
    armL: { line: 0, pivot: [545, 560], on: "kugel2", deep: -4, thick: 14 }, armR: { line: 1, pivot: [865, 560], on: "kugel2", deep: -4, thick: 14 },
    kugel3: { areas: [8], ink: [2], black: [0, 1], pivot: [700, 370], thick: 110 },
    schal: { areas: [9, 10], pivot: [700, 500], on: "kugel3", deep: 40, thick: 50 },
    nase: { areas: [14], pivot: [708, 398], on: "kugel3", deep: 62, thick: 40 },
    hut: { areas: [11, 12, 13], pivot: [700, 306], on: "kugel3", deep: 20, thick: 110 },
    geschenk: { areas: [19, 20], pivot: [225, 1040], kind: "walk", thick: 130 },
    schleife: { areas: [21], pivot: [225, 850], on: "geschenk", deep: 20, thick: 40 },
  },
  setup(st: Theater) {
    const tree = st.get("baum"), gift = st.get("geschenk"), hat = st.get("hut"), nose = st.get("nase"), bow = st.get("schleife"), star = st.get("stern"), arms = [st.get("armL"), st.get("armR")], scarf = st.get("schal"), jobs = new Jobs(), edge = () => st.half(0), K = S;
    const balls: Ball[] = [[1, 222], [2, 165], [3, 135]].map(([n, r]) => { const t = st.get(`kugel${n}`); t.grab = true; t.upright = false; t.rest = t.round = r; t.reach = r; t.bounce = 0.18; return { t, r, away: false, still: 0 }; }), [low, mid, top] = balls, decor = [hat, nose, bow, star];
    for (const t of decor) { t.grab = t.peel = true; t.upright = false; t.reach = 90; t.bounce = 0.25; } nose.rest = 24; hat.rest = 4; bow.rest = 6; star.rest = 50;
    tree.x = edge() * 0.66; tree.y = GROUND; tree.z = -190; tree.s = 0.62; tree.grab = true; tree.reach = 260; gift.s = K * 1.1; gift.x = edge() * 0.3; gift.y = GROUND; gift.z = 60; gift.grab = true; gift.reach = 120; gift.bounce = 0.2;
    /** Von unten nach oben. base: hier steht der Turm. tilt: So schief steht er gerade. */
    let tower: Ball[] = [low, mid, top], base = -edge() * 0.62, tilt = 0, tiltTo = 0, film = true, hopping = 0, nod = 0, wave = 0;
    const has = (b: Ball) => tower.includes(b);
    const slot = (k: number) => { let y = GROUND + tower[0].r * K; for (let i = 1; i <= k; i++) y += (tower[i - 1].r + tower[i].r) * K * 0.8; const h = y - GROUND; return { x: base - sin(tilt) * h, y: GROUND + Math.cos(tilt) * h + hopping, z: k * 9 }; };
    /** In hohem Bogen auf den Turm */
    function* climb(b: Ball, k = tower.length, secs = 0.55): Act {
      const t = b.t; tower.splice(k, 0, b); b.away = true; t.mode = "rest"; b.still = 0; const { x, y, z, r } = t, r1 = Math.round(r / (PI * 2)) * PI * 2; sound.blip("boing");
      yield* st.tween(secs, (u, a) => { if (t.grip || !has(b)) return; const p = slot(tower.indexOf(b)); t.x = mix(x, p.x, u); t.y = mix(y, p.y, u) + sin(a * PI) * max(60, p.y - y + 90) * 0.5; t.z = mix(z, p.z, u); t.r = mix(r, r1, u); });
      b.away = false; if (t.grip || !has(b)) return; t.r = 0; t.plop(3.5); for (const q of tower) if (q !== b) q.t.plop(1.5); sound.blip("thud");
    }
    /** Alles purzelt durcheinander */
    function crash(d: number): void { const list = tower; tower = []; tilt = tiltTo = 0; sound.blip("thud"); st.shake(0.4); list.forEach((b, i) => { const t = b.t; b.away = false; b.still = 0; t.mode = "fall"; t.vx = d * (120 + i * 210); t.vy = 120 + i * 60; }); }
    const wear = (t: Thing, to: Thing, x: number, y: number, r = 0, z = 50) => { if (t.grip) return; if (t.parent) st.loosen(t); st.stick(t, to); Object.assign(t, { x, y, r, z, upright: false }); t.plop(4); sound.blip("plop", decor.indexOf(t) + 1); };
    const settled = (b: Ball) => b.t.mode === "rest" || b.t.grip;
    function* run(to: () => number, v: number): Act { for (let n = 0; n < 5; n += st.dt) { const d = to() - base; if (abs(d) < 6) break; base += Math.sign(d) * min(abs(d), v * st.dt); hopping = abs(sin(n * 9)) * 26; tiltTo = -Math.sign(d) * 0.07; yield; } hopping = 0; tiltTo = 0; }
    /** Setzt sich wieder zusammen, nach und nach */
    function* gather(list: Ball[]): Act { for (const b of list) if (!has(b) && !b.t.grip) { if (!tower.length) base = lim(b.t.x, -edge() * 0.6, edge() * 0.55); yield* climb(b); yield* st.wait(0.05); } }

    return {
      lead: low.t,
      *film() {
        yield* run(() => gift.x - 330, 430);
        // Gestolpert!
        tiltTo = -0.35; yield* st.wait(0.22); const fly = hat.parent === top.t && !hat.grip; if (fly) { st.loosen(hat); hat.upright = false; }
        crash(-1); low.t.vx = -60; mid.t.vx = -420; top.t.vx = 380; gift.plop(3);
        if (fly) jobs.add(toss(st, hat, () => ({ x: gift.x - 210, y: GROUND + 4, z: 120, s: K }), 0.8, 260, -PI * 2));
        for (let n = 0; n < 1.7 && !(n > 0.9 && balls.every(settled)); n += st.dt) yield; for (const b of balls) b.t.vx = 0;
        sound.blip("sniff"); top.t.plop(4); yield* st.wait(0.35);
        // Der Kopf nach unten, der Dicke nach oben
        base = top.t.grip ? 0 : lim(top.t.x, -edge() * 0.4, gift.x - 250); yield* gather([top, mid, low]); yield* st.wait(0.3);
        sound.blip("plop"); tiltTo = -0.14; yield* st.wait(0.3); tiltTo = 0.17; yield* st.wait(0.35); tiltTo = 0.5; yield* st.wait(0.2); crash(-1);
        for (let n = 0; n < 1.5 && !(n > 0.8 && balls.every(settled)); n += st.dt) yield; for (const b of balls) b.t.vx = 0;
        // Den Kopf in die Mitte
        base = lim(low.t.x, -edge() * 0.5, gift.x - 300); yield* gather([low, top, mid]); nod = 1; yield* st.wait(0.45); nod = 0; yield* st.wait(0.15);
        // Noch ein Versuch. Ja, das passt.
        if (tower.length === 3 && has(mid) && !mid.t.grip) { const i = tower.indexOf(top), j = tower.indexOf(mid); sound.blip("boing"); tower[i] = mid; tower[j] = top; for (const b of [top, mid]) { const { x, y } = b.t; b.away = true; jobs.add((function* (): Act { yield* st.tween(0.5, (k, a) => { if (b.t.grip) return; const p = slot(tower.indexOf(b)); b.t.x = mix(x, p.x, k) + sin(a * PI) * (b === top ? 130 : -130); b.t.y = mix(y, p.y, k); b.t.z = p.z; }); b.away = false; b.t.plop(3); })()); } while (jobs.busy) yield; sound.blip("thud"); }
        yield* st.wait(0.25);
        // Nur die Schleife sitzt auf dem Kopf und der Hut auf dem Geschenk
        if (!bow.grip && bow.parent === gift) { st.loosen(bow); bow.upright = false; yield* toss(st, bow, () => { const p = st.point(top.t, [700, 245]); return { x: p.x, y: p.y, z: p.z + 50, s: K }; }, 0.5, 120, 0); wear(bow, top.t, 0, 126); }
        if (!hat.grip && !hat.parent) { yield* toss(st, hat, () => { const p = st.point(gift, [225, 850]); return { x: p.x, y: p.y, z: p.z + 50, s: K }; }, 0.5, 160, 0); wear(hat, gift, 0, 190, 0.08); }
        yield* st.wait(0.3); for (let i = 0; i < 2; i++) { nod = 1; yield* st.wait(0.17); nod = -0.3; yield* st.wait(0.17); } nod = 0; sound.blip("chime", 3);
        wave = 1; yield* st.wait(1.1); wave = 0; film = false;
      },
      update(dt) {
        jobs.run(); tilt += (tiltTo - tilt) * min(1, dt * 9);
        // Je verkehrter gestapelt, desto mehr wackelt es
        const odd = tower.reduce((a, b, i) => a + (i && b.r > tower[i - 1].r ? 1 : 0), 0), sway = odd * sin(st.t * 2.6) * 0.022;
        tower.forEach((b, i) => {
          const t = b.t; if (b.away || t.grip) return;
          const p = slot(i), k = min(1, dt * 20); t.mode = "rest"; t.x += (p.x - sway * (p.y - GROUND) - t.x) * k; t.y += (p.y - t.y) * k; t.z += (p.z - t.z) * k;
          t.r += (tilt + sway * 1.5 + sin(st.t * 1.5 + i) * 0.012 + (b === top ? nod * 0.16 : 0) - t.r) * min(1, dt * 12);
        });
        arms.forEach((a, i) => { const s = i ? 1 : -1; a.r = s * (sin(st.t * 1.7) * 0.05 + (mid.t.mode !== "rest" || mid.t.grip ? sin(st.t * 18) * 0.3 : 0) + (i && wave ? 0.35 + sin(st.t * 13) * 0.3 : 0)); });
        scarf.r = sin(st.t * 1.6) * 0.03;
        for (const b of balls) b.still = has(b) || b.t.grip || b.t.mode !== "rest" ? 0 : b.still + dt;
      },
      watch() {
        if (film || jobs.busy) return null;
        // Was lange herumliegt, hüpft von selbst wieder auf den Turm
        const b = balls.find((q) => q.still > 4); if (!b) return null;
        if (!tower.length) base = lim(b.t.x, -edge() * 0.6, edge() * 0.5); return climb(b);
      },
      *idle() { if (tower.length === 3) { wave = 1; yield* st.wait(0.9); wave = 0; yield* run(() => lim(base + (base > 0 ? -1 : 1) * 200, -edge() * 0.6, edge() * 0.5), 200); } },
      taken(t) { film = false; wave = nod = 0; const b = balls.find((q) => q.t === t); if (b) { const k = tower.indexOf(b); if (k >= 0) { tower.splice(k, 1); if (k === 0 && tower.length) tower.forEach((q) => q.t.plop(2)); } b.away = false; } },
      drop(t) {
        const b = balls.find((q) => q.t === t);
        if (b) {
          if (tower.length && abs(t.x - base) < 190 && abs(t.vx) < 900) { const k = tower.filter((_, i) => slot(i).y < t.y).length; jobs.add(climb(b, k, 0.22)); return true; }
          if (!tower.length && t.y < GROUND + b.r * K + 40 && abs(t.vx) < 150) { base = t.x; jobs.add(climb(b, 0, 0.15)); return true; }
          return false;
        }
        if (!decor.includes(t)) return false;
        // Hut, Nase, Schleife und Stern halten überall
        const near = [...balls.map((q) => ({ t: q.t, r: q.r * K + 30, x: q.t.x, y: q.t.y })), { t: gift, r: 120, x: gift.x, y: gift.y + 100 }].filter((q) => hypot(t.x - q.x, t.y - q.y) < q.r + 25).sort((a, b2) => hypot(t.x - a.x, t.y - a.y) - hypot(t.x - b2.x, t.y - b2.y))[0];
        if (near) { st.stick(t, near.t); t.z = 66; t.upright = false; t.plop(4); sound.blip("plop", decor.indexOf(t) + 1); return true; }
        const z = t.z; st.slide(t, tree.z); const tip = st.point(tree, [1325, 190]), mitte = st.point(tree, [1325, 620]);
        if (hypot(t.x - tip.x, t.y - tip.y) < 110 || (abs(t.x - mitte.x) < 110 && abs(t.y - mitte.y) < 220)) { st.stick(t, tree); t.z = 56; t.upright = false; t.plop(4); sound.blip("chime", 3); return true; }
        st.slide(t, z); return false;
      },
      landed(t) { sound.blip(balls.some((b) => b.t === t) ? "thud" : "plop"); },
      tap(t) {
        const b = balls.find((q) => q.t === t);
        if (b && has(b) && tower.length > 1) { return (function* (): Act { tiltTo = 0.12; yield* st.wait(0.25); tiltTo = -0.16; yield* st.wait(0.25); tiltTo = 0.3; yield* st.wait(0.18); crash(-1); yield* st.wait(2); for (const q of balls) q.t.vx *= 0.3; yield* gather([...balls].sort(() => Math.random() - 0.5)); })(); }
        t.plop(5); sound.blip("plop", 3); if (!t.parent && decor.includes(t)) { t.mode = "fall"; t.vy = 700; }
      },
    };
  },
};
