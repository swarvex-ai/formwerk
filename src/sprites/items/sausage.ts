import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SCHNUR = ramp("#d8cfb8"), BRAND = ramp("#3a2418"), FETT = ramp("#ecd2c0");

export const sausage = defineSprite({
  id: "sausage", category: "items",
  title: { de: "Wurst", en: "Sausage" },
  description: {
    de: "Eine Wurst als Pixel-Symbol für Inventare, Metzgerei, Grillfeste und Kochspiele: eine gebogene Wurst oder eine Kette aus zwei oder drei Würstchen, an den Enden abgedreht, glatt oder mit hellen Fettpunkten wie eine Salami, frisch oder mit dunklen Grillstreifen. 16 × 16 Pixel.",
    en: "A sausage as a pixel icon for inventories, butcher shops, barbecues and cooking games: one curved sausage or a chain of two or three links, twisted at the ends, smooth or with light fat specks like a salami, fresh or with dark grill marks. 16 × 16 pixels.",
  },
  params: {
    links: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Glieder", en: "Links" },
      describe: { de: "Wie viele Würstchen aneinander hängen: 1 eine einzelne Bratwurst, 2 oder 3 eine Kette, an den Stellen dazwischen abgedreht.", en: "How many sausages hang together: 1 a single bratwurst, 2 or 3 a chain, twisted where they meet." } },
    thickness: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Dicke der Wurst in Pixeln: 3 ein dünnes Würstchen, 4 eine Bratwurst, 5 eine dicke Fleischwurst oder Salami.", en: "Thickness of the sausage in pixels: 3 a thin frankfurter, 4 a bratwurst, 5 a thick ring sausage or salami." } },
    bend: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Biegung", en: "Bend" },
      describe: { de: "Wie stark die Wurst gebogen ist, in Pixeln Durchhang: 0 gerade, 2 der übliche leichte Bogen, 3 stark gekrümmt wie eine Fleischwurst.", en: "How much the sausage curves, in pixels of sag: 0 straight, 2 the usual slight arc, 3 strongly curved like a ring sausage." } },
    specks: { type: "boolean", default: false, label: { de: "Fettpunkte", en: "Specks" },
      describe: { de: "An: helle Fettpunkte im Fleisch wie bei einer Salami. Aus: eine glatte Haut.", en: "On: light fat specks in the meat like a salami. Off: a smooth skin." } },
    grilled: { type: "boolean", default: false, label: { de: "Gegrillt", en: "Grilled" },
      describe: { de: "An: dunkle Grillstreifen quer über die Wurst. Aus: frisch vom Metzger.", en: "On: dark grill marks across the sausage. Off: fresh from the butcher." } },
    colour: { type: "color", default: "#d39a6a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Haut: #d39a6a eine helle Bratwurst, #c0573f ein Wiener Würstchen, #9a2f32 eine Salami, #4a2226 eine Blutwurst.", en: "Colour of the skin: #d39a6a a pale bratwurst, #c0573f a frankfurter, #9a2f32 a salami, #4a2226 a black pudding." } },
  },
  presets: {
    "sausage-chain": { label: { de: "Würstchenkette", en: "Sausage chain" }, values: { links: 3, thickness: 3, bend: 1, colour: "#c0573f" } },
    salami: { label: { de: "Salami", en: "Salami" }, values: { thickness: 5, bend: 0, specks: true, colour: "#9a2f32" } },
    "grilled-bratwurst": { label: { de: "Grillwurst", en: "Grilled bratwurst" }, values: { grilled: true, colour: "#b9733f" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const ton = ramp(p.colour), R = p.thickness / 2, n = p.links;
    // The centre line runs from the bottom left to the top right and sags towards the bottom right by `bend` pixels
    const A = [-5, 5], B = [5, -5], nx = Math.SQRT1_2, ny = Math.SQRT1_2;
    const linie: [number, number][] = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120, sag = p.bend * Math.sin(Math.PI * t);
      linie.push([A[0] + (B[0] - A[0]) * t + nx * sag, A[1] + (B[1] - A[1]) * t + ny * sag]);
    }
    // Each link is a capsule along its stretch of the line, narrowing to a one-pixel twist where links meet
    const halb = (t: number) => {
      const u = (t * n) % 1, e = Math.min(R, Math.min(u, 1 - u) * (14 / n));
      return R * Math.sqrt(e / R * (2 - e / R));
    };
    const naechst = (px: number, py: number) => {
      let best = Infinity, bt = 0, bs = 0;
      for (let i = 0; i < linie.length; i++) {
        const d = Math.hypot(px - linie[i][0], py - linie[i][1]);
        if (d < best) { best = d; bt = i / 120; bs = (px - linie[i][0]) * nx + (py - linie[i][1]) * ny; }
      }
      return { d: best, t: bt, s: bs };
    };
    const innen = (px: number, py: number) => { const q = naechst(px, py); return q.d <= Math.max(halb(q.t), 0.55); };
    return () => {
      const b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const px = x + 0.5 - W / 2, py = y + 0.5 - H / 2;
        if (!innen(px, py)) continue;
        const q = naechst(px, py), r = halb(q.t), u = (q.t * n) % 1, knoten = r < 0.9;
        // the twists between links and the tied ends are drawn in the deep tone of the skin, the end strings pale
        const ende = q.t < 0.04 || q.t > 0.96;
        if (ende) { b.set(x, y, SCHNUR.base); continue; }
        if (knoten) { b.set(x, y, ton.deep); continue; }
        // light on the upper left side, dark on the lower right; a shine runs along the upper side
        let farbe = q.s > 0.45 * r ? ton.dark : q.s < -0.55 * r ? ton.light : ton.base;
        if (q.s < -0.2 * r && q.s > -0.75 * r && u > 0.25 && u < 0.6 && r > 1.4) farbe = ton.light;
        if (p.specks && (x * 3 + y) % 5 === 0 && Math.abs(q.s) < 0.6 * r) farbe = FETT.base;
        if (p.grilled && (x - y + 32) % 5 < 2 && Math.abs(q.s) < 0.75 * r && q.t > 0.12 && q.t < 0.88) farbe = BRAND.base;
        b.set(x, y, farbe);
      }
      return b;
    };
  },
});
