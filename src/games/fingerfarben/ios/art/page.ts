// ios/art/page.ts — Läuft im Browser von build.ts und gibt die fertigen Bilder zurück
import { animal, canvas, faceLayer, ground, icon, LOOK, PARTS, trim } from "./art";

Object.assign(window, { made: () => {
  const parts = animal(LOOK), all = [...PARTS.map((name) => ({ name: name as string, ...trim(parts[name]) })), { name: "face", ...trim(faceLayer()) }];
  const [c, g] = canvas();
  for (const p of PARTS) g.drawImage(parts[p], 0, 0);
  const hand = trim(c), px = icon(1024).getContext("2d")!.getImageData(0, 0, 1024, 1024).data;
  let raw = "";
  for (let i = 0; i < px.length; i += 32768) raw += String.fromCharCode(...px.subarray(i, i + 32768));
  return {
    icon: btoa(raw), touch: icon(180).toDataURL(), sheet: ground().toDataURL("image/jpeg", 0.88), hand: hand.c.toDataURL(),
    parts: all.map((p) => ({ name: p.name, x: p.x, y: p.y, w: p.c.width, h: p.c.height, url: p.c.toDataURL() })), box: [hand.x, hand.y, hand.c.width, hand.c.height],
  };
} });
