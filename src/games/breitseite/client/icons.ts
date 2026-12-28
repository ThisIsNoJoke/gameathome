// client/icons.ts — kleine Zeichen für Werft und Schiff. Reihenfolge wie GEAR in defs.ts
const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const GEAR_COLOR = ["#d9dfe2", "#ffd36b", "#ff7a3c", "#8fe0ff", "#c9a27a", "#c79bff", "#c98b52", "#f4efe4", "#7fd68a", "#e8c15a", "#ff9d8a"];
export const GEAR_ICON = [
  svg(`<path d="M4 15 17 7l3 4-13 8z"/><circle cx="8" cy="18" r="3" fill="currentColor"/>`),
  svg(`<path d="M4 20 19 5M19 5h-6M19 5v6M4 14v6h6"/>`),
  svg(`<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-4 1-8z" fill="currentColor"/>`),
  svg(`<path d="M12 3v18M4 7.500l16 9M20 7.500l-16 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"/>`),
  svg(`<path d="M5 19h14M8 19l2-9 6 2-1 7M10 10l1-3 6 2-1 3"/><circle cx="17" cy="4" r="1.600" fill="currentColor"/>`),
  svg(`<path d="M13 2 5 14h6l-1 8 9-13h-6z" fill="currentColor"/>`),
  svg(`<path d="M3 7h18M3 12h18M3 17h18M8 7v5M15 12v5M7 17v3M16 4v3"/>`),
  svg(`<path d="M12 3v18M12 4c7 3 8 8 7 13h-7M12 8c-4 2-5 5-5 9h5M5 21h14"/>`),
  svg(`<path d="M5 20 14 11M11 6l3-3 7 7-3 3zM5 20l-1-1"/>`),
  svg(`<path d="M3 14 14 7l2 4-11 7zM14 7l4-3 4 7-6 0M9 16v5"/>`),
  svg(`<path d="M7 4h10M7 20h10M7 4c-3 5-3 11 0 16M17 4c3 5 3 11 0 16M5 9h14M5 15h14"/>`),
];
export const COIN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="#ffd977"/></svg>`;
