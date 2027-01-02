// client/film.ts — Nimmt die lebendige Animation als kurzes Video auf
import { H, W } from "../shared";
import { NAME, say } from "./words";
const VW = 960, VH = 720, BAR = 60;

export type Film = { frame(): void; stop(): Promise<Blob | null>; name: string };
/** layers: Ebenen des Blatts von unten nach oben. frame() direkt nach dem Zeichnen rufen, sonst ist die 3D-Ebene schon leer. */
export function film(layers: () => HTMLCanvasElement[], /** Ausschnitt der obersten Ebene */ crop?: () => [number, number, number, number], over?: HTMLCanvasElement, /** Tonspur */ sound: MediaStreamTrack | null = null): Film | null {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  if (!("MediaRecorder" in window) || !c.captureStream) return null;
  c.width = VW; c.height = VH + BAR;
  // Mit Ton muss auch dessen Sorte dastehen, sonst lehnen manche Geräte die Aufnahme ab
  const types = ["video/mp4;codecs=avc1", "video/mp4", "video/webm"], loud = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2", ...types.slice(1)], fit = (list: string[]) => list.filter((t) => MediaRecorder.isTypeSupported(t));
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
  let rec: MediaRecorder | null = null, type = "";
  const tryOut = (list: string[]) => { for (const t of fit(list)) if (!rec) try { const r = new MediaRecorder(stream, { mimeType: t, videoBitsPerSecond: 4_000_000, audioBitsPerSecond: 128_000 }); r.start(); rec = r; type = t; } catch { /* nächste Sorte */ } };
  if (sound) { stream.addTrack(sound); tryOut(loud); if (!rec) stream.removeTrack(sound); }
  // Lieber ein stummes Video als keins
  if (!rec) tryOut(types);
  if (!rec) return null;
  return tape(rec, type, stream, chunks, frame);
}
function tape(rec: MediaRecorder, type: string, stream: MediaStream, chunks: Blob[], frame: () => void): Film {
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
