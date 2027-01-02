// client/film.ts — Nimmt die lebendige Animation als kurzes Video auf
import { H, W } from "../shared";
import { NAME, say } from "./words";
const VW = 960, VH = 720, BAR = 60;

export type Film = { frame(): void; stop(): Promise<Blob | null>; name: string };
/** layers: Ebenen des Blatts von unten nach oben. frame() direkt nach dem Zeichnen rufen, sonst ist die 3D-Ebene schon leer. */
export function film(layers: () => HTMLCanvasElement[], /** Ausschnitt der obersten Ebene */ crop?: () => [number, number, number, number], over?: HTMLCanvasElement): Film | null {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  if (!("MediaRecorder" in window) || !c.captureStream) return null;
  c.width = VW; c.height = VH + BAR;
  const type = ["video/mp4;codecs=avc1", "video/mp4", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t));
  if (!type) return null;
  const frame = () => {
    g.fillStyle = "#fffdf7"; g.fillRect(0, 0, VW, VH);
    for (const l of layers()) if (!l.hidden && l.width) g.drawImage(l, 0, 0, VW, VW * H / W);
    const top = crop?.();
    if (top && !over!.hidden) g.drawImage(over!, ...top, 0, 0, VW, VW * H / W);
    g.fillStyle = "#33454d"; g.fillRect(0, VH, VW, BAR);
    g.fillStyle = "#fff"; g.font = "600 28px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(`${say("Gemalt mit", "Painted with")} ${NAME}`, VW / 2, VH + BAR / 2);
  };
  frame();
  const stream = c.captureStream(30), chunks: Blob[] = [];
  let rec: MediaRecorder;
  try { rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000 }); rec.start(); } catch { return null; }
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  return {
    frame, name: `${NAME}.${type.startsWith("video/mp4") ? "mp4" : "webm"}`,
    stop: () => new Promise((done) => {
      const end = () => { for (const t of stream.getTracks()) t.stop(); done(chunks.length ? new Blob(chunks, { type: type.split(";")[0] }) : null); };
      if (rec.state === "inactive") return end();
      rec.onstop = end; rec.onerror = end;
      rec.stop();
    }),
  };
}
