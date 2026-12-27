// client/shared.ts — Was Bühne und Handy gemeinsam anzeigen
import type { State } from "../server";
import { face } from "./dancer";
import { DANCERS } from "../dancers";
import { SONG } from "../songs";

export const COLORS = ["#ff5a3c", "#2f9bff", "#ffcf2e", "#38c46a", "#a86bff", "#ff86cf", "#1fcabf", "#c8b79a"];
export const LEVELS = ["Locker", "Flott", "Wild"];
export const songName = (s: State): string => SONG.get(s.song)?.title ?? (s.song === "datei" ? s.file?.name ?? "Eigene Musikdatei" : "Musik von woanders");
export const starRow = (n: number): string => `<span class="stars" role="img" aria-label="${n} von 5 Sternen">${Array.from({ length: 5 }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < n ? "on" : ""}"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.900l-6.400 3.500 1.400-7.100-5.300-5 7.200-.9z"/></svg>`).join("")}</span>`;
export const dancerRow = (s: State): string => DANCERS.map((d) => `<button data-dancer="${d.id}" aria-pressed="${s.dancer === d.id}" aria-label="Vortänzer: ${d.name}">${d.id === "auto" ? `<i>Je nach Lied</i>` : `<img src="${face(d.id)}" alt="">`}</button>`).join("");
