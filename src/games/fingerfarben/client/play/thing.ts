// client/play/thing.ts — Ein Ding auf der Bühne: ausgeschnittenes Teil mit Platz auf dem Blatt und Platz im Stück
import { Group, type IUniform, type Vector3 } from "three";
import type { P2 } from "./cut";

/** Wie es sich verhält, wenn niemand es führt: walk und loose fallen auf den Boden, plant wächst dort, sky bleibt in der Luft stehen */
export type Kind = "walk" | "loose" | "plant" | "sky";
/** fall: fällt. drift: segelt wie ein Blatt. float: sinkt sanft. roll: rollt aus. coast: gleitet durch die Luft. */
export type Mode = "rest" | "fall" | "drift" | "float" | "roll" | "coast" | "glide";
export type Grip = { /** Bildschirmpunkt des Fingers */ px: number; py: number; /** Griff, vom Drehpunkt aus */ gx: number; gy: number; /** zuletzt */ x: number; y: number; vx: number; vy: number; since: number; moved: number; /** Pflanze: noch angewachsen */ root: boolean };

export class Thing {
  readonly g = new Group();
  /** Stelle im Raum des Elternteils, sonst auf der Bühne */
  x = 0; y = 0; z = 0;
  /** Neigung (gegen den Uhrzeiger) und Drehung um die Hochachse: 0 schaut wie gemalt, PI andersherum */
  r = 0; ry = 0; rv = 0;
  /** Nach hinten gekippt: -PI/2 liegt mit dem Gesicht nach oben auf dem Boden */
  rx = 0;
  /** Größe auf der Bühne, auf dem Blatt ist sie immer 1 */
  s = 1;
  /** Höhe über y, für Hüpfer */
  lift = 0;
  /** Gestaucht (+) oder gestreckt (-), federt zurück. stretch kommt dazu und bleibt, wie die Geschichte es setzt. */
  sq = 0; sqv = 0; stretch = 0;
  /** Breite und Höhe einzeln, für Flügel und Blasen */
  wx = 1; wy = 1;
  vx = 0; vy = 0;
  mode: Mode = "rest";
  /** Fahrzeug: wie leicht es weiterrollt, wenn ihm jemand einen Schubs gibt. 0 = gar nicht, 1 = Auto, darunter schwerer. push: So schnell war der Finger beim Loslassen. */
  rolls = 0; push = 0;
  /** Abstand vom Drehpunkt bis zum Boden */
  rest = 0;
  bounce = 0.25;
  /** Rollt mit diesem Halbmesser (Blatteinheiten) */
  round = 0;
  /** So herum ist es gemalt: -1 schaut nach links, 1 nach rechts */
  faces = -1;

  /** Dünner, solange es lose ist (steckt sonst als dicker Zapfen in beiden Seiten) */
  slim = 1; private thin = 1;
  parent: Thing | null = null;
  /** Gang: zurückgelegter Weg und wie sehr es gerade läuft (0 bis 1) */
  way = 0; walk = 0;
  grip: Grip | null = null;
  /** Lässt sich anfassen. peel: löst sich dabei vom Elternteil. */
  grab = false; peel = false;
  /** Griff: Ein Finger zieht daran, ohne die Figur zu tragen */
  handle = false;
  /** Federt von selbst in die Senkrechte zurück */
  upright = true;
  /** Linien zittern bis zu diesem Zeitpunkt */
  lively = 0;
  hidden = false;
  /** Kein Stück vom Blatt: gibt es nur auf der Bühne */
  ghost = false;
  /** Ragt so weit nach links und rechts (Blatteinheiten), für den Bildrand */
  reach = 100;
  readonly wob: IUniform<Vector3>[] = [];
  private px = 0; private py = 0; private pr = 0;

  /** home: Drehpunkt auf dem Blatt. flat: Reihenfolge, solange alles auf dem Papier liegt. */
  constructor(readonly name: string, readonly home: P2, readonly kind: Kind, readonly flat: number, readonly origin: Thing | null, /** Abstand zur Mitte des Elternteils */ readonly deep: number) {
    this.g.userData.thing = this;
    if (origin) this.join(origin);
    else { this.x = home[0] - 800; this.y = 600 - home[1]; }
  }
  /** An seinen gemalten Platz am Elternteil */
  get spot(): { x: number; y: number; z: number } { const o = this.origin!; return { x: this.home[0] - o.home[0], y: o.home[1] - this.home[1], z: this.deep }; }
  /** Blickrichtung auf dem Schirm: -1 links, 1 rechts */
  get dir(): number { return Math.cos(this.ry) < 0 ? -this.faces : this.faces; }
  join(p: Thing): void { this.parent = p; p.g.add(this.g); if (p === this.origin) { Object.assign(this, this.spot); this.r = this.ry = 0; this.s = 1; } this.mode = "rest"; this.slim = 1; }
  get root(): Thing { return this.parent ? this.parent.root : this; }
  /** Schubs: schwingt und federt nach */
  sway(v: number): void { this.rv += v; }
  plop(v: number): void { this.sqv += v; }

  /** f: 0 = flach auf dem Blatt, 1 = auf der Bühne */
  show(f: number, dt: number, now: number): void {
    const o = this.g, at = this.parent === this.origin && this.origin ? this.spot : { x: this.home[0] - 800, y: 600 - this.home[1], z: this.flat };
    const m = (a: number, b: number) => a + (b - a) * f, s = m(1, this.s), q = (this.sq + this.stretch) * f;
    this.thin += (this.slim - this.thin) * Math.min(1, dt * 12);
    o.position.set(m(at.x, this.x), m(at.y, this.y + this.lift), m(at.z, this.z));
    o.rotation.set(this.rx * f, this.ry * f, this.r * f * (this.parent ? 1 : Math.cos(this.ry)));
    o.scale.set(s * (1 + q * 0.6) * m(1, this.wx), s * (1 - q) * m(1, this.wy), s * m(1, this.thin) * (this.parent ? 1 : Math.max(0.012, f)));
    o.visible = this.ghost ? !this.hidden && f > 0.5 : !this.hidden || f < 0.5;
    const moved = Math.abs(this.x - this.px) + Math.abs(this.y + this.lift - this.py) + Math.abs(this.r - this.pr) * 120;
    if (moved > 25 * dt) this.lively = now + 0.25;
    this.px = this.x; this.py = this.y + this.lift; this.pr = this.r;
  }
  wobble(i: number): void { for (const w of this.wob) w.value.set(+(i === 0), +(i === 1), +(i === 2)); }
}
