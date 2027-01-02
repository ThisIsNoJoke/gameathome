import { expect, test } from "bun:test";
import { FINGER, WATER, type Stroke } from "../src/games/fingerfarben/shared";

// Ein Blatt ohne Browser: Bildpunkte lesen, schreiben und kopieren genügt. Musterstriche bleiben unsichtbar, dann ist leicht zu sehen, ob von der Farbe etwas fehlt.
class Sheet {
  private w = 300; private h = 150;
  px = new Uint8ClampedArray(300 * 150 * 4);
  get width() { return this.w; } set width(v: number) { this.w = v; this.px = new Uint8ClampedArray(this.w * this.h * 4); }
  get height() { return this.h; } set height(v: number) { this.h = v; this.px = new Uint8ClampedArray(this.w * this.h * 4); }
  getContext() {
    const c = this, image = (w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) });
    return new Proxy({
      canvas: c, createImageData: image, createPattern: () => ({}),
      fillRect: () => void c.px.fill(255),
      drawImage: (s: Sheet) => { if (s.w === c.w && s.h === c.h) c.px.set(s.px); },
      getImageData: (x: number, y: number, w: number, h: number) => { const i = image(w, h); for (let k = 0; k < h; k++) i.data.set(c.px.subarray(((y + k) * c.w + x) * 4, ((y + k) * c.w + x + w) * 4), k * w * 4); return i; },
      putImageData: (i: ReturnType<typeof image>, x: number, y: number) => { for (let k = 0; k < i.height; k++) c.px.set(i.data.subarray(k * i.width * 4, (k + 1) * i.width * 4), ((y + k) * c.w + x) * 4); },
    } as Record<string, unknown>, { get: (o, k) => o[k as string] ?? (() => {}), set: () => true });
  }
}
const world = globalThis as Record<string, unknown>, before = { window: world.window, document: world.document };
world.window ??= {}; world.document = { createElement: () => new Sheet() };
const { Paper } = await import("../src/games/fingerfarben/client/paper");

/** Malt wie ein Finger, Punkt für Punkt. breath: nach jedem Strich in Ruhe trocknen lassen */
function paint(texes: number[], breath: boolean): Uint8ClampedArray {
  const p = new Paper(true);
  texes.forEach((tex, n) => {
    const s: Stroke = { id: `strich-${n}`, tex, color: n, size: 2, region: -1, pts: [200, 200 + n * 90], done: false };
    p.add(s);
    for (let i = 1; i <= 12; i++) { s.pts.push(200 + i * 45, 200 + n * 90 + i * 25); p.draw(s); }
    s.done = true;
    for (let i = 0; breath && i < 500 && !p.calm; i++) p.tick();
  });
  return p.colors();
}

test("Ein Musterstrich gleich nach echter Farbe lässt das Strichende stehen", () => {
  world.document = { createElement: () => new Sheet() };
  try {
    for (const tex of [FINGER, WATER]) for (const row of [[tex, 3], [tex, 3, tex, 5, tex, 3]]) {
      const quick = paint(row, false), calm = paint(row, true);
      let apart = 0;
      for (let i = 0; i < quick.length; i++) if (quick[i] !== calm[i]) apart++;
      expect(apart).toBe(0);
      expect(calm.some((v) => v < 200)).toBe(true);
    }
    // Zwei Finger: Das Muster kommt dazwischen, während die Farbe noch gemalt wird
    for (const tex of [FINGER, WATER]) {
      const run = (between: boolean) => {
        const p = new Paper(true), a: Stroke = { id: "strich-0", tex, color: 0, size: 2, region: -1, pts: [200, 200], done: false }, b: Stroke = { ...a, id: "muster", tex: 3, pts: [900, 900] };
        p.add(a);
        for (let i = 1; i <= 12; i++) { a.pts.push(200 + i * 45, 200 + i * 25); p.draw(a); }
        if (between) { p.add(b); b.pts.push(950, 950); p.draw(b); b.done = true; }
        a.done = true;
        for (let i = 0; i < 500 && !p.calm; i++) p.tick();
        return p.colors();
      };
      const two = run(true), one = run(false);
      let lost = 0;
      for (let i = 1; i < one.length; i += 4) if (one[i] < 200 && two[i] >= 200) lost++;
      expect(lost).toBe(0);
    }
  } finally { world.document = before.document; if (before.window === undefined) delete world.window; }
});
