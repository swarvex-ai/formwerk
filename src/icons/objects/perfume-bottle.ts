import { line, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const perfumeBottle = defineIcon({
  id: "perfume-bottle", category: "objects",
  title: { de: "Parfümflakon", en: "Perfume bottle" },
  description: {
    de: "Ein Parfümflakon von vorn: ein geschliffener, eckiger oder runder Körper mit kurzem Hals und einem Glasstöpsel, einem Zerstäuber mit Gummiball oder einem Pumpkopf; für Parfüm, Düfte, Kosmetik, Drogerien, Geschenke und Badezimmer.",
    en: "A perfume bottle from the front: a cut, square or round body with a short neck and a glass stopper, an atomizer with a rubber bulb or a pump head; for perfume, scents, cosmetics, chemists, gifts and bathrooms.",
  },
  params: {
    shape: { type: "choice", options: ["cut", "square", "round"], default: "cut", label: { de: "Form", en: "Shape" },
      labels: { cut: { de: "Geschliffen", en: "Cut" }, square: { de: "Eckig", en: "Square" }, round: { de: "Rund", en: "Round" } },
      describe: { de: "Form des Körpers: geschliffen mit abgeschrägten Ecken wie ein klassischer Flakon, eckig mit runden Kanten, oder rund wie eine Kugel.", en: "Shape of the body: cut with bevelled corners like a classic flacon, square with rounded edges, or round like a ball." } },
    top: { type: "choice", options: ["stopper", "atomizer", "pump"], default: "atomizer", label: { de: "Verschluss", en: "Top" },
      labels: { stopper: { de: "Glasstöpsel", en: "Glass stopper" }, atomizer: { de: "Zerstäuber", en: "Atomizer" }, pump: { de: "Pumpkopf", en: "Pump head" } },
      describe: { de: "Was auf dem Hals sitzt: ein breiter runder Glasstöpsel, ein Zerstäuber mit einem Schlauch zu einem Gummiball an der Seite, oder ein Pumpkopf mit seitlicher Düse.", en: "What sits on the neck: a wide round glass stopper, an atomizer with a tube to a rubber bulb at the side, or a pump head with a nozzle to the side." } },
    ratio: { type: "number", min: 0.7, max: 1.5, step: 0.1, default: 1.1, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Körpers als Anteil seiner Höhe: 0,7 schmal und hoch, 1,1 üblich, 1,5 breit und flach.", en: "Width of the body as a share of its height: 0.7 slim and tall, 1.1 usual, 1.5 wide and flat." } },
    neck: { type: "number", min: 0.5, max: 3, step: 0.5, default: 1, label: { de: "Hals", en: "Neck" },
      describe: { de: "Länge des Halses über dem Körper in Rasterpunkten (von 24): 0,5 kurz, 1 üblich, 3 ein langer Hals.", en: "Length of the neck above the body in grid units (of 24): 0.5 short, 1 usual, 3 a long neck." } },
  },
  presets: {
    vintage: { label: { de: "Alter Zerstäuber", en: "Vintage atomizer" }, values: { shape: "round", top: "atomizer", ratio: 1 } },
    classic: { label: { de: "Klassischer Flakon", en: "Classic flacon" }, values: { shape: "cut", top: "stopper", ratio: 1.2 } },
    spray: { label: { de: "Sprühflasche", en: "Spray bottle" }, values: { shape: "square", top: "pump", ratio: 0.8, neck: 0.5 } },
    tall: { label: { de: "Schlank", en: "Slim" }, values: { shape: "square", top: "stopper", ratio: 0.7, neck: 1.5 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const flakon = (h: number): Part[] => {
      // Bottom of the body at y = h, centred on x = 0; the top (stopper, atomizer head or pump) ends at y = 0
      const teile: Part[] = [];
      // How tall the top stands above the neck, and the neck: a solid collar from the top down into the body's stroke
      const kh = p.top === "stopper" ? pen.width + 1.4 : p.top === "atomizer" ? pen.width + 1 : 2 * pen.width + 2.6;
      // The atomizer's tube runs sideways at the middle of its head, clear above the body's top
      const hals = p.top === "atomizer" ? Math.max(p.neck, pen.width + CLEAR + 0.3 - kh / 2) : p.neck;
      const y0 = kh + hals, H = h - y0, w = p.ratio * H;
      const nw = Math.max(pen.width + 1.5, w * 0.3);
      teile.push(dot(rect(-nw / 2, kh - 0.2, nw, hals + 0.2 + hw)));
      if (p.shape === "round") {
        const n = 24, a = w / 2, b = H / 2, cy = y0 + b;
        teile.unshift(area(polygon(...Array.from({ length: n }, (_, i): Pt => [a * Math.sin((2 * Math.PI * i) / n), cy - b * Math.cos((2 * Math.PI * i) / n)]))));
      } else if (p.shape === "cut") {
        const c = Math.min(w, H) * 0.25;
        teile.unshift(area(polygon([-w / 2 + c, y0], [w / 2 - c, y0], [w / 2, y0 + c], [w / 2, h - c], [w / 2 - c, h], [-w / 2 + c, h], [-w / 2, h - c], [-w / 2, y0 + c])));
      } else teile.unshift(area(rect(-w / 2, y0, w, H, Math.min(1.5, w * 0.15))));
      if (p.top === "stopper") {
        // A wide round glass stopper on the collar
        const kw = Math.max(nw + 1.4, w * 0.5);
        teile.push(dot(rect(-kw / 2, 0, kw, kh, kh / 2)));
      } else if (p.top === "atomizer") {
        // A head on the collar, a tube from it to the right and down to a rubber bulb beside the body, clear of it
        const yt = kh / 2, rb = Math.max(pen.width * 0.9 + 0.9, Math.min(2.6, H * 0.24)), xb = w / 2 + hw + CLEAR + rb;
        const yb = Math.max(yt + hw + rb + 0.6, y0 + rb);
        teile.push(dot(rect(-nw / 2 - 0.5, 0, nw + 1, kh, Math.min(0.5, kh / 3))));
        teile.push(stroke(line([0, yt], [xb, yt], [xb, yb - rb + hw])));
        teile.push(dot(rect(xb - rb, yb - rb, 2 * rb, 2 * rb, rb)));
      } else {
        // A pump: a cap on the collar, a stem and a head with a nozzle to the left
        const sh = pen.width + 1, kopf = Math.max(nw + 1.2, pen.width + 2.5), st = Math.max(pen.width * 0.8, 1);
        teile.push(dot(rect(-kopf / 2, 0, kopf, sh, Math.min(0.4, sh / 4))));
        teile.push(dot(polygon([-kopf / 2 + 0.1, 0], [-kopf / 2 - 1.6, 0.2], [-kopf / 2 - 1.6, Math.min(sh, pen.width + 0.2)], [-kopf / 2 + 0.1, Math.min(sh, pen.width + 0.2)])));
        teile.push(dot(rect(-st / 2, sh - 0.1, st, kh - sh - sh + 0.2)));
        teile.push(dot(rect(-nw / 2 - 0.4, kh - sh, nw + 0.8, sh + 0.1)));
      }
      return teile;
    };
    return largest(8, 21.5, pen, flakon);
  },
});
