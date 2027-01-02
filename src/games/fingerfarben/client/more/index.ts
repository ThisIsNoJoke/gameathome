// client/more/index.ts — Die Bilder aus benannten Teilen, alle zusammen
import { FAHRZEUGE } from "./fahrzeuge";
import { FANTASIE } from "./fantasie";
import { layers, type Page } from "./page";
import { TIERE } from "./tiere";
import { WASSER } from "./wasser";

const ALL = { ...FAHRZEUGE, ...TIERE, ...WASSER, ...FANTASIE };
export type MoreId = keyof typeof ALL;
export const PAGES: Record<MoreId, Page> = ALL;
export const each = <T>(make: (p: Page, id: MoreId) => T): Record<MoreId, T> => Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, make(p, id as MoreId)])) as Record<MoreId, T>;
/** Für pictures.ts */
export const MORE = each((p) => { const { areas, ink, black } = layers(p); return { name: p.name, areas, ink, black }; });
