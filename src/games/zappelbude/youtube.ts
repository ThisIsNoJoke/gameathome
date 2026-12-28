// src/games/zappelbude/youtube.ts — Video-Kennung aus allem, was die Teilen-Funktion von YouTube so liefert
export const isVideoId = (v: unknown): v is string => typeof v === "string" && /^[\w-]{11}$/.test(v);

export function videoId(text: string): string | null {
  const t = text.trim();
  if (isVideoId(t)) return t;
  // Manche Apps teilen Titel und Link zusammen
  const link = /(?:https?:\/\/)?(?:[\w-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtu\.be)\/\S+/i.exec(t)?.[0];
  if (!link) return null;
  let u: URL;
  try { u = new URL(/^https?:/i.test(link) ? link : `https://${link}`); } catch { return null; }
  const path = u.pathname.split("/").filter(Boolean);
  const id = /(^|\.)youtu\.be$/i.test(u.hostname) ? path[0] : u.searchParams.get("v") ?? (/^(shorts|embed|live|v)$/.test(path[0] ?? "") ? path[1] : null);
  return isVideoId(id) ? id : null;
}
