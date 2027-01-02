// client/play/glide.ts — Ausrollen nach einem Schubs

/** Ab diesem Tempo des Fingers ist Loslassen ein Schubs */
export const NUDGE = 130;
const ROLLING = 230, WIND = 0.5;
/** Tempo nach dt Sekunden. Der Rollwiderstand ist immer da, der Fahrtwind nur, wenn es schnell ist. So steht es am Ende wirklich. */
export function slower(v: number, dt: number, rolls: number): number {
  const less = (ROLLING + WIND * Math.abs(v)) * dt / rolls;
  return Math.abs(v) > less ? v - Math.sign(v) * less : 0;
}
