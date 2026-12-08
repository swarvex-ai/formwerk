import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = ramp("#f4f6f8"), BORSTE = ramp("#d0dae6");

export const toothbrush = defineSprite({
  id: "toothbrush", category: "items",
  title: { de: "Zahnbürste", en: "Toothbrush" },
  description: {
    de: "Eine Zahnbürste als Pixel-Symbol für Badezimmer, Zahnarztpraxen, Hygiene und Inventare: ein liegender Stiel mit schmalem Hals und dem Kopf rechts, darauf ein Büschel Borsten, auf Wunsch mit Griffpolster und einem Klecks oder Streifen Zahnpasta. Im Lauf \"brush\" schrubbt sie hin und her und schäumt. 16 × 16 Pixel.",
    en: "A toothbrush as a pixel icon for bathrooms, dental surgeries, hygiene and inventories: a handle lying on its side with a slim neck and the head on the right, a tuft of bristles on it, optionally with a rubber grip and a blob or stripe of toothpaste. In the \"brush\" loop it scrubs back and forth and foams. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 9, max: 12, default: 12, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der ganzen Bürste in Pixeln: 9 eine kleine Kinderzahnbürste, 12 eine übliche Zahnbürste.", en: "Length of the whole brush in pixels: 9 a small child's toothbrush, 12 a usual toothbrush." } },
    head: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Kopflänge", en: "Head length" },
      describe: { de: "Wie lang der Bürstenkopf mit den Borsten ist, in Pixeln: 3 ein kleiner runder Kopf, 4 üblich, 5 ein langer Kopf.", en: "How long the brush head with its bristles is, in pixels: 3 a small round head, 4 usual, 5 a long head." } },
    bristles: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Borstenhöhe", en: "Bristle height" },
      describe: { de: "Wie hoch die Borsten über dem Kopf stehen, in Pixeln: 2 kurz und weich, 3 üblich, 4 eine neue, dicke Bürste.", en: "How high the bristles stand above the head, in pixels: 2 short and soft, 3 usual, 4 a new, thick brush." } },
    paste: { type: "choice", options: ["none", "blob", "stripe"], default: "blob", label: { de: "Zahnpasta", en: "Toothpaste" },
      labels: { none: { de: "keine", en: "none" }, blob: { de: "Klecks", en: "blob" }, stripe: { de: "Streifen", en: "stripe" } },
      describe: { de: "Was auf den Borsten liegt: nichts, ein weißer Klecks Zahnpasta mit hellem Glanz oder ein gestreifter Strang in Weiß und der Streifenfarbe.", en: "What lies on the bristles: nothing, a white blob of toothpaste with a bright shine, or a striped ribbon in white and the stripe colour." } },
    grip: { type: "boolean", default: true, label: { de: "Griffpolster", en: "Grip" },
      describe: { de: "An: ein weiches Polster in der Griffpolsterfarbe auf dem Stiel. Aus: ein glatter Stiel in einer Farbe.", en: "On: a soft pad in the grip colour on the handle. Off: a plain handle in one colour." } },
    colour: { type: "color", default: "#2f8fd0", label: { de: "Stielfarbe", en: "Handle colour" },
      describe: { de: "Farbe des Stiels: #2f8fd0 blau, #e05a8a pink, #3aa86a grün, #f0f0ec weiß.", en: "Colour of the handle: #2f8fd0 blue, #e05a8a pink, #3aa86a green, #f0f0ec white." } },
    accent: { type: "color", default: "#f4f6f8", label: { de: "Griffpolsterfarbe", en: "Grip colour" },
      describe: { de: "Farbe des Griffpolsters: #f4f6f8 weiß, #2a3a4a dunkelgrau, #f0c020 gelb.", en: "Colour of the grip pad: #f4f6f8 white, #2a3a4a dark grey, #f0c020 yellow." } },
    tips: { type: "color", default: "#58b8e8", label: { de: "Borstenspitzen", en: "Bristle tips" },
      describe: { de: "Farbe der obersten Borstenreihe: #58b8e8 hellblau, #f4f6f8 weiß wie der Rest, #e05a5a rot.", en: "Colour of the top row of bristles: #58b8e8 light blue, #f4f6f8 white like the rest, #e05a5a red." } },
    stripe: { type: "color", default: "#d83a3a", label: { de: "Streifenfarbe", en: "Stripe colour" },
      describe: { de: "Farbe der Streifen in gestreifter Zahnpasta: #d83a3a rot, #2fa8a0 minzgrün, #3a6ad8 blau.", en: "Colour of the stripes in striped toothpaste: #d83a3a red, #2fa8a0 mint green, #3a6ad8 blue." } },
  },
  presets: {
    bathroom: { label: { de: "Badezimmer", en: "Bathroom" }, values: { paste: "blob" } },
    child: { label: { de: "Kinderzahnbürste", en: "Child's toothbrush" }, values: { length: 9, head: 3, bristles: 2, colour: "#e05a8a", accent: "#f0c020", tips: "#f4f6f8", paste: "stripe", stripe: "#2fa8a0" } },
    dentist: { label: { de: "Zahnarzt", en: "Dentist" }, values: { paste: "none", grip: false, colour: "#3aa86a", bristles: 4, head: 5 } },
    striped: { label: { de: "Gestreifte Paste", en: "Striped paste" }, values: { paste: "stripe", colour: "#f0f0ec", accent: "#2a3a4a", tips: "#e05a5a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "brush", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const stiel = ramp(p.colour), polster = ramp(p.accent), spitze = ramp(p.tips), streifen = ramp(p.stripe), glanz = hex("#ffffff");
    const L = p.length as number, K = p.head as number, B = p.bristles as number;
    const pasta = p.paste !== "none";
    // rows from the top: paste 3, bristles B, head and handle 2; the brush loop needs one free column at each side
    const hoehe = (pasta ? 3 : 0) + B + 2, oben = Math.floor((H - hoehe) / 2);
    const yp = oben, yb = oben + (pasta ? 3 : 0), yk = yb + B;
    const x0 = Math.floor((W - L) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const dx = animation === "brush" ? [0, 1, 0, -1][f] : 0;
      const links = x0 + dx, kopf = links + L - K, hals = kopf - 2;
      // handle: two rows, lit on top, the left end rounded off by one pixel
      for (let x = links; x < hals; x++) {
        b.set(x, yk, x === links ? stiel.base : stiel.light);
        b.set(x, yk + 1, stiel.dark);
      }
      // grip: a pad in the middle of the handle, lit on top
      if (p.grip && hals - links >= 4) {
        const n = Math.min(Math.max(2, Math.floor((hals - links) / 2)), hals - links - 2), g0 = links + 1;
        for (let x = g0; x < g0 + n; x++) { b.set(x, yk, polster.light); b.set(x, yk + 1, polster.base); }
        b.set(g0 + n, yk + 1, polster.dark);
      }
      // neck: one row, thinner than handle and head
      b.set(hals, yk + 1, stiel.base); b.set(hals + 1, yk + 1, stiel.base);
      // head: two rows under the bristles, its front end one row
      for (let x = kopf; x < kopf + K; x++) {
        b.set(x, yk, stiel.light);
        b.set(x, yk + 1, x === kopf + K - 1 ? stiel.base : stiel.dark);
      }
      // bristles: tufts in columns, alternating light and shaded, the top row in the tip colour
      for (let x = kopf; x < kopf + K; x++) {
        const r = (x - kopf) % 2 === 0 ? BORSTE.light : BORSTE.dark;
        for (let y = yb; y < yk; y++) b.set(x, y, y === yb ? ((x - kopf) % 2 === 0 ? spitze.light : spitze.base) : r);
      }
      // toothpaste on the bristles, three rows: a base as wide as the head, a shining middle and a
      // curled tip; the stripe kind alternates white and the stripe colour
      if (pasta) {
        const st = p.paste === "stripe";
        for (let x = kopf; x < kopf + K; x++) {
          const i = x - kopf;
          b.set(x, yp + 2, st ? (i % 2 === 0 ? streifen.dark : WEISS.base) : i === K - 1 ? WEISS.dark : WEISS.base);
        }
        for (let x = kopf; x < kopf + K - 1; x++) b.set(x, yp + 1, st ? ((x - kopf) % 2 === 0 ? WEISS.light : streifen.base) : WEISS.light);
        if (!st) b.set(kopf + 1, yp + 1, glanz);
        b.set(kopf + 1, yp, st ? streifen.light : WEISS.light);
      }
      // foam in the brush loop: white bubbles beside the bristles on the frames where the brush moves
      if (animation === "brush" && dx !== 0) {
        const fx = dx > 0 ? kopf - 1 : kopf + K;
        b.set(fx, yb, WEISS.light); b.set(fx, yb + 2 > yk - 1 ? yk - 1 : yb + 2, WEISS.base);
      }
      return b;
    };
  },
});
