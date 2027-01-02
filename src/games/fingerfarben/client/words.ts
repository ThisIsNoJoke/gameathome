// client/words.ts — Sprache der iPad-App: Deutsch auf deutschen Geräten, sonst Englisch. Im Browser bleibt alles deutsch.
import type { SheetId } from "../shared";
import { each } from "./more";
import { app } from "./native";

export const german = !app || navigator.language.toLowerCase().startsWith("de");
export const say = (de: string, en: string): string => german ? de : en;
/** Name der App. Der englische ist noch ein Arbeitstitel; er steht auch in ios/Fingerfarben/en.lproj/InfoPlist.strings */
export const NAME = say("Fingerfarben", "Finger Paint Pals");

const TEXTURES_EN = ["Smooth", "Crayon", "Glitter", "Dots", "Stripes", "Stars", "Hearts", "Plaid", "Waves", "Fur", "Bricks", "Scales"];
export const texture = (i: number, de: string) => say(de, TEXTURES_EN[i]);
const SHEETS_EN: Record<SheetId, string> = {
  leer: "Blank page", "leer-2": "Second blank page", bagger: "Excavator", radlader: "Wheel loader", kipper: "Dump truck", mischer: "Cement mixer", kran: "Crane", walze: "Road roller", traktor: "Tractor",
  feuerwehr: "Fire truck", zug: "Steam train", flugzeug: "Airplane", rennwagen: "Race car", rennen: "Car race", polizei: "Police car", krankenwagen: "Ambulance", bus: "Bus", motorrad: "Motorcycle",
  monstertruck: "Monster truck", muellauto: "Garbage truck", gueterzug: "Freight train", hubschrauber: "Helicopter", schildkroete: "Turtle", pinguin: "Penguin", eule: "Owl", roboter: "Robot",
  marienkaefer: "Ladybug", krake: "Octopus", fisch: "Fish", schmetterling: "Butterfly", katze: "Cat", dino: "Dinosaur", haus: "House", auto: "Car", rakete: "Rocket", boot: "Sailboat", blume: "Flower",
  eis: "Ice cream", schneemann: "Snowman", formen: "Shapes",
  ...each((p) => p.en),
};
export const sheetName = (id: SheetId, de: string) => say(de, SHEETS_EN[id]);
