// client/models.ts — alle Figuren und Gebäude. Blickrichtung ist +x, Boden ist y=0, 1 Einheit = 1 Kachel.
import { TorusGeometry as THREE_TORUS } from "three";
import { Model, Part, type Opt } from "./geo";
import type { BuildingType, UnitType } from "../defs";

const SKIN = "#f0c09a", WOOD = "#8a5a34", DARK = "#4c3220", SNOW = "#f7fbff", STEEL = "#b9c4d0", GOLD = "#f4c542", STONE = "#9aa3b2", STONE2 = "#7f8999";
type P3 = [number, number, number];

function person(m: Model, o: { coat: string; coatTeam?: number; hat: "zipfel" | "helm" | "hood" | "crown"; y?: number; legs?: boolean; beard?: boolean }): void {
  const y = o.y ?? 0;
  if (o.legs !== false) {
    m.box(0.13, 0.24, 0.12, DARK, 0, y + 0.12, 0.085, { part: Part.LegL, pivot: [0, y + 0.26, 0.085] });
    m.box(0.13, 0.24, 0.12, DARK, 0, y + 0.12, -0.085, { part: Part.LegR, pivot: [0, y + 0.26, -0.085] });
  }
  m.cyl(0.15, 0.23, 0.42, 8, o.coat, 0, y + 0.42, 0, { team: o.coatTeam ?? 0 });
  m.cyl(0.235, 0.24, 0.06, 8, SNOW, 0, y + 0.23, 0);
  m.cyl(0.2, 0.205, 0.05, 8, DARK, 0, y + 0.4, 0);
  m.cyl(0.15, 0.16, 0.08, 8, "#ffffff", 0, y + 0.62, 0, { team: 1 });
  m.ball(0.17, SKIN, 0.01, y + 0.77, 0);
  m.ball(0.035, "#e59a78", 0.18, y + 0.76, 0);
  for (const z of [-0.06, 0.06]) m.box(0.02, 0.045, 0.03, "#2a1d16", 0.163, y + 0.81, z);
  if (o.beard) m.ball(0.12, "#f3efe8", 0.09, y + 0.69, 0, { s: [0.8, 1, 1] });
  if (o.hat === "zipfel") {
    m.cyl(0.185, 0.19, 0.08, 8, SNOW, -0.005, y + 0.88, 0);
    m.cone(0.165, 0.34, 8, "#ffffff", -0.03, y + 1.06, 0, { team: 1, rot: [0, 0, 0.18] });
    m.ball(0.06, SNOW, -0.075, y + 1.25, 0);
  } else if (o.hat === "helm") {
    m.cyl(0.24, 0.25, 0.035, 9, STEEL, 0, y + 0.87, 0);
    m.ball(0.175, STEEL, 0, y + 0.88, 0, { s: [1, 0.85, 1] });
    m.cone(0.045, 0.16, 5, "#ffffff", 0, y + 1.09, 0, { team: 1 });
  } else if (o.hat === "hood") {
    m.cone(0.215, 0.36, 8, "#ffffff", -0.035, y + 0.94, 0, { team: 0.9, rot: [0, 0, 0.22] });
  } else {
    m.ball(0.185, STEEL, 0, y + 0.86, 0, { s: [1, 1, 1] });
    m.box(0.05, 0.05, 0.2, "#26303c", 0.17, y + 0.82, 0);
    m.box(0.26, 0.17, 0.05, "#ffffff", -0.04, y + 1.08, 0, { team: 1 });
  }
}
function arm(m: Model, side: 1 | -1, y: number, color: string, part: Part, team = 0): P3 {
  const z = side * 0.2, pivot: P3 = [0, y + 0.58, z];
  m.box(0.1, 0.3, 0.1, color, 0, y + 0.45, z, { part, pivot, team });
  m.ball(0.06, SKIN, 0, y + 0.29, z, { part, pivot });
  return pivot;
}

function horse(m: Model, coat: string, mane: string, antlers: boolean): void {
  m.box(0.82, 0.34, 0.32, coat, 0, 0.62, 0);
  m.box(0.6, 0.3, 0.37, "#ffffff", -0.03, 0.58, 0, { team: 1 });
  m.box(0.62, 0.05, 0.39, GOLD, -0.03, 0.43, 0);
  m.box(0.2, 0.42, 0.2, coat, 0.44, 0.87, 0, { rot: [0, 0, -0.5] });
  m.box(0.34, 0.18, 0.19, coat, 0.63, 1.05, 0, { rot: [0, 0, -0.25] });
  m.box(0.1, 0.14, 0.17, mane, 0.78, 1.0, 0);
  m.box(0.08, 0.4, 0.09, mane, 0.35, 0.95, 0, { rot: [0, 0, -0.5] });
  m.box(0.08, 0.34, 0.1, mane, -0.46, 0.58, 0, { rot: [0, 0, -0.35] });
  if (antlers) for (const z of [-1, 1]) {
    m.box(0.035, 0.36, 0.035, "#caa777", 0.5, 1.3, z * 0.12, { rot: [z * 0.45, 0, 0.3] });
    m.box(0.16, 0.03, 0.03, "#caa777", 0.55, 1.36, z * 0.16);
    m.box(0.13, 0.03, 0.03, "#caa777", 0.5, 1.45, z * 0.2);
  }
  if (antlers) m.ball(0.055, "#e23b3b", 0.84, 1.02, 0, { glow: 0.6 });
  for (const [x, z, p] of [[0.3, 0.11, Part.HoofA], [0.3, -0.11, Part.HoofB], [-0.3, 0.11, Part.HoofB], [-0.3, -0.11, Part.HoofA]] as [number, number, Part][]) {
    m.box(0.11, 0.46, 0.11, coat, x, 0.24, z, { part: p, pivot: [x, 0.48, z] });
    m.box(0.13, 0.08, 0.13, mane, x, 0.04, z, { part: p, pivot: [x, 0.48, z] });
  }
}

export function unitModel(t: UnitType): Model {
  const m = new Model();
  switch (t) {
    case "villager": {
      person(m, { coat: "#9c6b40", hat: "zipfel", beard: true });
      const pv = arm(m, -1, 0, "#9c6b40", Part.ArmR);
      arm(m, 1, 0, "#9c6b40", Part.ArmL);
      const tool = (part: Part, head: () => void) => { m.box(0.045, 0.045, 0.045, WOOD, 0.02, 0.29, -0.2, { part, pivot: pv }); m.box(0.5, 0.045, 0.045, WOOD, 0.2, 0.29, -0.2, { part, pivot: pv }); head(); };
      tool(Part.Axe, () => m.box(0.13, 0.2, 0.04, STEEL, 0.4, 0.22, -0.2, { part: Part.Axe, pivot: pv }));
      tool(Part.Pick, () => m.box(0.06, 0.42, 0.05, STEEL, 0.42, 0.29, -0.2, { part: Part.Pick, pivot: pv }));
      tool(Part.Hammer, () => m.box(0.14, 0.22, 0.13, STONE2, 0.4, 0.29, -0.2, { part: Part.Hammer, pivot: pv }));
      m.cyl(0.13, 0.1, 0.14, 7, "#c89352", 0.24, 0.36, 0, { part: Part.Basket });
      const b = (p: Part): Opt => ({ part: p });
      m.cyl(0.15, 0.12, 0.2, 7, "#c89352", -0.27, 0.5, 0, b(Part.CarryFood));
      for (const [x, z] of [[-0.23, 0.05], [-0.31, 0.04], [-0.27, -0.06]]) m.ball(0.075, "#d2213c", x, 0.63, z, b(Part.CarryFood));
      for (let k = 0; k < 3; k++) m.cyl(0.065, 0.065, 0.55, 6, k === 1 ? "#a06a3c" : WOOD, -0.27, 0.48 + (k === 2 ? 0.12 : 0), k === 2 ? 0 : k * 0.14 - 0.07, { part: Part.CarryWood, rot: [Math.PI / 2, 0, 0] });
      m.ball(0.17, "#b98d54", -0.27, 0.5, 0, b(Part.CarryGold));
      for (const [x, z] of [[-0.24, 0.05], [-0.3, -0.05]]) m.rock(0.08, GOLD, x, 0.66, z, { part: Part.CarryGold, glow: 0.25 });
      break;
    }
    case "spear": {
      person(m, { coat: "#ffffff", coatTeam: 0.85, hat: "helm" });
      arm(m, -1, 0, STEEL, Part.Thrust);
      arm(m, 1, 0, STEEL, Part.Body);
      m.cyl(0.024, 0.024, 1.5, 5, WOOD, 0.2, 0.6, -0.24, { part: Part.Thrust, rot: [0, 0, -1.2] });
      m.cone(0.065, 0.2, 5, STEEL, 0.97, 0.9, -0.24, { part: Part.Thrust, rot: [0, 0, -1.2] });
      m.cyl(0.24, 0.24, 0.05, 9, "#ffffff", 0.14, 0.45, 0.25, { rot: [Math.PI / 2, 0, 0.3], team: 1 });
      m.ball(0.075, GOLD, 0.15, 0.45, 0.28);
      break;
    }
    case "archer": {
      person(m, { coat: "#4d6b45", hat: "hood" });
      arm(m, -1, 0, "#4d6b45", Part.ArmL);
      arm(m, 1, 0, "#4d6b45", Part.Body);
      for (let k = -3; k <= 3; k++) m.box(0.035, 0.16, 0.035, WOOD, 0.36 - k * k * 0.022, 0.5 + k * 0.13, 0.2, { rot: [0, 0, k * 0.17] });
      m.box(0.01, 0.8, 0.01, "#f4ecd8", 0.18, 0.5, 0.2);
      m.cyl(0.07, 0.06, 0.34, 6, WOOD, -0.2, 0.56, -0.05, { rot: [0.3, 0, 0.2] });
      for (const z of [-0.03, 0.03]) m.box(0.05, 0.1, 0.03, SNOW, -0.24, 0.78, z - 0.1);
      break;
    }
    case "scout":
      horse(m, "#8b6240", "#5f3f28", true);
      person(m, { coat: "#ffffff", coatTeam: 0.7, hat: "zipfel", y: 0.52, legs: false });
      break;
    case "knight": {
      horse(m, "#efe9df", "#8f8577", false);
      person(m, { coat: STEEL, hat: "crown", y: 0.52, legs: false });
      arm(m, -1, 0.52, STEEL, Part.Thrust);
      m.cyl(0.02, 0.04, 1.6, 6, "#ffffff", 0.5, 0.92, -0.26, { part: Part.Thrust, rot: [0, 0, -1.45], team: 0.7 });
      m.cone(0.05, 0.18, 5, STEEL, 1.38, 1.02, -0.26, { part: Part.Thrust, rot: [0, 0, -1.45] });
      m.box(0.32, 0.36, 0.06, "#ffffff", 0.05, 0.97, 0.27, { team: 1 });
      m.box(0.08, 0.3, 0.07, GOLD, 0.05, 0.97, 0.275);
      break;
    }
    case "catapult": {
      for (const z of [-0.32, 0.32]) {
        m.box(1.3, 0.12, 0.12, WOOD, 0, 0.32, z);
        m.box(0.12, 0.62, 0.1, WOOD, 0.12, 0.65, z);
        m.box(0.6, 0.09, 0.08, DARK, -0.1, 0.6, z, { rot: [0, 0, 0.75] });
        for (const x of [-0.45, 0.45]) {
          m.cyl(0.25, 0.25, 0.1, 10, DARK, x, 0.25, z * 1.35, { rot: [Math.PI / 2, 0, 0] });
          m.cyl(0.08, 0.08, 0.13, 6, STEEL, x, 0.25, z * 1.35, { rot: [Math.PI / 2, 0, 0] });
        }
      }
      m.box(0.12, 0.12, 0.74, DARK, 0.12, 0.95, 0);
      m.box(0.12, 0.12, 0.7, WOOD, -0.55, 0.32, 0).box(0.12, 0.12, 0.7, WOOD, 0.55, 0.32, 0);
      m.box(0.34, 0.24, 0.05, "#ffffff", 0.3, 0.72, 0.38, { team: 1 });
      const pv: P3 = [0.12, 0.72, 0];
      m.box(1.15, 0.09, 0.09, "#a8753f", -0.3, 0.72, 0, { part: Part.Lever, pivot: pv });
      m.cyl(0.2, 0.13, 0.13, 8, WOOD, -0.82, 0.8, 0, { part: Part.Lever, pivot: pv });
      m.ball(0.2, SNOW, -0.82, 0.96, 0, { part: Part.Lever, pivot: pv });
      break;
    }
  }
  return m;
}

function snowman(m: Model, x: number, z: number, s = 1): void {
  m.ball(0.2 * s, SNOW, x, 0.16 * s, z).ball(0.15 * s, SNOW, x, 0.42 * s, z).ball(0.11 * s, SNOW, x, 0.63 * s, z);
  m.cone(0.03 * s, 0.14 * s, 5, "#f07a24", x + 0.15 * s, 0.63 * s, z, { rot: [0, 0, -1.57] });
  m.cyl(0.13 * s, 0.13 * s, 0.05 * s, 7, "#ffffff", x, 0.53 * s, z, { team: 1 });
  m.cyl(0.09 * s, 0.1 * s, 0.14 * s, 7, "#26221f", x, 0.77 * s, z).cyl(0.15 * s, 0.15 * s, 0.025 * s, 8, "#26221f", x, 0.71 * s, z);
}
function crate(m: Model, x: number, y: number, z: number, s: number): void {
  m.box(s, s, s, "#a8753f", x, y + s / 2, z).box(s * 1.04, s * 0.16, s * 1.04, WOOD, x, y + s * 0.9, z).box(s * 1.04, s * 0.16, s * 1.04, WOOD, x, y + s * 0.1, z);
}
function logs(m: Model, x: number, z: number, len: number): void {
  for (const [y, dz] of [[0.09, -0.17], [0.09, 0], [0.09, 0.17], [0.24, -0.085], [0.24, 0.085], [0.38, 0]]) {
    m.cyl(0.085, 0.085, len, 6, WOOD, x, y, z + dz, { rot: [0, 0, Math.PI / 2] });
    m.cyl(0.06, 0.06, len + 0.02, 6, "#d9ad74", x, y, z + dz, { rot: [0, 0, Math.PI / 2] });
  }
}
function lights(m: Model, x0: number, x1: number, y: number, z: number, n: number, axis: "x" | "z" = "x"): void {
  const cols = ["#ff5a4d", "#ffd05a", "#5ad07a", "#5aa8ff"];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = x0 + (x1 - x0) * t, sag = Math.sin(t * Math.PI) * 0.1;
    m.ball(0.045, cols[i % 4], axis === "x" ? a : z, y - sag, axis === "x" ? z : a, { glow: 1 });
  }
}
function base(m: Model, w: number, d: number, color = STONE2): void { m.box(w, 0.9, d, color, 0, -0.35, 0, { jitter: 0.15 }); }

/** Modellmitte = Gebäudemitte. lvl = Zeitalter 1..3 */
export function buildingModel(t: BuildingType, lvl = 1): Model {
  const m = new Model();
  const wall = lvl === 1 ? "#d8b88c" : lvl === 2 ? "#efe3cf" : "#f3ead9";
  const low = lvl === 1 ? "#a37a52" : lvl === 2 ? STONE : "#b9bfca";
  switch (t) {
    case "tc": {
      base(m, 3.7, 3.7, "#8a93a3");
      m.box(3.0, 0.7, 2.2, low, 0, 0.45, 0, { jitter: 0.08 });
      m.walls(2.9, 0.75, 2.1, wall, 0, 0.8, 0);
      m.roof(3.3, 2.7, 1.35, "#ffffff", 0, 1.55, 0);
      m.box(0.95, 2.3, 0.95, low, 1.05, 1.2, 1.05, { jitter: 0.08 });
      m.walls(0.92, 0.55, 0.92, wall, 1.05, 2.3, 1.05);
      m.cone(0.86, 1.25, 4, "#ffffff", 1.05, 3.46, 1.05, { team: 1, rot: [0, Math.PI / 4, 0] });
      m.cone(0.58, 0.88, 4, SNOW, 1.05, 3.72, 1.05, { rot: [0, Math.PI / 4, 0] });
      m.cyl(0.28, 0.28, 0.04, 12, "#fff3cf", 1.53, 2.58, 1.05, { rot: [0, 0, Math.PI / 2], glow: 0.7 });
      m.cyl(0.28, 0.28, 0.04, 12, "#fff3cf", 1.05, 2.58, 1.53, { rot: [Math.PI / 2, 0, 0], glow: 0.7 });
      m.flag(1.05, 4.0, 1.05, 0.7, 1.4);
      m.box(0.06, 0.8, 0.6, DARK, 1.52, 0.5, -0.15).box(0.7, 0.8, 0.06, DARK, -0.1, 0.5, 1.12);
      for (const x of [-1.05, 0.45]) m.window(x, 1.25, 1.07, "z", 0.24);
      for (const z of [-0.75, -0.15]) m.window(1.47, 1.25, z, "x", 0.24);
      m.box(0.36, 1.0, 0.36, STONE2, -1.0, 2.5, -0.35).box(0.42, 0.1, 0.42, SNOW, -1.0, 3.02, -0.35);
      lights(m, -1.5, 0.5, 1.5, 1.36, 9);
      if (lvl >= 2) {
        m.box(1.1, 1.1, 1.0, low, -1.15, 0.6, 1.2, { jitter: 0.08 }).roof(1.2, 1.25, 0.8, "#ffffff", -1.15, 1.15, 1.2, 1);
        m.window(-1.15, 0.75, 1.72, "z", 0.26);
        for (const z of [-1, 1]) m.flag(1.65, 0.1, z * 1.6, 1.3);
      }
      if (lvl >= 3) {
        m.box(0.7, 2.6, 0.7, low, -1.25, 1.3, -1.2, { jitter: 0.08 }).cone(0.66, 1.1, 4, "#ffffff", -1.25, 3.15, -1.2, { team: 1, rot: [0, Math.PI / 4, 0] }).cone(0.42, 0.74, 4, SNOW, -1.25, 3.37, -1.2, { rot: [0, Math.PI / 4, 0] });
        m.ball(0.14, GOLD, -1.25, 3.8, -1.2, { glow: 0.3 });
        for (const x of [-1.5, 1.5]) m.ball(0.13, GOLD, x, 2.95, 0, { glow: 0.3 });
        lights(m, -1.6, 0.4, 1.4, 1.5, 9, "z");
      }
      break;
    }
    case "house":
      base(m, 1.6, 1.5);
      m.box(1.35, 0.25, 1.15, low, 0, 0.2, 0);
      m.walls(1.3, 0.62, 1.1, wall, 0, 0.3, 0);
      m.roof(1.55, 1.5, 0.95, "#ffffff", 0, 0.92, 0);
      m.box(0.24, 0.7, 0.24, STONE2, -0.35, 1.6, 0.18).box(0.3, 0.08, 0.3, SNOW, -0.35, 1.97, 0.18);
      m.box(0.3, 0.5, 0.05, DARK, 0.3, 0.45, 0.57).window(-0.25, 0.62, 0.57, "z").window(0.67, 0.62, 0, "x", 0.24);
      m.add(new THREE_TORUS(0.09, 0.035, 5, 9), "#2f7a48", 0.3, 0.6, 0.61).ball(0.03, "#e23b3b", 0.3, 0.52, 0.64);
      if (lvl >= 2) m.walls(0.55, 0.4, 0.5, wall, 0.2, 0.95, 0.42).roof(0.62, 0.7, 0.4, "#ffffff", 0.2, 1.35, 0.42, 1).window(0.2, 1.17, 0.69, "z", 0.17);
      if (lvl >= 3) { lights(m, -0.7, 0.7, 0.98, 0.78, 6); m.ball(0.07, GOLD, 0.77, 1.9, 0, { glow: 0.3 }); }
      break;
    case "depot":
      base(m, 1.8, 1.8, "#8b6a48");
      for (const x of [-0.7, 0.7]) for (const z of [-0.6, 0.6]) m.box(0.12, 1.0, 0.12, WOOD, x, 0.6, z);
      m.roof(1.8, 1.7, 0.7, "#ffffff", 0, 1.1, 0);
      logs(m, -0.35, -0.3, 0.8);
      m.box(0, 0, 0, WOOD, 0, 0, 0);
      crate(m, 0.4, 0.1, -0.4, 0.38); crate(m, 0.45, 0.1, 0.1, 0.32); crate(m, 0.42, 0.48, -0.4, 0.26);
      m.cyl(0.2, 0.17, 0.32, 8, "#b98d54", -0.35, 0.26, 0.5); for (const [x, z] of [[-0.4, 0.45], [-0.28, 0.52], [-0.36, 0.6]]) m.ball(0.09, "#d2213c", x, 0.44, z);
      m.rock(0.16, GOLD, 0.35, 0.22, 0.58, { glow: 0.2 }).rock(0.11, GOLD, 0.6, 0.2, 0.55, { glow: 0.2 });
      m.flag(0.86, 0.9, 0.78, 0.9, 0.8);
      break;
    case "farm":
      m.box(1.94, 0.5, 1.94, "#6d4a30", 0, -0.2, 0);
      for (let r = 0; r < 4; r++) {
        const z = -0.68 + r * 0.45;
        m.box(1.75, 0.09, 0.2, "#8a6040", 0, 0.08, z);
        for (let k = 0; k < 5; k++) m.rock(0.13, r % 2 ? "#4f9a4a" : "#79b843", -0.7 + k * 0.35, 0.19, z, { s: [1, 0.8, 1], rot: [k, r, 0] });
      }
      for (const [x, z] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95], [0, -0.95], [0, 0.95], [-0.95, 0], [0.95, 0]]) m.box(0.08, 0.36, 0.08, WOOD, x, 0.18, z).box(0.1, 0.04, 0.1, SNOW, x, 0.37, z);
      for (const s of [-1, 1]) m.box(1.9, 0.05, 0.04, WOOD, 0, 0.25, s * 0.95).box(0.04, 0.05, 1.9, WOOD, s * 0.95, 0.25, 0);
      snowman(m, -0.72, -0.72, 0.95);
      break;
    case "barracks":
      base(m, 2.8, 2.8);
      m.box(1.3, 0.95, 2.5, low, -0.6, 0.55, 0, { jitter: 0.1 });
      m.roof(2.75, 1.7, 0.95, "#ffffff", -0.6, 1.02, 0, 1);
      m.box(1.2, 0.8, 0.9, low, 0.55, 0.48, -0.8, { jitter: 0.1 }).roof(1.35, 1.2, 0.7, "#ffffff", 0.6, 0.88, -0.8);
      for (const z of [0.2, 0.85]) m.window(0.08, 0.65, z, "x");
      m.box(0.06, 0.55, 0.45, DARK, 1.17, 0.38, -0.8);
      for (let k = 0; k < 3; k++) { m.cyl(0.02, 0.02, 1.0, 5, WOOD, 0.55 + k * 0.17, 0.6, 1.15, { rot: [0.14, 0, 0] }); m.cone(0.05, 0.16, 5, STEEL, 0.55 + k * 0.17, 1.15, 1.23, { rot: [0.14, 0, 0] }); }
      m.box(0.62, 0.05, 0.05, WOOD, 0.72, 0.7, 1.2);
      m.cyl(0.24, 0.24, 0.05, 9, "#ffffff", 0.09, 0.95, 0.52, { rot: [0, 0, Math.PI / 2], team: 1 });
      m.flag(1.2, 0.1, 0.25, 1.9, 1.3);
      if (lvl >= 3) m.flag(-1.2, 1.9, 0, 0.7, 1.2);
      break;
    case "range":
      base(m, 2.8, 2.8, "#8b7a62");
      m.walls(2.4, 0.75, 0.9, wall, 0, 0.1, -0.85).roof(2.65, 1.3, 0.75, "#ffffff", 0, 0.85, -0.85);
      m.window(-0.6, 0.55, -0.38, "z").window(0.6, 0.55, -0.38, "z").box(0.4, 0.58, 0.05, DARK, 0, 0.4, -0.38);
      for (const [x, z] of [[-0.8, 0.75], [0, 0.95], [0.8, 0.75]]) {
        m.box(0.07, 0.8, 0.07, WOOD, x, 0.45, z - 0.1);
        for (const [r, col, d] of [[0.34, SNOW, 0], [0.25, "#d2213c", 0.02], [0.15, SNOW, 0.04], [0.07, "#d2213c", 0.06]] as [number, string, number][]) m.cyl(r, r, 0.06, 12, col, x, 0.75, z + d, { rot: [Math.PI / 2 - 0.15, 0, 0] });
      }
      m.box(0.02, 0.02, 0.4, WOOD, 0.05, 0.8, 1.15).flag(1.2, 0.1, 0.1, 1.7, 1.2);
      break;
    case "stable":
      base(m, 2.8, 2.8, "#8b7a62");
      m.walls(1.5, 0.95, 2.5, "#b0703f", -0.55, 0.1, 0).roof(2.8, 1.95, 1.15, "#ffffff", -0.55, 1.05, 0, 1);
      for (const z of [-0.75, 0.05, 0.85]) m.box(0.06, 0.7, 0.5, DARK, 0.21, 0.45, z).box(0.08, 0.32, 0.5, WOOD, 0.22, 0.26, z);
      for (const z of [-1.2, 0, 1.2]) m.box(0.09, 0.5, 0.09, WOOD, 1.25, 0.33, z);
      m.box(0.05, 0.07, 2.4, WOOD, 1.25, 0.5, 0).box(0.05, 0.07, 2.4, WOOD, 1.25, 0.3, 0).box(1, 0.07, 0.05, WOOD, 0.75, 0.45, 1.25);
      m.cyl(0.26, 0.26, 0.4, 9, "#e3bf62", 0.75, 0.36, -0.85, { rot: [0, 0, 1.57] }).cyl(0.26, 0.26, 0.4, 9, "#d9b257", 0.75, 0.3, 0.6);
      m.flag(1.25, 0.4, -1.2, 1.4, 1.1);
      break;
    case "workshop":
      base(m, 2.8, 2.8, "#80705c");
      m.box(1.9, 1.0, 1.7, low, -0.3, 0.55, -0.4, { jitter: 0.1 }).roof(2.2, 2.2, 1.0, "#ffffff", -0.3, 1.05, -0.4);
      m.box(0.9, 0.8, 0.06, DARK, -0.3, 0.5, 0.47).window(0.67, 0.6, -0.4, "x", 0.3);
      m.cyl(0.55, 0.55, 0.12, 12, WOOD, 0.95, 0.62, 0.95, { rot: [1.35, 0, 0] }).cyl(0.4, 0.4, 0.14, 12, "#80705c", 0.95, 0.62, 0.95, { rot: [1.35, 0, 0] }).box(1.0, 0.09, 0.1, WOOD, 0.95, 0.62, 0.96).box(0.09, 1.0, 0.1, WOOD, 0.95, 0.62, 0.96);
      for (const [x, y, z] of [[-1.0, 0.28, 0.95], [-0.65, 0.28, 1.05], [-0.82, 0.28, 0.65], [-0.82, 0.55, 0.88]]) m.ball(0.21, SNOW, x, y, z);
      m.box(0.3, 1.1, 0.3, "#a3543f", -0.9, 1.9, -0.7).box(0.36, 0.08, 0.36, SNOW, -0.9, 2.47, -0.7);
      m.flag(1.2, 0.1, -1.2, 1.9, 1.2);
      break;
    case "smithy":
      base(m, 1.8, 1.8);
      m.box(1.0, 0.75, 1.5, low, -0.35, 0.45, 0, { jitter: 0.12 }).roof(1.75, 1.35, 0.75, "#ffffff", -0.35, 0.83, 0, 1);
      m.box(0.42, 1.8, 0.42, "#a3543f", -0.45, 1.0, -0.5, { jitter: 0.15 }).box(0.5, 0.09, 0.5, SNOW, -0.45, 1.93, -0.5);
      m.box(0.06, 0.38, 0.5, "#ff8a2a", 0.17, 0.35, -0.3, { glow: 1.3 }).box(0.1, 0.1, 0.62, STONE2, 0.18, 0.6, -0.3);
      m.box(0.2, 0.26, 0.2, WOOD, 0.58, 0.22, 0.25).box(0.42, 0.13, 0.17, "#4d5661", 0.6, 0.41, 0.25);
      m.window(0.17, 0.55, 0.42, "x").flag(0.75, 0.1, -0.75, 1.2, 0.8);
      break;
    case "tower":
      m.cyl(0.48, 0.56, 2.3, 9, STONE, 0, 1.0, 0, { jitter: 0.14 });
      m.cyl(0.62, 0.48, 0.3, 9, STONE2, 0, 2.2, 0).cyl(0.62, 0.62, 0.1, 9, STONE, 0, 2.4, 0);
      for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; m.box(0.2, 0.22, 0.16, STONE, Math.cos(a) * 0.54, 2.55, Math.sin(a) * 0.54, { rot: [0, -a + 1.57, 0] }).box(0.22, 0.06, 0.18, SNOW, Math.cos(a) * 0.54, 2.69, Math.sin(a) * 0.54, { rot: [0, -a + 1.57, 0] }); }
      m.window(0.47, 1.5, 0.05, "x", 0.16).window(0.05, 1.2, 0.5, "z", 0.16);
      m.box(0.34, 0.8, 0.04, "#ffffff", 0.12, 1.75, 0.56, { team: 1 }).flag(0, 2.4, 0, 1.0, 1.3);
      break;
    case "wonder": {
      base(m, 3.6, 3.6, "#a9b0bd");
      m.cyl(1.55, 1.7, 0.25, 12, "#c9cfda", 0, 0.2, 0).cyl(0.3, 0.36, 1.1, 8, WOOD, 0, 0.8, 0);
      const cols = ["#e23b3b", "#f4c542", "#4aa3ff", "#ffffff", "#ff8fc0"];
      for (let k = 0; k < 5; k++) {
        const y = 1.7 + k * 0.98, r = 1.75 - k * 0.31;
        m.cone(r, 1.6, 11, k % 2 ? "#23653f" : "#1d5636", 0, y, 0, { jitter: 0.18 }).cone(r * 0.62, 1.02, 11, SNOW, 0, y + 0.34, 0);
        const n = 11 - k * 1.5 | 0;
        for (let j = 0; j < n; j++) {
          const a = (j / n) * 6.283 + k * 0.5;
          m.ball(0.12, cols[(j + k) % 5], Math.cos(a) * r * 0.96, y - 0.76, Math.sin(a) * r * 0.96, { glow: 0.85 });
        }
      }
      for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + 1.57; m.cone(0.16, 0.6, 4, GOLD, 0, 6.85 + Math.sin(a) * 0.26, Math.cos(a) * -0.26, { rot: [a - 1.57, 0, 0], glow: 1.2 }); }
      m.ball(0.2, GOLD, 0, 6.85, 0, { glow: 1.3 });
      for (const [x, z, s, col] of [[1.25, 1.1, 0.46, "#d2213c"], [0.7, 1.45, 0.34, "#2f6fe0"], [1.5, 0.45, 0.32, "#f4c542"], [-1.3, 1.15, 0.42, "#2f8a55"], [1.2, -1.2, 0.4, "#8b45c9"]] as [number, number, number, string][]) present(m, x, 0.32, z, s, col);
      break;
    }
  }
  return m;
}


function present(m: Model, x: number, y: number, z: number, s: number, col: string): void {
  m.box(s, s * 0.8, s, col, x, y + s * 0.4, z).box(s * 1.08, s * 0.18, s * 1.08, col, x, y + s * 0.78, z);
  m.box(s * 0.2, s * 0.9, s * 1.1, "#fff3cf", x, y + s * 0.45, z).box(s * 1.1, s * 0.9, s * 0.2, "#fff3cf", x, y + s * 0.45, z);
  for (const d of [-1, 1]) m.ball(s * 0.17, "#fff3cf", x + d * s * 0.16, y + s * 1.0, z, { s: [1.2, 0.8, 0.6] });
}
export const giftModel = (): Model => { const m = new Model(); present(m, 0, 0, 0, 0.75, "#e0283f"); return m; };

export function treeModel(v: number): Model {
  const m = new Model();
  const g = ["#2c6b47", "#357a4c", "#24593f"][v], tiers = v === 1 ? 2 : 3;
  m.cyl(0.07, 0.1, 0.4, 5, DARK, 0, 0.15, 0);
  for (let k = 0; k < tiers; k++) {
    const y = 0.68 + k * 0.42, r = 0.56 - k * (v === 1 ? 0.16 : 0.13);
    m.cone(r, 0.76, 7, g, 0, y, 0, { rot: [0, k * 0.7 + v, 0], jitter: 0.22 });
    m.cone(r * 0.7, 0.54, 7, SNOW, 0, y + 0.135, 0, { rot: [0, k * 0.7 + v + 0.2, 0.03] });
  }
  return m;
}
export function bushModel(): Model {
  const m = new Model();
  for (const [x, y, z, r] of [[0, 0.24, 0, 0.36], [0.24, 0.18, 0.12, 0.25], [-0.2, 0.18, -0.16, 0.26]]) m.rock(r, "#3f8a4a", x, y, z, { jitter: 0.25 });
  m.rock(0.22, SNOW, -0.03, 0.46, -0.03, { s: [1.3, 0.5, 1.2] });
  for (let k = 0; k < 12; k++) { const a = k * 2.4, h = 0.14 + (k % 4) * 0.1; m.ball(0.065, "#e0183a", Math.cos(a) * (0.42 - h * 0.25), h, Math.sin(a) * (0.42 - h * 0.25), { glow: 0.15 }); }
  return m;
}
export function mineModel(): Model {
  const m = new Model();
  m.rock(0.44, "#77808f", 0, 0.18, 0, { s: [1, 0.85, 1], jitter: 0.2 }).rock(0.28, "#8b94a3", 0.26, 0.14, 0.2, { jitter: 0.2 });
  for (const [x, y, z, r] of [[0.1, 0.48, 0.1, 0.17], [0.32, 0.3, -0.12, 0.13], [-0.24, 0.36, 0.2, 0.14], [0.12, 0.24, 0.4, 0.12], [-0.2, 0.42, -0.2, 0.12]]) m.rock(r, "#ffcf3d", x, y, z, { glow: 0.28 });
  m.rock(0.2, SNOW, -0.1, 0.52, -0.02, { s: [1.1, 0.35, 1] });
  return m;
}
export function scaffoldModel(): Model {
  // Einheitswürfel, wird auf Gebäudegröße skaliert
  const m = new Model();
  for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) m.box(0.03, 1, 0.03, "#b98d54", x, 0.5, z);
  for (const y of [0.35, 0.75]) for (const s of [-0.5, 0.5]) m.box(1, 0.02, 0.03, "#a8753f", 0, y, s).box(0.03, 0.02, 1, "#a8753f", s, y, 0);
  for (const s of [-0.5, 0.5]) m.box(1.05, 0.018, 0.02, "#a8753f", 0, 0.5, s, { rot: [0, 0, 0.4] });
  return m;
}
export function arrowModel(): Model { return new Model().box(0.62, 0.03, 0.03, "#7a4f2c", 0, 0, 0).cone(0.045, 0.12, 4, STEEL, 0.35, 0, 0, { rot: [0, 0, -1.57] }).box(0.14, 0.09, 0.02, SNOW, -0.27, 0, 0); }
export function snowballModel(): Model { return new Model().ball(0.26, SNOW, 0, 0, 0); }
export function sleighModel(): Model {
  const m = new Model();
  m.box(1.5, 0.45, 0.85, "#c22338", -1.1, 0.5, 0).box(0.25, 0.75, 0.85, "#c22338", -1.8, 0.8, 0).box(0.2, 0.3, 0.85, "#c22338", -0.35, 0.8, 0, { rot: [0, 0, -0.4] });
  m.box(1.6, 0.06, 0.92, GOLD, -1.1, 0.74, 0);
  for (const z of [-0.36, 0.36]) m.box(2.0, 0.06, 0.07, GOLD, -1.0, 0.1, z).box(0.06, 0.24, 0.05, GOLD, -0.6, 0.2, z).box(0.06, 0.24, 0.05, GOLD, -1.6, 0.2, z);
  present(m, -1.55, 0.72, 0.18, 0.4, "#2f8a55"); present(m, -1.5, 0.72, -0.2, 0.36, "#2f6fe0"); m.ball(0.34, "#8f6238", -1.7, 1.15, 0);
  m.cyl(0.18, 0.28, 0.5, 8, "#d3263b", -0.85, 1.0, 0).ball(0.18, SKIN, -0.83, 1.36, 0).ball(0.17, SNOW, -0.75, 1.25, 0).cone(0.18, 0.38, 8, "#d3263b", -0.88, 1.62, 0, { rot: [0, 0, 0.3] }).cyl(0.2, 0.2, 0.07, 8, SNOW, -0.84, 1.45, 0).ball(0.07, SNOW, -0.98, 1.8, 0);
  for (const [x, z] of [[0.8, 0.28], [0.8, -0.28], [2.0, 0.28], [2.0, -0.28]] as [number, number][]) {
    m.box(0.72, 0.28, 0.24, "#8b6240", x, 0.75, z).box(0.16, 0.36, 0.15, "#8b6240", x + 0.38, 0.98, z, { rot: [0, 0, -0.5] }).box(0.28, 0.15, 0.15, "#8b6240", x + 0.54, 1.12, z);
    m.box(0.1, 0.3, 0.26, "#d3263b", x + 0.12, 0.75, z);
    for (const s of [-1, 1]) m.box(0.03, 0.32, 0.03, "#caa777", x + 0.45, 1.34, z + s * 0.09, { rot: [s * 0.4, 0, 0.3] });
    m.box(0.09, 0.36, 0.09, "#8b6240", x + 0.32, 0.5, z, { rot: [0, 0, 0.9] }).box(0.09, 0.36, 0.09, "#8b6240", x - 0.32, 0.5, z, { rot: [0, 0, -0.8] });
  }
  m.ball(0.07, "#ff3b3b", 2.72, 1.13, 0.28, { glow: 1.4 });
  for (const z of [-0.12, 0.12]) m.box(2.6, 0.02, 0.02, DARK, 0.9, 0.85, z);
  return m;
}
export const BUILDING_HEIGHT: Record<BuildingType, number> = { tc: 4.8, house: 2.1, depot: 2, farm: 0.9, barracks: 2.2, range: 1.9, stable: 2.3, workshop: 2.6, smithy: 2.1, tower: 3.3, wonder: 7.4 };
