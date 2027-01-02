// client/play/eis.ts — Ganz oben: Das Törtchen ist zu klein, da beugt sich der große Eisbecher zu ihm herunter
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, stand, sunny } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, exp, PI, min, max } = Math, S = 0.5;
export const eis: Script = {
  scale: S,
  land: { ridge: 22, floor: 22, band: [1106, 1190] },
  pieces: {
    sonne: { areas: [0], pivot: [300, 300], kind: "sky" }, strahlen: { areas: [1, 2, 3, 4, 5, 6, 7, 8], pivot: [300, 300], on: "sonne", thick: 30, step: 5 },
    becher: { pivot: [790, 1090], kind: "walk" },
    fuss: { areas: [18], pivot: [790, 1090], on: "becher", thick: 110 },
    schale: { areas: [15, 16, 17, 20, 21], pivot: [790, 1040], on: "becher", thick: 130 },
    herz: { areas: [19], pivot: [790, 690], on: "schale", thick: 146 },
    halm: { areas: [9], pivot: [925, 470], on: "schale", deep: -36, thick: 24 },
    kugelL: { areas: [10], pivot: [610, 440], on: "schale", deep: -10, thick: 84 }, kugelR: { areas: [11], pivot: [970, 440], on: "schale", deep: -12, thick: 84 },
    kugelO: { areas: [12, 13], pivot: [790, 300], on: "schale", deep: 6, thick: 104 },
    kirsche: { areas: [14], ink: [0], pivot: [790, 85], on: "kugelO", thick: 60 },
    muffin: { pivot: [1370, 1090], kind: "walk" },
    form: { areas: [23], pivot: [1370, 1090], on: "muffin", thick: 84 }, creme: { areas: [24], pivot: [1370, 1020], on: "muffin", thick: 104 }, kirschchen: { areas: [25], pivot: [1370, 850], on: "creme", thick: 60 },
  },
  setup(st: Theater) {
    const cup = st.get("becher"), bowl = st.get("schale"), heart = st.get("herz"), cake = st.get("muffin"), cream = st.get("creme"), best = st.get("kugelO"), cherry = st.get("kirsche"), straw = st.get("halm"), jobs = new Jobs(), sky = sunny(st, jobs, 1, 0.95);
    /** Was sich stapeln lässt: Halbmesser und Höhe über dem Drehpunkt, in Blatteinheiten */
    const size = new Map<Thing, [number, number]>([[st.get("kugelL"), [175, 160]], [st.get("kugelR"), [175, 160]], [best, [185, 168]], [cherry, [58, 50]], [cake, [135, 262]]]);
    const soft = (t: Thing) => { t.grab = t.peel = true; t.upright = false; t.bounce = 0; t.rest = (size.get(t)?.[0] ?? 0) * 0.84; };
    for (const t of size.keys()) soft(t);
    soft(straw); cake.upright = true; cake.rest = 0;
    cup.grab = true; cup.reach = 420; cup.bounce = 0.1; cake.reach = 150; bowl.upright = cream.upright = false;
    stand(cup, -min(190, st.half(0) * 0.3), -20); stand(cake, min(260, st.half(0) * 0.42), 40);
    const copies: Thing[] = [], skip = new Map<Thing, Thing>();
    /** Wie schief der Becher steht, ob er sich gerade beugt, und wie er nachschwingt */
    let lean = 0, bending = false, swing = 0, push = 0, pulse = 0, lonely = 0, spill = 0;
    const mid = (t: Thing) => st.point(t, t.home), inside = (t: Thing, o: Thing) => { for (let q: Thing | null = t; q; q = q.parent) if (q === o) return true; return false; };
    const high = (o: Thing) => o === bowl ? st.point(bowl, [790, 545]).y : mid(o).y + size.get(o)![1] * S;
    /** Worauf fällt das? Der höchste Halt darunter zählt. */
    function below(t: Thing): { o: Thing; y: number; x: number } | null {
      const foot = t.y - t.rest * S, mine = size.get(t)?.[0] ?? 20;
      let got: { o: Thing; y: number; x: number } | null = null;
      for (const o of [bowl, ...size.keys()]) {
        if (inside(o, t) || o.hidden || o.root.grip || (!o.parent && o.mode !== "rest") || skip.get(t) === o) continue;
        const p = o === bowl ? st.point(bowl, [790, 545]) : mid(o), y = high(o), wide = o === bowl ? 375 : size.get(o)![0] * 0.85 + mine * 0.25;
        if (abs(t.x - p.x) < wide * S && foot > y - 90 && (!got || y > got.y)) got = { o, y, x: p.x };
      }
      return got;
    }
    /** Oberster Punkt des Turms */
    const peak = () => { let o: Thing = bowl, y = high(bowl); for (const q of size.keys()) if (inside(q, cup) && high(q) > y) { y = high(q); o = q; } return { o, y, x: o === bowl ? cup.x : mid(o).x }; };
    function settle(t: Thing, o: Thing): void {
      st.stick(t, o); t.z = o === bowl ? -8 : 0; t.upright = false; t.r = 0;
      t.plop(3.4); if (o !== bowl) o.plop(1.6);
      push += lim((t.x + (o === bowl ? 0 : o.x)) / 300, -1, 1) * -0.5 + 0.25;
      sound.blip("plop", size.size % 4);
    }
    function fall(t: Thing, vx: number, vy = 260): void { st.loosen(t); t.upright = t === cake; t.mode = "fall"; t.vx = vx; t.vy = vy; }
    /** Der Turm kippt: Alles purzelt weich auf den Tisch */
    function tumble(): void {
      spill = 2;
      const all = [...size.keys()].filter((t) => inside(t, cup) && t.parent !== bowl).concat(best.parent === bowl && copies.length ? [best] : []);
      for (const t of all) { fall(t, (Math.random() - 0.5) * 900, 200 + Math.random() * 300); skip.set(t, bowl); const z = t.z, to = 60 + Math.random() * 200; jobs.add(st.tween(0.5, (k) => { if (!t.grip) t.z = mix(z, to, k); })); }
      sound.blip("boing");
    }
    /** Noch eine Kugel von derselben Sorte springt oben drauf */
    function* more(t: Thing): Act {
      if (peak().y > st.ceiling(0) - 190) { push += 2.2; yield* st.wait(0.25); tumble(); return; }
      let c = copies.length < 7 ? null : copies.find((q) => !q.grip && !inside(q, cup) && q.name === t.name) ?? null;
      if (!c) { if (copies.length >= 7) { tumble(); return; } c = st.copy(t.name); copies.push(c); size.set(c, size.get(t)!); soft(c); }
      const from = mid(t); c.hidden = false; c.x = from.x; c.y = from.y; c.z = from.z + 20;
      sound.blip("boing");
      yield* st.fly(c, () => { const p = peak(); return { x: p.x + 4, y: p.y + c.rest * S + 90, z: 0 }; }, 0.5, 120, 1);
      if (!c.grip) { skip.delete(c); c.mode = "fall"; c.vx = c.vy = 0; }
    }
    /** Hinauf! Der Becher beugt sich, bis das Törtchen aufspringen kann */
    function* together(): Act {
      if (cake.parent || cake.grip || cup.grip) return;
      const d = () => (cake.x < cup.x ? 1 : -1), to = peak().o;
      bending = true;
      yield* st.tween(0.3, (k) => { lean = d() * 0.1 * k; });
      yield* st.wait(0.35);
      const near = () => cup.x - d() * 420;
      if (abs(cake.x - near()) > 40) jobs.add(st.go(cake, () => [near(), 20], 300, false));
      const low = () => 0.84 * d();
      yield* st.tween(1.5, (k) => { lean = mix(d() * 0.1, low(), k); });
      while (jobs.busy && !cake.grip) yield;
      yield* st.wait(0.25);
      if (cake.grip || cake.parent) { yield* up(); return; }
      yield* st.tween(0.18, (k) => { cake.stretch = 0.2 * k; });
      cake.stretch = -0.08; sound.blip("boing");
      const at = () => { const p = to === bowl ? st.point(bowl, [790, 500]) : st.point(to, [to.home[0], to.home[1] - size.get(to)![1]]); return { x: p.x, y: p.y, z: p.z }; };
      yield* st.fly(cake, at, 0.6, 120);
      cake.stretch = 0;
      if (!cake.grip) { st.stick(cake, to); cake.upright = false; cake.plop(3.5); to.plop(2); sound.blip("plop", 3); yield* st.wait(0.3); }
      yield* up();
    }
    /** Wieder gerade: schwankt, alles hält still, und das Herz schlägt zweimal */
    function* up(): Act {
      const a = lean, s = Math.sign(a);
      sound.blip("inhale");
      yield* st.tween(1.1, (k) => { lean = mix(a, -0.2 * s, k); });
      for (let t = 0; t < 2; t += st.dt) { lean = -0.2 * s * exp(-t * 2) * cos(t * 5.2); yield; }
      lean = 0; bending = false;
      yield* st.wait(0.55);
      if (cake.parent) yield* beat();
    }
    function* beat(): Act { for (let i = 0; i < 2; i++) { sound.blip("beat"); yield* st.tween(0.36, (_, a) => { pulse = sin(a * PI); }); yield* st.wait(0.14); } pulse = 0; }

    return {
      lead: cake,
      *film() {
        const x0 = cake.x;
        // Hinaufschauen, hüpfen: zu klein
        yield* st.tween(0.4, (k) => { cake.stretch = -0.13 * k; cream.r = -0.16 * k; });
        yield* st.wait(0.35);
        yield* st.hop(cake, 110, 0.38); yield* st.hop(cake, 150, 0.4);
        // Mit Anlauf
        yield* st.go(cake, () => [min(x0 + 210, st.half(0) - 90), 60], 380, false);
        yield* st.tween(0.25, (k) => { cake.stretch = 0.15 * k; });
        const from = cake.x;
        yield* st.tween(0.4, (_, a) => { cake.x = mix(from, x0 - 10, a * 0.6); cake.lift = abs(sin(a * PI * 2)) * 30; cake.stretch = 0.1; });
        sound.blip("boing");
        const x1 = cake.x;
        yield* st.tween(0.6, (_, a) => { cake.x = mix(x1, x0 - 20, a); cake.lift = sin(a * PI) * 235; cake.stretch = -0.1 * (1 - a); });
        cake.lift = 0; cake.stretch = 0; cake.plop(3.5); sound.blip("thud");
        yield* st.tween(0.5, (k) => { cake.stretch = 0.16 * k; cream.r = 0; });
        yield* st.wait(0.45);
        jobs.add(st.after(0.9, st.tween(0.5, (k) => { if (!cake.grip) cake.stretch = 0.16 - 0.26 * k; })));
        yield* together();
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        spill = max(0, spill - dt);
        // Je höher der Turm, desto wackeliger
        const extra = [...size.keys()].filter((t) => inside(t, cup)).length - 4;
        push += (-swing * 70 - push * 3.4) * dt; swing += push * dt; swing = lim(swing, -0.3, 0.3);
        bowl.r = lean + swing * 0.5 + (bending ? 0 : sin(st.t * 1.9) * 0.0045 * max(0, extra));
        for (const t of [cake, ...copies, best]) if (t.parent && t !== best) t.r = -(bowl.r) * 0.55;
        heart.wx = heart.wy = 1 + pulse * 0.34;
        st.glow(heart, pulse * 0.35);
        if (cup.grip && abs(cup.r) > 0.3 && !spill && extra > 0) tumble();
        // Ganz nah an der Sonne werden die Kugeln weich
        const k = st.half(0) / st.half(-850), sx = sky.sun.x * k, sy = 250 + (sky.sun.y - 250) * k;
        for (const t of size.keys()) if (t !== cake) { const p = mid(t), warm = sky.sun.grip || t.grip ? lim((430 - Math.hypot(p.x - sx, p.y - sy)) / 220) : 0, q = min(1, dt * 1.6); t.wy += (1 - warm * 0.34 - t.wy) * q; t.wx += (1 + warm * 0.2 - t.wx) * q; }
        if (!straw.parent && !straw.grip) straw.r += ((straw.y < GROUND + 120 ? -1.32 : 0) - straw.r) * min(1, dt * 7);
        lonely = cake.parent || cake.grip || cake.mode !== "rest" ? 0 : lonely + dt;
      },
      watch() { return lonely > 1.6 && !cup.grip && cup.mode === "rest" && !spill ? together() : null; },
      *idle() {
        if (cake.parent && Math.random() < 0.5) { yield* beat(); return; }
        push += 0.5; cream.plop(3); cherry.plop(4); yield* st.wait(0.4); cream.plop(-3);
      },
      floor(t) { if (t.grip || (!size.has(t) && t !== straw)) return undefined; const b = below(t); return b ? b.y + t.rest * S - 8 : undefined; },
      landed(t) {
        if (t === cup) { push += 0.8; sound.blip("thud"); return; }
        const b = below(t);
        if (!b) { skip.delete(t); sound.blip("plop"); return; }
        if (t === straw) { st.loosen(t); t.join(bowl); return; }
        const off = (t.x - b.x) / ((size.get(b.o)?.[0] ?? 999) * S);
        // Zu weit am Rand: rutscht ab
        if (abs(off) > 0.62 && b.o !== bowl) { skip.set(t, b.o); t.vx = Math.sign(off) * 260; t.vy = 180; t.mode = "fall"; return; }
        skip.delete(t);
        settle(t, b.o);
      },
      taken(t) {
        if (t === cup) return;
        skip.delete(t); t.upright = t === cake || t === straw; cake.stretch = 0; cream.r = 0;
        if (t !== straw) for (const o of size.keys()) if (o !== t && o.parent === bowl) { const p = mid(o); if (p.y > t.y + 30 && abs(p.x - t.x) < (size.get(o)![0] + (size.get(t)?.[0] ?? 0)) * S * 0.9) fall(o, 0, 0); }
      },
      drop(t) {
        if (t === cup || t.kind === "sky") return false;
        t.r = lim(t.r, -0.3, 0.3);
        t.mode = "fall"; t.vx = lim(t.vx, -300, 300); t.vy = 0; t.stretch = 0;
        t.upright = t === cake;
        if (below(t) && (t.z !== 0)) { const z = t.z; jobs.add(st.tween(0.2, (k) => { if (!t.parent && !t.grip) t.z = mix(z, 0, k); })); }
        return true;
      },
      tap(t) {
        if (t === sky.sun) { sky.spin(); return; }
        if (t === cup) { push += 1.6; jobs.add(beat()); return; }
        if (t === cake) return st.hop(cake, 120, 0.4);
        if (t !== straw) jobs.add(more(t));
      },
    };
  },
};
