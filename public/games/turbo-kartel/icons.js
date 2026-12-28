// Modul-Symbole (eigene SVGs), auch vom Handy-Controller benutzt
const wrap = (inner) => `<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${inner}</svg>`;
export const ITEM_ICONS = {
  turbo: wrap(`<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>`),
  bolzen: wrap(`<path d="M24 4c6 5 8 11 8 18v8H16v-8c0-7 2-13 8-18Z" fill="#ffd166" stroke="#fff3cf"/><path d="M18 37v5M24 37v8M30 37v5" stroke="#ff7a3d"/>`),
  dreier: wrap(`<path d="M24 5c4 4 5 8 5 13v7H19v-7c0-5 1-9 5-13Z" fill="#ffd166" stroke="#fff3cf"/><path d="M9 14c3 3 4 6 4 10v5H5v-5c0-4 1-7 4-10ZM39 14c3 3 4 6 4 10v5h-8v-5c0-4 1-7 4-10Z" fill="#ff7a3d" stroke="#ffd9c2"/><path d="M24 32v10M9 36v6M39 36v6" stroke="#ff7a3d"/>`),
  oel: wrap(`<path d="M24 5c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17Z" fill="#2b2440" stroke="#b79cff"/><path d="M6 39c4-5 32-5 36 0-4 5-32 5-36 0Z" fill="#2b2440" stroke="#5eead4"/>`),
  falle: wrap(`<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>`),
  haken: wrap(`<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>`),
  welle: wrap(`<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>`),
  schild: wrap(`<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>`),
};
export const ITEM_NAMES = { turbo: "Turbo", bolzen: "Funkenbolzen", dreier: "Dreierbolzen", oel: "Ölfleck", falle: "Magnetfalle", haken: "Greifhaken", welle: "Schallwelle", schild: "Schild" };
export const PILOT_NAMES = ["Pixel", "Knolle", "Qualle", "Motte", "Brocken"];
