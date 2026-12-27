// src/games/malen-raten/client/paper.ts — das Blatt: Striche, Füllen, Zurück. Auf jedem Gerät gleich groß, damit Füllen überall gleich aussieht.
import { H, W, type Ink } from "../shared";

export const INKS = ["#17181c", "#ffffff", "#8a8f98", "#e8323c", "#ff8a1f", "#ffd21f", "#2fae4a", "#1c6b3a", "#38b6ff", "#2348d8", "#9a4fe0", "#8a5430"];
export const SIZES = [7, 16, 34, 76];

export class Paper {
  readonly canvas = document.createElement("canvas");
  ink: Ink[] = [];
  private readonly g: CanvasRenderingContext2D;
  constructor() {
    this.canvas.width = W; this.canvas.height = H;
    this.g = this.canvas.getContext("2d", { willReadFrequently: true })!;
    this.g.lineCap = this.g.lineJoin = "round";
    this.wipe();
  }
  private wipe(): void { this.g.fillStyle = "#fff"; this.g.fillRect(0, 0, W, H); }

  load(ink: Ink[]): void { this.ink = ink.map((o) => [...o]); this.redraw(); }
  private redraw(): void {
    // Vor dem letzten "alles weg" muss nichts gezeichnet werden
    const from = this.ink.findLastIndex((o) => o[0] === "x");
    this.wipe();
    for (const o of this.ink.slice(from + 1)) if (o[0] === "s") this.stroke(o, 3); else this.fill(o);
  }

  apply(op: Ink): void {
    const last = this.ink.at(-1);
    if (op[0] === "p") { if (last?.[0] !== "s") return; const from = last.length; last.push(...(op.slice(1) as number[])); this.stroke(last, from); }
    else if (op[0] === "u") { if (this.ink.pop()) this.redraw(); }
    else {
      const o: Ink = [...op];
      this.ink.push(o);
      if (o[0] === "x") this.wipe(); else if (o[0] === "f") this.fill(o); else this.stroke(o, 3);
    }
  }

  /** Zeichnet den Strich ab Stelle `from` weiter, mit weichen Kurven und scharfen Ecken */
  private stroke(o: Ink, from: number): void {
    const g = this.g, n = o as unknown as number[];
    g.strokeStyle = INKS[n[1]]; g.lineWidth = SIZES[n[2]];
    g.beginPath();
    for (let i = from; i < n.length; i += 2) {
      const x = n[i], y = n[i + 1];
      if (i === 3) { g.moveTo(x, y); g.lineTo(x + 0.01, y); continue; }
      const px = n[i - 2], py = n[i - 1], first = i === 5, ax = first ? px : (n[i - 4] + px) / 2, ay = first ? py : (n[i - 3] + py) / 2;
      // An Ecken gerade weiter: Eine Kurve würde sie abschneiden und einen Stummel stehen lassen
      const ux = px - ax, uy = py - ay, vx = x - px, vy = y - py;
      if (first || ux * vx + uy * vy < 0.85 * Math.hypot(ux, uy) * Math.hypot(vx, vy)) { g.moveTo(px, py); g.lineTo(x, y); continue; }
      g.moveTo(ax, ay); g.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); g.lineTo(x, y);
    }
    g.stroke();
  }

  private fill(o: Ink): void {
    const [, c, x0, y0] = o as unknown as number[], img = this.g.getImageData(0, 0, W, H), d = img.data, hex = parseInt(INKS[c].slice(1), 16);
    const r = hex >> 16, gr = (hex >> 8) & 255, b = hex & 255, s = (y0 * W + x0) * 4, sr = d[s], sg = d[s + 1], sb = d[s + 2];
    if (sr === r && sg === gr && sb === b) return;
    const seen = new Uint8Array(W * H), like = (i: number) => Math.abs(d[i * 4] - sr) + Math.abs(d[i * 4 + 1] - sg) + Math.abs(d[i * 4 + 2] - sb) < 90;
    const stack = [y0 * W + x0];
    while (stack.length) {
      let i = stack.pop()!;
      if (seen[i]) continue;
      const row = i - (i % W), end = row + W;
      while (i > row && !seen[i - 1] && like(i - 1)) i--;
      let up = false, down = false;
      for (; i < end && !seen[i] && like(i); i++) {
        seen[i] = 1;
        const u = i - W, v = i + W;
        if (u >= 0 && !seen[u] && like(u)) { if (!up) stack.push(u); up = true; } else up = false;
        if (v < W * H && !seen[v] && like(v)) { if (!down) stack.push(v); down = true; } else down = false;
      }
    }
    // Zwei Bildpunkte weiter malen, sonst bleibt am weichen Rand der Linien ein heller Saum
    const paint = (i: number) => { d[i * 4] = r; d[i * 4 + 1] = gr; d[i * 4 + 2] = b; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!seen[i]) continue;
      paint(i);
      for (const k of [1, 2]) { if (x >= k && !seen[i - k]) paint(i - k); if (x < W - k && !seen[i + k]) paint(i + k); if (y >= k && !seen[i - W * k]) paint(i - W * k); if (y < H - k && !seen[i + W * k]) paint(i + W * k); }
    }
    this.g.putImageData(img, 0, 0);
  }
}
