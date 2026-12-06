import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const ZUCKER = hex("#f4f0e8"), SCHOKO = ramp("#4a2c1e");

export const croissant = defineSprite({
  id: "croissant", category: "items",
  title: { de: "Croissant", en: "Croissant" },
  description: {
    de: "Ein Croissant als Pixel-Symbol für Inventare, Cafés, Bäckereien und Frühstück: ein Hörnchen aus gestuften Teigrollen, gerade, gebogen oder wie ein Hufeisen, ohne Belag, mit Puderzucker, Mandelblättchen oder in Schokolade getauchten Spitzen, auf Wunsch angebissen. 16 × 16 Pixel.",
    en: "A croissant as a pixel icon for inventories, cafés, bakeries and breakfast: a crescent of stepped rolls of dough, straight, curved or bent like a horseshoe, plain, with icing sugar, flaked almonds or tips dipped in chocolate, and bitten if you like. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 10, max: 14, default: 14, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge von Spitze zu Spitze in Pixeln: 10 ein Mini-Croissant, 12 klein, 14 üblich. Ein stark gebogenes Croissant wird etwas schmaler gezeichnet, damit es ins Bild passt.", en: "Length from tip to tip in pixels: 10 a mini croissant, 12 small, 14 usual. A strongly bent croissant is drawn a little narrower so it fits the frame." } },
    thickness: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Höhe der mittleren Rolle in Pixeln: 4 flach, 5 üblich, 6 ein dick aufgegangenes Croissant.", en: "Height of the middle roll in pixels: 4 flat, 5 usual, 6 a well-risen croissant." } },
    rolls: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Rollen", en: "Rolls" },
      describe: { de: "Zahl der Teigrollen auf jeder Seite der mittleren Rolle: 1 grob, 2 üblich, 3 fein gewickelt.", en: "Number of rolls of dough on each side of the middle roll: 1 coarse, 2 usual, 3 finely rolled." } },
    curve: { type: "choice", options: ["straight", "crescent", "horseshoe"], default: "crescent", label: { de: "Biegung", en: "Curve" },
      labels: { straight: { de: "gerade", en: "straight" }, crescent: { de: "Hörnchen", en: "crescent" }, horseshoe: { de: "Hufeisen", en: "horseshoe" } },
      describe: { de: "Wie stark die Spitzen nach unten gebogen sind: gerade wie ein Buttercroissant in Frankreich, ein Hörnchen mit nach unten gebogenen Spitzen, oder so stark gebogen wie ein Hufeisen.", en: "How far the tips bend down: straight like a butter croissant in France, a crescent with its tips bent down, or bent as far as a horseshoe." } },
    topping: { type: "choice", options: ["none", "sugar", "almonds", "chocolate"], default: "none", label: { de: "Belag", en: "Topping" },
      labels: { none: { de: "ohne", en: "none" }, sugar: { de: "Puderzucker", en: "icing sugar" }, almonds: { de: "Mandeln", en: "almonds" }, chocolate: { de: "Schokolade", en: "chocolate" } },
      describe: { de: "Was oben drauf ist: nichts, weiße Puderzuckerpunkte, helle Mandelblättchen, oder beide Spitzen in dunkle Schokolade getaucht.", en: "What is on top: nothing, white dots of icing sugar, pale flaked almonds, or both tips dipped in dark chocolate." } },
    bitten: { type: "boolean", default: false, label: { de: "Angebissen", en: "Bitten" },
      describe: { de: "An: oben rechts fehlt ein runder Biss, und man sieht die helle Krume. Aus: ganz.", en: "On: a round bite is missing from the top right, showing the pale crumb. Off: whole." } },
    crust: { type: "color", default: "#c8822e", label: { de: "Kruste", en: "Crust" },
      describe: { de: "Farbe der Kruste: #d8a050 hell gebacken, #c8822e goldbraun, #9a5a24 dunkel gebacken.", en: "Colour of the crust: #d8a050 lightly baked, #c8822e golden brown, #9a5a24 well baked." } },
  },
  presets: {
    butter: { label: { de: "Buttercroissant", en: "Butter croissant" }, values: { curve: "straight", crust: "#d8a050" } },
    almond: { label: { de: "Mandelcroissant", en: "Almond croissant" }, values: { thickness: 6, topping: "almonds", crust: "#b87428" } },
    breakfast: { label: { de: "Frühstück", en: "Breakfast" }, values: { length: 13, rolls: 3, topping: "chocolate", bitten: true } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const teig = ramp(p.crust), krume = ramp("#ecd29a");
    const K = p.rolls, n = 2 * K + 1, T = p.thickness;
    const hoehe = (i: number) => { const m = Math.abs(i - K) / K; return (T / 2) * (1 - 0.55 * Math.pow(m, 1.2)) + 0.3; };
    // Rolls: the middle one widest, each roll a constant height, so the outline steps down towards the tips
    const breite = (i: number) => 1.3 - 0.5 * Math.abs(i - K) / K;
    const summe = Array.from({ length: n }, (_, i) => breite(i)).reduce((u, v) => u + v, 0);
    // The centre line is a circular arc through both tips (c pixels either side), D pixels below the top of the arc
    const bogen = (c: number) => {
      const D = p.curve === "straight" ? 1 : p.curve === "crescent" ? 0.85 * c : 1.2 * c, R = (c * c + D * D) / (2 * D);
      const F = D > R ? Math.PI - Math.asin(c / R) : Math.asin(c / R);
      const grenzen = [-F]; for (let i = 0; i < n; i++) grenzen.push(grenzen[i] + breite(i) / summe * 2 * F);
      // Half the width of the drawing: a horseshoe bulges out past its tips
      let halb = 0;
      for (let i = 0; i < n; i++) for (let k = 0; k <= 8; k++) halb = Math.max(halb, Math.abs((R + hoehe(i)) * Math.sin(grenzen[i] + (grenzen[i + 1] - grenzen[i]) * k / 8)));
      return { R, F, grenzen, halb };
    };
    let c = (p.length - 1) / 2, g = bogen(c);
    while (g.halb > 6.95) g = bogen(c -= 0.25);
    const { R, F, grenzen } = g;
    const cx = 7.5, cy = 4 + R;
    return () => {
      let b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const rho = Math.hypot(x - cx, y - cy), phi = Math.atan2(x - cx, cy - y);
        if (phi < grenzen[0] || phi > grenzen[n]) continue;
        let i = 0; while (i < n - 1 && phi > grenzen[i + 1]) i++;
        // f runs across the roll from the side towards the middle (0) to the side towards the tip (1); the tips taper
        const f0 = (phi - grenzen[i]) / (grenzen[i + 1] - grenzen[i]), f = i < K ? 1 - f0 : i > K ? f0 : 0.5;
        const h = hoehe(i) * (i === 0 || i === n - 1 ? 1 - 0.6 * f : 1), v = (rho - R) / h;
        if (Math.abs(v) > 1) continue;
        const tn = p.topping === "chocolate" && Math.abs(phi) > 0.6 * F ? SCHOKO : teig;
        // Each roll bulges: light along its crown, dark in the creases between rolls and underneath
        const kerbe = (f0 < 0.5 ? f0 * (grenzen[i + 1] - grenzen[i]) * R : (1 - f0) * (grenzen[i + 1] - grenzen[i]) * R) < 0.75;
        const ende = (i === 0 && f0 < 0.5) || (i === n - 1 && f0 > 0.5);
        let farbe = v > 0.3 && Math.abs(f0 - 0.5) < 0.3 ? tn.light : v < -0.45 ? tn.dark : tn.base;
        if (kerbe && !ende) farbe = v > 0.5 ? tn.base : tn.dark;
        if (v < -0.8) farbe = tn.deep;
        b.set(x, y, farbe);
      }
      // Centre the drawing in the frame
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const sx = Math.floor((W - 1 - x0 - x1) / 2), sy = Math.floor((H - 1 - y0 - y1) / 2), mitte = new Pixels(W, H);
      mitte.blit(b, sx, sy); b = mitte;
      // Toppings on the upper side
      if (p.topping === "sugar" || p.topping === "almonds") {
        const ton = p.topping === "sugar" ? ZUCKER : krume.light;
        for (let x = 2; x < W - 2; x++) for (let y = 1; y < H - 2; y++) {
          if (!b.alpha(x, y) || b.alpha(x, y - 1)) continue;
          if ((x + 2 * y) % (p.topping === "sugar" ? 2 : 3) !== 0) continue;
          b.set(x, y + 1, ton);
          if (p.topping === "almonds" && b.alpha(x + 1, y + 1)) b.set(x + 1, y + 1, krume.base);
        }
      }
      // A round bite out of the top of the right side, its cut face showing the pale crumb
      if (p.bitten) {
        const w = 0.4 * F, bx = sx + cx + Math.sin(w) * (R + hoehe(K) + 0.6), by = sy + cy - Math.cos(w) * (R + hoehe(K) + 0.6), rb = 2.1;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const d = Math.hypot(x - bx, y - by);
          if (d < rb) b.set(x, y, [0, 0, 0, 0]);
          else if (d < rb + 1.1 && b.alpha(x, y)) b.set(x, y, krume.base);
        }
      }
      return b;
    };
  },
});
