// ios/art/page.ts — Läuft im Browser von build.ts und gibt die fertigen Bilder zurück
import { canvas, ground, hand, icon, LOOK, rest, RIG, trim } from "./art";

const EDGE = 80;
Object.assign(window, { made: () => {
  const parts = hand(LOOK), all = rest(parts), px = icon(1024).getContext("2d")!.getImageData(0, 0, 1024, 1024).data, cut = new Map(RIG.map((j) => [j.name, trim(parts[j.name])]));
  // Standbild mit demselben Schatten, den Splash.swift der Hand gibt, ringsum EDGE Platz dafür
  const [still, g] = canvas(all.w + 2 * EDGE, all.h + 2 * EDGE);
  g.shadowColor = "rgb(31 41 59 / .5)"; g.shadowBlur = 34; g.shadowOffsetX = 20; g.shadowOffsetY = 26;
  g.drawImage(all.c, EDGE, EDGE);
  let raw = "";
  for (let i = 0; i < px.length; i += 32768) raw += String.fromCharCode(...px.subarray(i, i + 32768));
  return {
    icon: btoa(raw), touch: icon(180).toDataURL(), sheet: ground().toDataURL("image/jpeg", 0.88), hand: still.toDataURL(), w: all.w, h: all.h,
    // Lage im Elternteil, Gelenk als Anteil der eigenen Größe
    parts: RIG.map((j) => { const q = cut.get(j.name)!, o = j.on ? cut.get(j.on)! : all, { width: w, height: h } = q.c; return { ...j, x: q.x - o.x, y: q.y - o.y, w, h, px: (j.pivot[0] - q.x) / w, py: (j.pivot[1] - q.y) / h, url: q.c.toDataURL() }; }),
  };
} });
