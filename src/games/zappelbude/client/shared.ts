// client/shared.ts — Was Bühne und Handy gemeinsam anzeigen
import type { Run, State } from "../server";
import { face } from "./dancer";
import { DANCERS } from "../dancers";
import { SONG } from "../songs";
import { videoId } from "../youtube";

export const COLORS = ["#ff5a3c", "#2f9bff", "#ffcf2e", "#38c46a", "#a86bff", "#ff86cf", "#1fcabf", "#c8b79a"];
export const LEVELS = ["Locker", "Flott", "Wild"];
export const songName = (s: State): string => SONG.get(s.song)?.title ?? (s.song === "datei" ? s.file?.name ?? "Eigene Musikdatei" : s.song === "youtube" ? s.yt?.title || "YouTube-Video" : "Musik von woanders");
export const starRow = (n: number): string => `<span class="stars" role="img" aria-label="${n} von 5 Sternen">${Array.from({ length: 5 }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < n ? "on" : ""}"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.900l-6.400 3.500 1.400-7.100-5.300-5 7.200-.9z"/></svg>`).join("")}</span>`;
export const dancerRow = (s: State): string => DANCERS.map((d) => `<button data-dancer="${d.id}" aria-pressed="${s.dancer === d.id}" aria-label="Vortänzer: ${d.name}">${d.id === "auto" ? `<i>Je nach Lied</i>` : `<img src="${face(d.id)}" alt="">`}</button>`).join("");
/** Schlag im Lied zu einer Serverzeit; steht still, solange das Video steht */
export const beatAt = (run: Run, now: number): number => (((run.paused ?? now) - run.startAt) * run.bpm) / 60_000;

/** Eingabefeld für den Link. Liegt neben der Oberfläche, damit neue Stände das Getippte nicht löschen. */
export function videoDialog(send: (m: object) => void): () => void {
  const d = document.createElement("dialog");
  d.id = "ytbox";
  d.innerHTML = `<form><h2>YouTube-Video</h2><label>Link einfügen<input name="l" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="https://youtu.be/…"></label><p>In YouTube auf „Teilen“ und „Link kopieren“ tippen. Das Video läuft auf dem Bildschirm, der braucht dafür Internet.</p><p class="warn" role="alert"></p><div><button type="button">Abbrechen</button><button class="go">Übernehmen</button></div></form>`;
  document.body.append(d);
  const input = d.querySelector("input")!, warn = d.querySelector<HTMLElement>(".warn")!;
  d.querySelector<HTMLElement>("button[type=button]")!.onclick = () => d.close();
  d.querySelector("form")!.onsubmit = (e) => {
    e.preventDefault();
    const id = videoId(input.value);
    if (!id) { warn.textContent = "Das ist kein Link zu einem YouTube-Video."; return; }
    send({ t: "yt", v: id }); d.close();
  };
  return () => { input.value = ""; warn.textContent = ""; d.showModal(); input.focus(); };
}
