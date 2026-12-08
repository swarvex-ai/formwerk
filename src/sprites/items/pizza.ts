import { hex, Pixels, ramp, RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const KAESE = ramp("#f2c84b"), SOSSE = ramp("#c8361e"), SALAMI = ramp("#a8302a"), MOZZA = hex("#f6f1e2");
const BASILIKUM = ramp("#3f8a2c"), OLIVE = ramp("#3a3240"), PILZ = ramp("#b08a66");

export const pizza = defineSprite({
  id: "pizza", category: "items",
  title: { de: "Pizza", en: "Pizza" },
  description: {
    de: "Eine Pizza als Pixel-Symbol für Inventare, Imbisse, Pizzerien und Essen: von oben eine runde Pizza mit Rand, in acht Stücke geschnitten, bei der Stücke fehlen dürfen, oder ein einzelnes Stück mit der Spitze nach unten. Mit Salami, als Margherita mit Mozzarella und Basilikum, mit Pilzen, mit Oliven oder nur mit Käse. 16 × 16 Pixel.",
    en: "A pizza as a pixel icon for inventories, snack bars, pizzerias and food: a round pizza from above with its crust, cut into eight slices, with slices gone if you like, or a single slice with its tip down. With pepperoni, as a margherita with mozzarella and basil, with mushrooms, with olives or cheese only. 16 × 16 pixels.",
  },
  params: {
    form: { type: "choice", options: ["whole", "slice"], default: "whole", label: { de: "Form", en: "Form" },
      labels: { whole: { de: "ganze Pizza", en: "whole pizza" }, slice: { de: "Stück", en: "slice" } },
      describe: { de: "Eine ganze runde Pizza von oben, in acht Stücke geschnitten, oder ein einzelnes Stück mit dem Rand oben und der Spitze unten.", en: "A whole round pizza from above, cut into eight slices, or a single slice with the crust at the top and the tip at the bottom." } },
    size: { type: "integer", min: 10, max: 14, default: 14, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser der ganzen Pizza oder Länge des Stücks in Pixeln: 10 klein, 12 mittel, 14 füllt das Bild.", en: "Diameter of the whole pizza or length of the slice in pixels: 10 small, 12 medium, 14 fills the frame." } },
    crust: { type: "integer", min: 1, max: 2, default: 1, label: { de: "Rand", en: "Crust" },
      describe: { de: "Breite des Rands in Pixeln: 1 dünn wie bei einer römischen Pizza, 2 ein dicker, aufgegangener Rand wie in Neapel.", en: "Width of the crust in pixels: 1 thin as on a Roman pizza, 2 a thick, risen crust as in Naples." } },
    missing: { type: "integer", min: 0, max: 3, default: 0, label: { de: "Fehlende Stücke", en: "Missing slices" },
      describe: { de: "Wie viele der acht Stücke schon gegessen sind, oben rechts beginnend: 0 ganz, 1 ein Stück fehlt, 3 fast die Hälfte. Nur bei der ganzen Pizza.", en: "How many of the eight slices are already eaten, starting at the top right: 0 whole, 1 one slice gone, 3 almost half. Whole pizza only." } },
    topping: { type: "choice", options: ["pepperoni", "margherita", "mushroom", "olive", "cheese"], default: "pepperoni", label: { de: "Belag", en: "Topping" },
      labels: { pepperoni: { de: "Salami", en: "pepperoni" }, margherita: { de: "Margherita", en: "margherita" }, mushroom: { de: "Pilze", en: "mushrooms" }, olive: { de: "Oliven", en: "olives" }, cheese: { de: "nur Käse", en: "cheese only" } },
      describe: { de: "Was auf der Pizza liegt: rote Salamischeiben auf gelbem Käse, weiße Mozzarella und grünes Basilikum auf roter Tomatensoße, braune Pilzscheiben, schwarze Oliven, oder nur Käse.", en: "What is on the pizza: red pepperoni rounds on yellow cheese, white mozzarella and green basil on red tomato sauce, brown mushroom slices, black olives, or cheese only." } },
    cuts: { type: "boolean", default: true, label: { de: "Schnitte", en: "Cuts" },
      describe: { de: "An: dunkle Schnittlinien zwischen den acht Stücken der ganzen Pizza. Aus: nicht zu sehen.", en: "On: dark cut lines between the eight slices of the whole pizza. Off: not shown." } },
    colour: { type: "color", default: "#d0903e", label: { de: "Randfarbe", en: "Crust colour" },
      describe: { de: "Farbe des gebackenen Rands: #e0b060 hell, #d0903e goldbraun, #9a5a24 dunkel aus dem Holzofen.", en: "Colour of the baked crust: #e0b060 pale, #d0903e golden brown, #9a5a24 dark from the wood-fired oven." } },
  },
  presets: {
    pepperoni: { label: { de: "Salamipizza", en: "Pepperoni pizza" }, values: { topping: "pepperoni" } },
    margherita: { label: { de: "Margherita", en: "Margherita" }, values: { topping: "margherita", colour: "#9a5a24" } },
    slice: { label: { de: "Pizzastück", en: "Pizza slice" }, values: { form: "slice", topping: "pepperoni" } },
    leftovers: { label: { de: "Reste", en: "Leftovers" }, values: { missing: 3, topping: "mushroom", size: 13 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const rand = ramp(p.colour), grund = p.topping === "margherita" ? SOSSE : KAESE;
    const R = p.size / 2, C = p.crust;
    // Topping spots in polar coordinates (radius as a share of the filling, angle from the top, clockwise)
    const flecken: [number, number][] = p.form === "whole"
      ? [...Array.from({ length: 8 }, (_, k) => [k % 2 ? 0.45 : 0.85, (k + 0.5) * Math.PI / 4] as [number, number]), [0, 0]]
      : [[0.35, 0], [0.62, -0.2], [0.68, 0.22]];
    return () => {
      const b = new Pixels(W, H);
      const cx = 7.5, cy = p.form === "whole" ? 7.5 : 7.5 + p.size / 2;
      const halb = 0.48; // half the angle of a slice
      const innen = (x: number, y: number) => {
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
        // phi: angle from the top, clockwise
        let phi = Math.atan2(dx, -dy); if (phi < 0) phi += 2 * Math.PI;
        if (p.form === "whole") {
          if (d > R - 0.45) return null;
          // Gone slices are measured from the pixel (8, 8), where the cut lines meet, so the cut faces run along pixel rows and diagonals
          const ws = Math.atan2(x - 8, 8 - y);
          if (p.missing > 0 && ws > 1e-6 && ws < p.missing * Math.PI / 4 - 1e-6) return null;
          return { d, phi, kante: d > R - 0.45 - C };
        }
        const a = Math.atan2(dx, -dy);
        if (d > p.size - 0.6 || Math.abs(a) > halb) return null;
        // A slice is seen a little from the side, so its crust shows one row thicker
        return { d, phi: a, kante: d > p.size - 1.6 - C };
      };
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const q = innen(x, y); if (!q) continue;
        const licht = (x - cx) * 0.6 + (y - (p.form === "whole" ? cy : cy - p.size / 2)) * 0.8;
        let f: RGBA;
        if (q.kante) f = licht < -2.5 ? rand.light : licht > 2.5 ? rand.dark : rand.base;
        else f = licht < -3 ? grund.light : grund.base;
        b.set(x, y, f);
      }
      // Cut lines along the eight slice borders, and the cut faces where slices are gone
      if (p.form === "whole" && p.cuts) for (let k = 0; k < 8; k++) {
        if (k > 0 && k < p.missing) continue;
        const sx = Math.round(Math.sin(k * Math.PI / 4)), sy = Math.round(-Math.cos(k * Math.PI / 4));
        for (let n = 0; n < 8; n++) {
          const q = innen(8 + n * sx, 8 + n * sy);
          if (q && !q.kante) b.set(8 + n * sx, 8 + n * sy, grund.dark);
        }
      }
      // Toppings: 2 × 2 rounds or leaves on the filling, never on the crust or in a gone slice
      const fuell = p.form === "whole" ? R - C - 1 : p.size - C - 2;
      const belegt: [number, number][] = [];
      flecken.forEach(([r, w], i) => {
        if (p.topping === "cheese") return;
        const x = Math.round(cx + Math.sin(w) * r * fuell - 0.5), y = Math.round(cy - Math.cos(w) * r * fuell - 0.5);
        const zellen: [number, number][] = [[0, 0], [1, 0], [0, 1], [1, 1]];
        if (zellen.some(([u, v]) => { const q = innen(x + u, y + v); return !q || q.kante; })) return;
        // Keep one pixel of filling between two spots, so they do not merge into a blob
        if (belegt.some(([u, v]) => Math.max(Math.abs(u - x), Math.abs(v - y)) < 3)) return;
        belegt.push([x, y]);
        const male = (t: [RGBA, RGBA, RGBA, RGBA]) => zellen.forEach(([u, v], j) => b.set(x + u, y + v, t[j]));
        if (p.topping === "pepperoni") male([SALAMI.base, SALAMI.light, SALAMI.dark, SALAMI.base]);
        else if (p.topping === "olive") male([OLIVE.light, OLIVE.dark, OLIVE.dark, OLIVE.deep]);
        else if (p.topping === "mushroom") male([PILZ.light, PILZ.base, PILZ.dark, PILZ.base]);
        else if (i % 2 === 0) male([MOZZA, MOZZA, MOZZA, KAESE.light]);
        else male([BASILIKUM.light, BASILIKUM.base, grund.base, BASILIKUM.dark]);
      });
      return b;
    };
  },
});
