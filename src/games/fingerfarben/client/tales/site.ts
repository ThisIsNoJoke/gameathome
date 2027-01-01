// client/tales/site.ts — Geschichten von der Baustelle, vom Hof und von der Müllabfuhr
import type { SheetId } from "../../shared";
import type { Show } from "../shows";
import { ball, bale, barn, barrier, beast, bridge, chest, cone, crate, digging, during, ease, fence, flower, G, gift, house, kid, lerp, lifted, make, max, min, on, person, pond, river, rnd, rock, sign, sin, solid, station, tale, thing, tree, type Play, type Setup, type Tell } from "./kit";

const site = (star: number): Setup => ({ star, wheels: true });
const worker = (c = 0xff8a1f) => person(c, { hat: "helmet", hatColor: 0xffd21f });
const heap = (c: number, w = 120, h = 80) => make([[G.ball, c, 0, 0, 0, w, h, w * 0.7], [G.ball, c, w * 0.6, -4, 0, w * 0.55, h * 0.6, w * 0.5], [G.ball, c, -w * 0.6, -4, 0, w * 0.6, h * 0.55, w * 0.5]]);
/** Etwas wächst oder schrumpft über die Zeit */
const grow = (s: Play, o: ReturnType<typeof make>, x: number, z: number, f: (t: number) => number, y = 0, flat = false) => { s.root.add(o); s.each((t, k) => { const v = max(1e-4, k * f(t)); o.position.set(x, y, z); o.scale.set(flat ? k : v, v, flat ? k : v); }); return o; };
const field = (x: number, z: number, n: number, c: number): [number, number][] => Array.from({ length: n }, (_, i) => [x + (i % 8) * 75, z + Math.floor(i / 8) * 80]);
const T = (at: Setup) => (name: string, long: number, tell: Tell): Show => tale(at, name, long, tell);
const bag = T(site(1)), rad = T(site(2)), kip = T(site(2)), mix = T(site(2)), wal = T(site(2)), tra = T(site(1)), mue = T(site(2));
const crane = T({ star: 2, floor: -430, unit: 1.25 });

export const SITE: Partial<Record<SheetId, Show[]>> = {
  bagger: [
    bag("Ein Teich für die Enten", 16, (s) => {
      s.drive([[1, -260, 0], [16, -260, 0]], { job: digging(1.2, 13.2), yaw: 0.15 });
      const hole = grow(s, pond(190), 270, 10, (t) => on(t, 3, 12)); hole.position.y = 0;
      for (const a of [2.8, 8.8]) s.burst([270, 40, 40], a, "dirt", 24, 430, 18);
      s.jet([270, 620, 0], [270, 20, 0], 10, 13, "drop", 12, 0);
      const mum = s.put(beast("duck"), [[11, 1000, 120], [13.6, 330, 40, 8]], { s: 1.5, face: -1 });
      for (let i = 0; i < 3; i++) s.put(beast("duck"), [[11.4 + i * 0.3, 1050 + i * 60, 130], [14 + i * 0.3, 400 + i * 50, 60, 8]], { s: 0.8, face: -1 });
      s.say(mum, "?", 11.4, 12.8); s.say(mum, "heart", 13.8, 16); s.burst([330, 30, 60], 13.6, "drop", 20, 300, 12);
    }),
    bag("Der Hund sucht seinen Knochen", 15, (s) => {
      s.drive([[4, home, 0], [6, -250, 0], [15, -250, 0]], { job: digging(6, 12), yaw: 0.12 });
      const dog = s.put(beast("dog"), [[0, 900, 80], [2, 330, 90], [3, 230, 90], [4, 380, 90], [6, 560, 60], [11, 560, 60], [12.2, 330, 90], [15, 330, 90]], { s: 1.3, face: -1 });
      const bone = make([[G.cyl, 0xfffaf0, 0, 0, 0, 9, 80, 9, 0, 0, Math.PI / 2], ...[[-40, 9], [-40, -9], [40, 9], [40, -9]].map(([x, y]): [typeof G.ball, number, number, number] => [G.ball, 0xfffaf0, x, y])].map((q) => q.length === 4 ? [...q, 0, 13] : q) as Parameters<typeof make>[0]);
      s.put(bone, [[9.3, 260, 60, 20], [10, 260, 60, 360], [10.7, 270, 60, 300], [11.6, 290, 90, 20], [12.4, 385, 100, 60], [15, 385, 100, 60]], { tilt: (t) => t < 11.5 ? t * 7 : 0, hard: false });
      s.say(dog, "?", 1.5, 4); s.say(dog, "sad", 4.4, 6.5); s.say(dog, "heart", 12.6, 15); s.burst([260, 30, 40], 8.6, "dirt", 26, 460, 18); s.burst([260, 380, 60], 9.9, "star");
    }),
    bag("Ein Baum wird gepflanzt", 16, (s) => {
      s.drive([[1, -250, 0], [8, -250, 0], [10, -600, 60], [16, -600, 60]], { job: digging(1, 7), yaw: 0.12, back: [[8, 10.4]] });
      grow(s, heap(0x6f4527, 90, 14), 260, 20, (t) => on(t, 3, 4.5) * (1 - on(t, 11, 12))); s.burst([260, 30, 40], 2.6, "dirt");
      const man = s.put(worker(), [[6, 1000, 60], [9.6, 420, 50], [16, 420, 50]], { face: -1 });
      s.put(tree(90), [[6, 960, 60, 40], [9.6, 370, 50, 40], [10.3, 260, 30, 0], [16, 260, 30]], { gone: 13, hard: true });
      grow(s, tree(330, 0xe5322d), 260, 28, (t) => 0.27 + 0.73 * on(t, 13, 14.6)).visible = true; s.each((t) => { const o = s.root.children.at(-1); void o; });
      s.jet((t) => [man.position.x - 20, 90, 60 + 0 * t], [270, 20, 40], 10.8, 12.8, "drop", 9, 70); s.burst([260, 260, 40], 14.2, "leaf"); s.cheer(man, 14, 16);
      s.put(beast("bird"), [[13.6, -900, 0, 700], [15.2, 230, 60, 330], [16, 230, 60, 330]], { s: 1.4 });
    }),
    bag("Der Igel zieht um", 14, (s) => {
      s.drive([[2.4, -170, 0], [4, -170, 0], [10, -170, 0], [11, -100, 0], [14, -100, 0]], { job: (t) => t < 5 ? 0 : t < 7 ? (t - 5) : t < 9 ? 2.8 : 0, yaw: 0.1 });
      const pig = s.put(beast("hedgehog"), [[0, 330, 60], [6, 330, 60], [9, 330, 60], [13, 590, 60]], { s: 1.7, gone: 12.8, face: -1 });
      s.put(heap(0xc97b2f, 110, 60), [[0, 340, 0]], {}); s.say(pig, "!", 2.2, 4.4); s.burst([340, 40, 40], 2.6, "leaf");
      const man = s.put(worker(0x2f7de0), [[4, -900, 160], [6.4, 160, 170], [9, 190, 150], [12.4, 440, 150]]); s.say(man, "heart", 6.6, 8.6);
      s.put(make([[G.ball, 0xb5651d, 0, 20, 0, 110, 90, 80], [G.ball, 0x3a2415, -40, 26, 60, 40, 42, 22]]), [[8, 590, -10]], {}); s.say([610, 170, 40], "home", 9.6, 13.5);
      s.each((t) => { if (t > 12.4) pig.position.y = 0; });
    }),
  ],
  radlader: [
    rad("Steine auf der Straße", 15, (s) => {
      s.drive([[1, home2(s), 0], [3.4, 40, 0], [5, 40, 0], [7.4, 320, -520], [9, 320, -520], [12, 800, -200], [15, 1500, 0]], { job: lifted([3.6, 8.4]) });
      for (const [i, x] of [370, 460, 540].entries()) s.put(rock(0.75 + i * 0.12), [[0, x, i * 40 - 40]], { gone: 3.7 });
      s.burst([400, 30, 30], 3.7, "dirt", 24, 380, 16, 0x8d8f96); s.carry(rock(0.8), 270, 200, 3.8, 9, { s: 1 });
      s.put(heap(0x8d8f96, 130, 90), [[9, 620, -640]], {}); s.puff([620, 20, -600], 8.8, 9.8, 0xc9c2b8);
      const car = s.put(car1(0x2f7de0), [[0, 1050, 0], [1.5, 760, 0], [9.5, 760, 0], [12, -200, 60], [14, -1500, 60]], { s: 1.2, face: -1 }); s.say(car, "sad", 1.8, 5, 190); s.say(car, "heart", 9.4, 12, 190);
    }),
    rad("Ein Hügel zum Rodeln", 16, (s) => {
      s.drive([[2, -420, 120], [4, 60, 0], [5.4, -260, 40], [7.4, 60, 0], [8.8, -260, 40], [10.4, -560, 120], [16, -560, 120]], { job: lifted([1.8, 4.2], [5.6, 7.6]), back: [[4.2, 5.6], [7.6, 10.6]] });
      grow(s, heap(0xffffff, 260, 230), 470, -60, (t) => 0.25 + 0.4 * on(t, 4, 4.8) + 0.35 * on(t, 7.4, 8.2)); s.puff([400, 60, 0], 3.9, 4.8, 0xffffff); s.puff([400, 100, 0], 7.3, 8.2, 0xffffff);
      s.rain("snow", 0, 16, 90, 9);
      for (let i = 0; i < 3; i++) { const a = 9.4 + i * 1.3, c = kid(i); s.put(c, [[a - 1.2, 1000, -20], [a, 640, -40, 30], [a + 1, 480, 0, 215], [a + 1.5, 470, 40, 215], [a + 2.5, 190 - i * 60, 160, 0], [16, 190 - i * 60, 160]], { face: -1, soft: 0.15 }); s.cheer(c, a + 1.6, 16); }
    }),
    rad("Sand für den Spielplatz", 15, (s) => {
      s.drive([[0.6, home2(s), 0], [3.2, 60, 0], [6, 60, 0], [7.6, -420, 60], [15, -420, 60]], { job: lifted([0.2, 3.4]), back: [[6, 8]] });
      s.put(make([[G.box, 0xb98a5a, 0, 12, 0, 360, 24, 210], [G.box, 0xf3e3bd, 0, 16, 0, 334, 24, 186]]), [[0, 480, 30]]); s.carry(heap(0xf0d28a, 80, 46), 255, 250, 0.4, 3.6, { s: 0.9 });
      s.jet((t) => s.at(270, 230)(t), [460, 30, 30], 3.2, 4.6, "corn", 14, 20, 0xf0d28a); grow(s, heap(0xf0d28a, 130, 90), 480, 10, (t) => on(t, 3.6, 5) * (1 - 0.45 * on(t, 8, 10)));
      const a = s.put(kid(0), [[5.6, 1000, 60], [8, 400, 100]], { face: -1 }), b = s.put(kid(4), [[6, 1050, 60], [8.6, 590, 110]], { face: -1 }); s.say(a, "heart", 8.4, 10.4);
      s.put(castle(), [[10.4, 490, 60]], {}); s.burst([490, 160, 90], 10.5, "star"); s.cheer(a, 10.6, 15); s.cheer(b, 10.6, 15);
    }),
  ],
  kipper: [
    kip("Schluss mit der Pfütze", 14, (s) => {
      const c = s.put(kid(1), [[0, 700, 80], [1.6, 480, 80], [4, 520, 90], [9.6, 520, 90], [12.4, -300, 110], [14, -500, 110]], { face: -1 }); s.put(pond(170, 0x8a6a4a), [[0, 330, 20]], { gone: 6 }); s.say(c, "sad", 1.6, 4);
      s.drive([[1.4, -500, 0], [2.4, -500, 0], [2.9, -520, 0], [4.6, 640, -30], [5, 640, -30], [9, 640, -30], [11, 1500, -30]], { job: lifted([5, 7.6]) });
      s.jet((t) => s.at(-320, 190)(t), [310, 10, 20], 5.7, 7.4, "dirt", 16, 10); grow(s, heap(0xa87445, 170, 26), 320, 10, (t) => on(t, 6, 7.6)); s.puff([320, 20, 20], 6, 7.8, 0xd9c7a0); s.cheer(c, 8, 9.4);
      for (let i = 0; i < 4; i++) s.put(flower([0xf56bb0, 0xffd21f, 0xe5322d, 0x5b3fc4][i], 70), [[10 + i * 0.3, 230 + i * 65, -20, 14]]);
    }),
    kip("Ladung voller Bälle", 14, (s) => {
      const kids = [0, 1, 2].map((i) => s.put(kid(i + 2), [[0.6 + i * 0.3, 1000, 100], [2.8, -700 + i * 110, 120], [14, -700 + i * 110, 120]], { face: 1 }));
      s.drive([[1.5, 260, 0], [3.4, 100, 0], [9.6, 100, 0], [12, 1500, 0]], { job: lifted([3.6, 6.6]), back: [[1.5, 3.8]] });
      s.say(kids[1], "?", 2.6, 3.8);
      for (let i = 0; i < 16; i++) { const a = 4.5 + i * 0.12, x = -330 - 290 * rnd(i), z = 160 * rnd(i, 1) - 30; s.put(ball([0xe5322d, 0xffd21f, 0x2f7de0, 0x23964a, 0xf56bb0][i % 5], 26), [[a, -190, 0, 210], [a + 0.5, -280 - 60 * rnd(i), z / 2, 60], [a + 0.9, x + 60, z, 150 * rnd(i, 3) + 30], [a + 1.4, x, z, 26], [14, x - 60, z, 26]], { roll: 26, soft: 0.1 }); }
      for (const [i, q] of kids.entries()) s.cheer(q, 5.4 + i * 0.2, 14); s.rain("party", 9, 14, 60, 13);
    }),
    kip("Stein für Stein eine Burg", 16, (s) => {
      s.drive([[1.4, 260, 0], [3, 180, 0], [6.4, 180, 0], [8.4, 560, -200], [16, 760, -260]], { job: lifted([3, 5.2]), back: [[1.4, 3.3]] });
      s.jet((t) => s.at(-320, 200)(t), [-220, 20, 40], 3.8, 5.2, "dirt", 26, 10, 0x9a9da5, 26); grow(s, heap(0x9a9da5, 120, 70), -230, 60, (t) => on(t, 4, 5.4) * (1 - on(t, 7.4, 11)));
      const a = s.put(worker(), [[5, -1000, 90], [6.8, -420, 100], [8, -300, 90], [9, -430, 110], [10, -300, 90], [11, -470, 110], [16, -470, 130]]); s.put(worker(0x2f7de0), [[5.4, -1100, 60], [7.2, -80, 130], [8.4, -240, 110], [9.6, -60, 120], [16, -40, 140]]);
      s.each(() => {}); const c = castle(); grow(s, c, -250, 0, (t) => 2.1 * on(t, 7.4, 11.4)); s.puff([-250, 30, 40], 7.4, 11, 0xd9d9d9, 44);
      const king = s.put(person(0x5b3fc4, { hat: "crown", hatColor: 0xffc400 }), [[11.8, -250, 80, 0], [16, -250, 80, 0]], {}); s.say(king, "heart", 12.4, 15.6); s.burst([-250, 380, 60], 11.5, "star", 40, 560, 26); s.cheer(a, 12, 16);
    }),
  ],
  mischer: [
    mix("Eine Rutsche für den Spielplatz", 15, (s) => {
      s.drive([[1.4, 300, 0], [3.2, 180, 0], [7, 180, 0], [9.4, 1500, 0]], { back: [[1.4, 3.5]] });
      s.jet((t) => s.at(-330, 120)(t), [-300, 10, 30], 3.6, 6.6, "drop", 17, 0, 0xb9bec4); grow(s, make([[G.cyl, 0xc3c8ce, 0, 6, 0, 200, 14, 120]]), -330, 20, (t) => on(t, 3.8, 6.6), 0);
      const w = s.put(worker(), [[2.6, -1000, 120], [4.6, -560, 120], [7.2, -480, 130], [15, -620, 140]]);
      s.put(slide(), [[7.8, -330, 20, 10]], { s: 1.25 }); s.burst([-330, 260, 60], 7.9, "star");
      for (let i = 0; i < 3; i++) { const a = 8.8 + i * 1.3, c = kid(i); s.put(c, [[a - 0.9, 700, 90], [a + 0.6, -210, 60, 10], [a + 1.5, -235, 30, 200], [a + 1.8, -300, 30, 205], [a + 2.6, -505, 40, 12], [15, -610 + i * 80, 170, 0]], { face: -1, soft: 0.12 }); s.cheer(c, a + 1.8, a + 2.8); } s.cheer(w, 12, 15);
    }),
    mix("Pfoten im Beton", 14, (s) => {
      s.drive([[1.2, 330, 0], [2.8, 220, 0], [5.4, 220, 0], [6.6, 420, 0], [14, 420, 0]], { back: [[1.2, 3.1]] });
      s.jet((t) => s.at(-330, 120)(t), [-250, 10, 30], 3, 5.4, "drop", 17, 0, 0xb9bec4); grow(s, make([[G.box, 0xc3c8ce, 0, 6, 0, 560, 12, 230]]), -380, 40, (t) => on(t, 3.2, 5.4));
      const cat = s.put(beast("cat"), [[6, 100, 40], [7, -80, 40, 0], [10, -640, 60, 8], [11, -800, 60], [14, -800, 60]], { s: 1.5, face: -1 }), w = s.put(worker(), [[5, -80, 190], [6, -80, 190], [10, -420, 210], [14, -480, 210]], { face: -1 });
      for (let i = 0; i < 11; i++) s.put(paw(), [[7.4 + i * 0.25, -120 - i * 46, 30 + (i % 2) * 34, 13]], { s: 1.2 }); s.say(w, "!", 7.6, 9.4); s.say(cat, "?", 10.6, 12.2); s.say(w, "heart", 11.4, 14);
    }),
    mix("Upps, das ist ja Eis!", 14, (s) => {
      const kids = [0, 1, 2].map((i) => s.put(kid(i), [[0.8 + i * 0.4, -1000, 120], [3.4 + i * 0.3, -620 + i * 105, 150], [14, -620 + i * 105, 150]]));
      s.drive([[1.4, 320, 0], [3, 210, 0], [14, 210, 0]], { back: [[1.4, 3.4]] }); s.put(make([[G.cone, 0xe9b36a, 0, 95, 0, 100, 190, 100, Math.PI], [G.box, 0x8a5a34, 0, 20, 0, 150, 40, 120]]), [[2, -160, 20]]);
      s.jet((t) => s.at(-330, 120)(t), [-150, 200, 30], 3.8, 7.4, "drop", 20, 40, 0xf9a8c9); [0xf56bb0, 0xfff3d0, 0x9bd32c].forEach((c, i) => grow(s, make([[G.ball, c, 0, 0, 0, 105 - i * 20, 78 - i * 10, 95 - i * 20]]), -160, 20, (t) => on(t, 4.4 + i * 0.9, 5.4 + i * 0.9), 215 + i * 85));
      s.say(kids[1], "?", 3.6, 5); s.burst([-160, 420, 40], 7.4, "star"); s.put(ball(0xe5322d, 24), [[7.3, -160, 40, 800], [7.9, -160, 40, 465]], { soft: 0.05 }); for (const q of kids) { s.cheer(q, 7.6, 14); s.say(q, "heart", 8.4, 11); } s.rain("party", 8, 14, 70, 12);
    }),
  ],
  walze: [
    wal("Holperstraße wird glatt", 14, (s) => {
      s.drive([[1, home2(s), 0], [5.6, 560, 0], [6.4, 560, 0], [9, 60, -420], [14, 60, -420]], { h: (t) => t > 1 && t < 5 ? 7 * Math.abs(sin(t * 9)) : 0, back: [[6.4, 9.5]] });
      for (let i = 0; i < 9; i++) { const x = 60 + i * 80; s.put(rock(0.42), [[0, x, (i % 3) * 50 - 30]], { gone: max(1.4, 1 + i * 0.5) }); s.puff([x, 6, 20], 1.4 + i * 0.5, 1.9 + i * 0.5, 0xd9c7a0, 26, 90, 6); }
      grow(s, make([[G.box, 0x50545e, 0, 3, 0, 1700, 6, 240], ...Array.from({ length: 9 }, (_, i): [typeof G.box, number, number, number, number, number, number, number] => [G.box, 0xf4f1e8, -760 + i * 190, 7, 0, 90, 3, 11])]), 0, 40, (t) => on(t, 5.6, 7));
      for (let i = 0; i < 3; i++) { const c = kid(i); s.put(scooter(c, i), [[7.6 + i * 0.7, -1000, 60 + i * 40], [10.4 + i * 0.7, 300, 60 + i * 40], [13, 1200, 60 + i * 40]], { hard: false }); }
    }),
    wal("Pizzateig für die Riesen", 15, (s) => {
      const cook = s.put(person(0xffffff, { hat: "cook" }), [[0, 700, 160], [1.6, 560, 170], [15, 560, 170]], { face: -1 }); grow(s, make([[G.ball, 0xf6e2b3, 0, 0, 0, 120, 100, 110]]), 330, 30, (t) => 1 - on(t, 3, 4.6)); grow(s, make([[G.cyl, 0xf6e2b3, 0, 6, 0, 290, 14, 200]]), 330, 40, (t) => on(t, 3, 5.4));
      s.drive([[1.4, home2(s), 0], [4.4, 430, 0], [6.4, -480, 0], [15, -480, 0]], { back: [[4.4, 6.8]], h: (t) => 22 * during(t, 3, 5.4) }); s.say(cook, "ok", 5.6, 7.4);
      grow(s, make([[G.cyl, 0xd8432f, 0, 12, 0, 255, 8, 172]]), 330, 40, (t) => on(t, 7, 8)); s.jet([330, 640, 40], [330, 20, 40], 8, 9.6, "corn", 12, 0, 0xffe680);
      for (let i = 0; i < 9; i++) s.put(make([[G.cyl, i % 3 ? 0xb8352a : 0x3aa655, 0, 20, 0, i % 3 ? 32 : 18, 8, i % 3 ? 32 : 18]]), [[9 + i * 0.12, 330 + 190 * Math.cos(i * 2.4) * Math.sqrt(i / 9), 40 + 130 * sin(i * 2.4) * Math.sqrt(i / 9), 500], [9.5 + i * 0.12, 330 + 190 * Math.cos(i * 2.4) * Math.sqrt(i / 9), 40 + 130 * sin(i * 2.4) * Math.sqrt(i / 9), 0]], { soft: 0.05 });
      for (let i = 0; i < 4; i++) { const c = kid(i); s.put(c, [[9.6 + i * 0.2, 1000, 0], [12, [40, 200, 620, 460][i], [150, 230, 60, 250][i]]], { face: -1 }); s.say(c, "food", 12.2 + i * 0.2, 14.6); s.cheer(c, 13, 15); }
    }),
    wal("Musik wird platt", 13, (s) => {
      const cans = [0, 1, 2, 3, 4].map((i) => { const x = 40 + i * 120; s.put(make([[G.cyl, [0xe5322d, 0x2f7de0, 0x23964a, 0xffb21f, 0xf56bb0][i], 0, 34, 0, 22, 68, 22], [G.cyl, 0xdfe4ea, 0, 69, 0, 20, 4, 20]]), [[0, x, 40]], { gone: 1.7 + i * 0.75, hard: true }); s.put(make([[G.cyl, [0xe5322d, 0x2f7de0, 0x23964a, 0xffb21f, 0xf56bb0][i], 0, 4, 0, 40, 7, 40], [G.cyl, 0xdfe4ea, 0, 8, 0, 32, 3, 32]]), [[1.8 + i * 0.75, x, 40]]); s.burst([x, 40, 60], 1.8 + i * 0.75, "star", 14, 330, 17); return x; });
      s.drive([[0.8, home2(s), 0], [5.6, 560, 0], [6.2, 560, 0], [8.6, -380, -80], [13, -380, -80]], { back: [[6.2, 9]], h: (t) => cans.reduce((h, _, i) => h + 14 * during(t, 1.6 + i * 0.75, 2.1 + i * 0.75, 0.2), 0) + 12 * Math.abs(sin(t * 6)) * on(t, 9, 9.6) });
      for (let i = 0; i < 4; i++) { const c = kid(i + 1); s.put(c, [[6.6 + i * 0.2, 1000, 120], [8.8 + i * 0.1, 60 + i * 170, 150]], { face: -1, hop: 26, beat: 1.9 }); s.say(c, "note", 9 + i * 0.4, 13); s.cheer(c, 9.4, 13); }
    }),
  ],
  kran: [
    crane("Das Haus bekommt ein Dach", 15, (s) => {
      const m = (t: number) => ({ jib: 0, cart: on(t, 1, 3) - on(t, 5.4, 7.4), drop: 120 * on(t, 3, 4.2) - 220 * on(t, 4.8, 5.8) + 80 * on(t, 7.4, 8.6) - 170 * on(t, 9.6, 10.8) }); s.go([[0, 0, 0], [15, 0, 0]], { s: 0.86, mood: m });
      const roof = make([[G.roof, 0xd8432f, 0, 0, 0, 245, 100, 130]]); s.root.add(roof); s.each((t, k) => { const [x, y] = load(s, m, t, 1), d = on(t, 8.6, 9.2); roof.visible = t > 4.4; roof.position.set(lerp(x, 440, d), lerp(y - 215, -222, d), 70); roof.scale.setScalar(max(1e-4, k * on(t, 4.4, 4.8) * 1.05)); });
      const w = s.put(worker(), [[0, -40, 60], [4.6, -40, 60], [7.4, 170, 60], [15, 170, 60]]); s.say(w, "ok", 4.2, 5.6); s.say(w, "heart", 11, 13); s.burst([440, 230, 120], 9.2, "star"); s.puff([540, 260, 60], 11, 15, 0xffffff, 26, 200, 10, 12);
      const f = [person(0xf56bb0, { dress: true, hair: 0xe8b84a }), person(0x2f7de0), kid(3)]; f.forEach((p, i) => { s.put(p, [[10 + i * 0.3, -900, 60], [13, 60 - i * 110, 90]]); s.cheer(p, 13.2, 15); });
    }),
    crane("Die Katze will nicht herunter", 14, (s) => {
      const m = (t: number) => ({ jib: 0, cart: 0.62 * on(t, 2.6, 5) - 0.3 * on(t, 7.2, 9), drop: 125 * on(t, 7.6, 9.6) - 60 * on(t, 11.4, 13) }); s.go([[0, 0, 0], [14, 0, 0]], { s: 0.86, mood: m }); s.put(tree(300), [[0, 60, -30]]);
      const cat = s.put(beast("cat"), [[0, 60, 60, 330], [14, 60, 60, 330]], { s: 1.25 }), girl = s.put(person(0xf56bb0, { dress: true, hair: 0xe8b84a, big: 0.85 }), [[0.4, 900, 110], [2.4, 420, 120], [14, 420, 120]], { face: -1 });
      s.each((t) => { const [x, y] = load(s, m, t), up = on(t, 5.6, 6.4), off = on(t, 10, 11); cat.position.set(lerp(lerp(60, x, up), 330, off), lerp(lerp(-100, y, up) + 80 * (4 * up * (1 - up)), -430, off) + 70 * 4 * off * (1 - off), lerp(60, 120, off)); cat.rotation.y = 0; });
      s.say(cat, "sad", 1.4, 4.4); s.say(girl, "!", 2.6, 4.4); s.say(cat, "heart", 11.4, 14); s.float(girl, "heart", 11.2, 14); s.cheer(girl, 10.8, 14);
    }),
    crane("Kran-Karussell", 14, (s) => {
      const turn = (t: number) => { const a = 2 * Math.PI * 2 * ease((t - 4.8) / 5.4); return Math.atan2(sin(a), Math.cos(a)); }, m = (t: number) => ({ cart: 0.2, jib: turn(t), drop: 120 * on(t, 2, 3.4) - 200 * on(t, 4, 5) + 200 * on(t, 10.2, 11.2) }); s.go([[0, 0, 0], [14, 0, 0]], { s: 0.86, mood: m });
      [0, 1, 2].forEach((i) => { const c = s.put(kid(i), [[0.4 + i * 0.3, -900, 60], [2.8 + i * 0.2, 60 + i * 80, 90], [3.6, 200 + i * 50, 80, 30]], { gone: 3.6 }); s.say(c, "!", 2.2, 3.4); const q = kid(i); s.root.add(q); s.each((t, k) => { const [x, y] = load(s, m, t), a = turn(t), r = x - s.hero.position.x + (i - 1) * 58; q.visible = t > 3.7 && t < 11.5; q.position.set(s.hero.position.x + r * Math.cos(a), y, -r * sin(a)); q.rotation.y = a; q.scale.setScalar(k * 1.15); (q.userData.arms ?? []).forEach((w) => { w.rotation.z = Math.PI - 0.3 + 0.35 * sin(t * 12); }); }); s.put(kid(i), [[11.5, 300 + i * 70, 100, 40], [12.2, 260 + i * 120, 120, 0], [14, 260 + i * 120, 120]], { hop: 30, beat: 2 }); });
      s.rain("party", 5, 12, 60, 11); s.rain("star", 11.4, 14, 24, 14);
    }),
  ],
  traktor: [
    tra("Vom Korn zum Brot", 18, (s) => {
      const spots = field(-560, -120, 32, 0); s.drive([[0.5, home1(s), 60], [1.6, 700, 60], [3, 760, -160], [6.6, -760, -160], [8, -1300, 0], [10, -900, 60], [11.6, -460, 60], [18, -460, 60]], {});
      spots.forEach(([x, z]) => { const a = 3.2 + (700 - x) / 1500 * 3.7; s.put(make([[G.cyl, 0xd9a93a, 0, 40, 0, 4, 80, 4], [G.ball, 0xffd766, 0, 86, 0, 9, 24, 9], [G.cyl, 0xd9a93a, 16, 36, 6, 4, 72, 4], [G.ball, 0xffd766, 16, 78, 6, 9, 24, 9], [G.cyl, 0xd9a93a, -16, 34, 3, 4, 68, 4], [G.ball, 0xffd766, -16, 74, 3, 9, 24, 9]]), [[0, x, z]], { gone: a, tilt: (t) => 0.08 * sin(t * 2 + x) }); });
      s.jet((t) => s.at(-150, 150)(t), (t) => s.at(-330, 20)(t), 3.2, 6.6, "corn", 9, 60, 0xffd766); [-420, -60, 330].forEach((x, i) => s.put(bale(), [[4.2 + (330 - x) / 380, x, -80]], { s: 1.05 }));
      const farmer = s.put(person(0x2f7de0, { hat: "straw" }), [[7.6, 1000, 120], [9.6, 260, 130], [18, 260, 130]], { face: -1 }); s.put(house(0xffe9c4, 0x9a5a2e, 250, 160), [[9.6, 560, -120]]); s.puff([625, 270, -110], 10.4, 13, 0xffffff, 26, 160, 10, 10); s.say(farmer, "?", 10, 11.4);
      s.put(make([[G.ball, 0xc98a3f, 0, 34, 0, 90, 44, 48], ...[-40, 0, 40].map((x): [typeof G.box, number, number, number, number, number, number, number, number, number, number] => [G.box, 0xf0c98a, x, 70, 10, 9, 9, 50, 0, 0.5, 0])]), [[13, 420, 80], [13.8, 340, 150, 60], [18, 340, 150, 40]], { s: 0.9 }); s.burst([380, 90, 160], 13.2, "star"); s.say(farmer, "food", 13.6, 17); [0, 1].forEach((i) => { const c = kid(i); s.put(c, [[12.4, -1000, 170], [15, 40 + i * 110, 180]]); s.cheer(c, 15.2, 18); });
    }),
    tra("Kuh Frieda ist ausgebüxt", 15, (s) => {
      const cow = beast("cow"); s.put(barn(), [[0, 620, -420]], { s: 0.95 }); s.put(cow, [[0, 420, 40], [3.8, 420, 40], [4.6, 420, 40], [8, 420, 40], [12.4, 560, -190], [13, 600, -250], [15, 600, -250]], { face: -1, s: 1.05 });
      const f = s.put(person(0xe5322d, { hat: "straw" }), [[3, -60, 170], [4.6, 230, 170], [5.6, 300, 120], [8, 330, 120], [12.6, 440, -130], [15, 430, -120]], {}); s.drive([[1.4, -120, 0], [2, -120, 0], [15, -120, 0]], {});
      s.say(cow, "food", 0.6, 2.6); s.say(s.at(0, 380), "!", 1.8, 3.6); s.say(f, "?", 4.4, 6); s.put(make([[G.ball, 0x57b13f, 0, 0, 0, 26, 20, 18], [G.ball, 0x3aa655, 14, 9, 0, 20, 18, 14]]), [[5.4, 335, 125, 70], [8, 365, 120, 75], [12.4, 480, -140, 75], [13.4, 545, -205, 40]], { gone: 14 }); s.say(cow, "heart", 6.6, 9.2); s.float([600, 100, -200], "heart", 13, 15);
      for (const i of [0, 1]) s.put(fence(3), [[13.4 + i * 0.2, 380 + i * 420, -140]], {});
    }),
    tra("Karotten für die Hasen", 16, (s) => {
      s.drive([[0.6, home1(s), -40], [2, -900, -60], [3.4, -700, 60], [8, 900, 60], [9.6, 1500, 0]], {}); const xs = Array.from({ length: 9 }, (_, i) => -520 + i * 125);
      grow(s, make([[G.box, 0x8a5a34, 0, 6, 0, 1200, 14, 110]]), 0, 80, (t) => 0.02 + 0.98 * on(t, 0.4, 1.4)); s.jet((t) => s.at(-240, 90)(t), (t) => s.at(-330, 10)(t), 3.6, 7.6, "dirt", 11, 40);
      s.put(raincl(), [[7.4, -900, 40, 640], [9, -200, 40, 640], [11, 500, 40, 640], [12.4, 1200, 40, 640]], { s: 1.2 }); s.rain("drop", 8.6, 11.2, 70, 6, [0, 620, 600, 80]);
      xs.forEach((x, i) => { const a = 9.4 + i * 0.16; s.put(make([[G.cone, 0xff8a1f, 0, 6, 0, 17, 60, 17, Math.PI], ...[-0.4, 0, 0.4].map((r): [typeof G.ball, number, number, number, number, number, number, number, number, number, number] => [G.ball, 0x3aa655, r * 34, 58, 0, 6, 28, 6, 0, 0, -r])]), i % 3 === 1 ? [[a, x, 80], [13, x, 80], [13.4, x + 20, 120, 60], [16, x + 20, 120, 50]] : [[a, x, 80]], {}); });
      [1, 4, 7].forEach((i, n) => { const r = s.put(beast("rabbit"), [[11 + n * 0.3, -1000 + n * 900, 170], [12.8, xs[i] - 50, 150], [16, xs[i] - 50, 150]], { s: 1.4, hop: 50 }); s.say(r, "food", 11.4 + n * 0.3, 13); s.say(r, "heart", 13.6 + n * 0.3, 16); });
    }),
    tra("Das Auto steckt im Matsch", 14, (s) => {
      s.put(pond(190, 0x7a5233), [[0, 560, 30]], {}); const car = s.put(car1(0xf56bb0), [[0, 560, 30, -8], [7, 560, 30, -8], [10, 60, 60, 0], [12, 60, 60], [14, 900, 160]], { s: 1.2, tilt: (t) => 0.1 * (1 - on(t, 7, 8)) + 0.05 * sin(t * 25) * during(t, 1, 3) }); s.burst([480, 20, 40], 1.4, "dirt"); s.burst([480, 20, 40], 2.4, "dirt"); s.say(car, "sad", 1.6, 4, 190);
      s.drive([[2.6, 60, 0], [3.6, 60, 0], [5, 90, 0], [6.6, 90, 0], [10, -420, 30], [14, -420, 30]], { back: [[6.4, 10.4]], roll: (t) => 0.02 * sin(t * 30) * during(t, 6.6, 8) });
      const rope = make([[G.cyl, 0xe9c46a, 0, 0, 0, 4, 1, 4, 0, 0, Math.PI / 2]]); s.root.add(rope); s.each((t, k) => { const a = s.hero.position.x + 215, b = car.position.x - 130; rope.visible = t > 5.6 && t < 10.6; rope.position.set((a + b) / 2, 70, 35); rope.scale.set(max(1, Math.abs(b - a)) * k, k, k); }); s.puff((t) => s.at(-180, 10)(t), 6.6, 9, 0xb98a5a); s.burst([420, 30, 40], 7.4, "dirt", 30); s.say(car, "heart", 10.6, 13.6, 190); s.float(s.at(0, 260), "heart", 10.8, 13);
    }),
  ],
  muellauto: [
    mue("Blitzeblanke Straße", 15, (s) => {
      const bins = [-260, 40, 340].map((x, i) => { const a = 2.6 + i * 2.6; s.put(bin([0x23964a, 0x2f7de0, 0xffb21f][i]), [[0, x, 150]], { tilt: (t) => 0.06 * sin(t * 22) * during(t, a - 0.6, a + 0.4) }); for (let j = 0; j < 3; j++) s.put(make([[G.ball, 0x5b6470, 0, 0, 0, 24, 28, 22], [G.cone, 0x5b6470, 0, 30, 0, 9, 18, 9]]), [[0, x - 60 + j * 55, 190, 26], [a + j * 0.2, x - 60 + j * 55, 190, 26], [a + 0.45 + j * 0.2, x - 20, 60, 330], [a + 0.9 + j * 0.2, x - 10, -30, 170]], { gone: a + 0.75 + j * 0.2, soft: 0.05 }); return x; });
      s.drive([[1, home2(s), 0], [2.2, bins[0] + 330, -20], [4.2, bins[0] + 330, -20], [4.9, bins[1] + 330, -20], [6.8, bins[1] + 330, -20], [7.5, bins[2] + 330, -20], [9.6, bins[2] + 330, -20], [12, 1600, -20]], { job: lifted([2, 3.6], [4.7, 6.2], [7.3, 8.9]), back: [[1, 2.5]] });
      const m = s.put(worker(), [[1.6, -480, 210], [2.6, -360, 220], [4.4, -360, 220], [5.2, -60, 220], [7, -60, 220], [7.8, 240, 220], [15, 240, 220]]); s.say(m, "ok", 10, 12); s.burst([40, 60, 150], 10.4, "star", 40, 620, 24); for (let i = 0; i < 3; i++) { const c = kid(i); s.put(c, [[10.4, -1000, 190], [12.6, -320 + i * 150, 230]]); s.cheer(c, 12.6, 15); }
    }),
    mue("Der verlorene Teddy", 15, (s) => {
      const teddy = () => { const b = beast("bear"); b.userData.walker = false; return b; }, girl = s.put(person(0xf56bb0, { dress: true, hair: 0xe8b84a, big: 0.85 }), [[0, 900, 160], [2.4, 420, 170], [8, 420, 170], [9.6, 180, 180], [15, 180, 180]], { face: -1 });
      s.put(bin(0x23964a), [[0, -330, 80]]); s.put(teddy(), [[0, -330, 80, 110], [1.6, -330, 80, 110], [2, -200, 50, 330], [2.4, -120, 0, 190]], { s: 0.5, gone: 2.3, soft: 0.05 }); s.drive([[1, 240, 0], [1.4, 210, 0], [5, 210, 0], [15, 210, 0]], { job: lifted([0.6, 2.4], [5.2, 9]), back: [[0.4, 1.8]] });
      s.say(girl, "sad", 2.4, 5); s.say(s.at(60, 380), "!", 4.2, 5.6); s.burst((t) => s.at(-330, 160)(t), 6.2, "party", 20, 300, 14); s.put(teddy(), [[6.4, -120, 30, 180], [6.9, -200, 120, 320], [7.5, -240, 170, 0], [8.4, -240, 170, 0], [9.6, 110, 190, 0], [10.2, 130, 190, 60], [15, 130, 190, 60]], { s: 0.62, soft: 0.1 }); s.say(girl, "heart", 10, 14.6); s.float(girl, "heart", 10, 15); s.cheer(girl, 10.6, 15);
    }),
    mue("Aus Alt wird Neu", 15, (s) => {
      s.put(station(0xdfe8e2, 0x23964a, "heart", 0x23964a), [[0, -470, -260]], { s: 1.05 }); s.drive([[1.2, 240, 0], [3, 150, -60], [7, 150, -60], [9.4, 900, 0], [11, 1600, 0]], { job: lifted([3, 6]), back: [[1.2, 3.4]] });
      s.jet((t) => s.at(-330, 160)(t), [-460, 90, -120], 3.8, 6, "star", 15, 90, undefined, 26); for (let i = 0; i < 7; i++) s.puff([-600 + 40, 280, -230], 6 + i * 0.01, 9, [0xffffff, 0xcfeaff][i % 2], 26, 200, 3); s.say([-470, 330, -120], "star", 7, 9);
      [0, 1, 2].forEach((i) => { const a = 9 + i * 0.7, x = -300 + i * 230; s.put([gift(0x2f7de0), swing(), ball(0xe5322d, 46)][i], [[a, -470, -110, 40], [a + 0.8, x, 60, i === 2 ? 180 : 60], [a + 1.4, x, 110, i === 2 ? 46 : 0]], { s: i === 1 ? 1 : 1.1 }); s.burst([x, 90, 130], a + 1.4, "star", 16); const c = kid(i + 1); s.put(c, [[a, 1000, 150], [a + 2.2, x + 90, 160]], { face: -1 }); s.cheer(c, a + 2.3, 15); });
    }),
  ],
};
const home = -130;
/** Oberkante der Last am Kran */
function load(s: Play, m: (t: number) => { cart?: number; drop?: number }, t: number, side = 0): [number, number] { const h = s.hero.position, q = m(t), c = 0.86; void side; return [h.x + c * (565 - 380 * (q.cart ?? 0)), h.y + c * (375 - (q.drop ?? 0))]; }
function home1(s: Play): number { return s.cast.homes[1].x * 0.5; }
function home2(s: Play): number { return s.cast.homes[2].x * 0.5; }
export function car1(c: number) { const g = make([[G.box, c, 0, 52, 0, 230, 46, 104], [G.ball, c, 0, 78, 0, 76, 48, 50], [G.box, 0x9fdcf5, 6, 92, 0, 104, 26, 84], ...[[-68, 50], [68, 50], [-68, -50], [68, -50]].map(([x, z]): [typeof G.cyl, number, number, number, number, number, number, number, number] => [G.cyl, 0x2b2f36, x, 28, z, 28, 18, 28, Math.PI / 2]), ...[[-68, 60], [68, 60]].map(([x, z]): [typeof G.cyl, number, number, number, number, number, number, number, number] => [G.cyl, 0xdfe4ea, x, 28, z, 14, 4, 14, Math.PI / 2]), [G.ball, 0xfff3b0, 114, 56, 34, 9], [G.ball, 0xfff3b0, 114, 56, -34, 9]]); g.userData.walker = true; g.userData.legs = []; g.userData.tall = 130; return g; }
export function castle() { return make([[G.box, 0xe3c585, 0, 38, 0, 120, 76, 70], ...[-62, 62].flatMap((x): Parameters<typeof make>[0] => [[G.cyl, 0xe3c585, x, 54, 0, 26, 108, 26], [G.cone, 0xe5322d, x, 128, 0, 32, 44, 32]]), [G.cyl, 0xe3c585, 0, 78, -6, 24, 90, 24], [G.cone, 0x2f7de0, 0, 142, -6, 30, 44, 30], [G.box, 0x6b4a2b, 0, 22, 36, 30, 44, 4]]); }
function slide() { return make([[G.box, 0xe5322d, 90, 100, 0, 9, 200, 9], [G.box, 0xe5322d, 90, 100, 44, 9, 200, 9], ...[30, 65, 100, 135].map((y): [typeof G.box, number, number, number, number, number, number, number] => [G.box, 0xffffff, 90, y, 22, 6, 6, 44]), [G.box, 0xffd21f, 60, 164, 22, 80, 9, 66], [G.box, 0x2f7de0, -60, 90, 22, 232, 9, 60, 0, 0, 0.66], [G.box, 0x1d5fb8, -60, 98, 52, 232, 22, 6, 0, 0, 0.66], [G.box, 0x1d5fb8, -60, 98, -8, 232, 22, 6, 0, 0, 0.66]]); }
export function swing() { return make([[G.box, 0xe5322d, 0, 150, 0, 180, 10, 10], ...[-85, 85].flatMap((x): Parameters<typeof make>[0] => [[G.box, 0xe5322d, x, 75, 24, 9, 158, 9, 0.3], [G.box, 0xe5322d, x, 75, -24, 9, 158, 9, -0.3]]), [G.box, 0xffd21f, 0, 40, 0, 60, 7, 26], [G.box, 0xdddddd, -26, 95, 0, 3, 110, 3], [G.box, 0xdddddd, 26, 95, 0, 3, 110, 3]]); }
function bin(c: number) { return make([[G.box, c, 0, 52, 0, 66, 96, 60], [G.box, c, 0, 104, 0, 76, 11, 70], [G.cyl, 0x23262d, -26, 10, 0, 10, 72, 10, Math.PI / 2]]); }
function paw() { return make([[G.ball, 0x7c838b, 0, 0, 0, 9, 2, 8], ...[-7, 0, 7].map((z): [typeof G.ball, number, number, number, number, number, number, number] => [G.ball, 0x7c838b, -12, 0, z, 4, 2, 3.5])]); }
function raincl() { return make([[G.ball, 0x8a96a3, 0, 0, 0, 90, 58, 50], [G.ball, 0x8a96a3, -85, -14, 0, 62, 42, 40], [G.ball, 0x8a96a3, 85, -12, 0, 66, 44, 40]]); }
function scooter(c: ReturnType<typeof kid>, i: number) { const b = make([[G.box, [0xe5322d, 0x2f7de0, 0x23964a][i % 3], 0, 16, 0, 90, 6, 20], [G.cyl, 0xdfe4ea, 42, 55, 0, 3.5, 84, 3.5], [G.box, 0x23262d, 42, 96, 0, 6, 6, 46], ...[-42, 42].map((x): [typeof G.cyl, number, number, number, number, number, number, number, number] => [G.cyl, 0x23262d, x, 11, 0, 11, 7, 11, Math.PI / 2])]); c.position.y = 18; b.add(c); b.userData.walker = true; b.userData.tall = 130; return b; }
void [barrier, bridge, chest, cone, crate, ease, min, river, sign, solid, thing];
