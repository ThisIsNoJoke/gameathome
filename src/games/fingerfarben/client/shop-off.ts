// client/shop-off.ts — Startversion der iPad-App ohne Käufe: ios/build.ts setzt diese Datei an die Stelle von shop.ts.
// So steckt kein schlafender Shop in der App, den Apple beim Prüfen findet.
export const shop: ((nap?: boolean) => Promise<void>) | null = null;
