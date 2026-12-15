import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { largest } from "../shared";

export const ladle = defineIcon({
  id: "ladle", category: "objects",
  title: { de: "Kelle", en: "Ladle" },
  description: {
    de: "Eine Saunakelle für Aufguss, Sauna, Bad und Wellness, auch als Schöpfkelle für Küche und Suppe: eine runde Schale an einem langen Stiel, auf Wunsch in einem Holzkübel.",
    en: "A sauna ladle for steam, sauna, bath and spa, also a soup ladle for the kitchen: a round bowl on a long handle, optionally standing in a wooden bucket.",
  },
  params: {
    angle: { type: "number", min: 20, max: 70, step: 5, default: 40, unit: "°", label: { de: "Winkel", en: "Angle" },
      describe: { de: "Wie steil der Stiel von der Schale aufsteigt, in Grad über der Waagerechten: 20 fast flach, 40 üblich bei einer Saunakelle, 70 fast senkrecht wie bei einer Suppenkelle.", en: "How steeply the handle rises from the bowl, in degrees above the horizontal: 20 almost flat, 40 usual for a sauna ladle, 70 almost upright as on a soup ladle." } },
    bowl: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.35, label: { de: "Schalengröße", en: "Bowl size" },
      describe: { de: "Halbe Breite der Schale als Anteil der Stiellänge: 0,3 eine kleine Schale an einem langen Stiel, 0,35 üblich, 0,5 eine große Schöpfkelle.", en: "Half the width of the bowl as a share of the handle's length: 0.3 a small bowl on a long handle, 0.35 usual, 0.5 a big scoop." } },
    depth: { type: "number", min: 0.5, max: 1, step: 0.1, default: 0.8, label: { de: "Schalentiefe", en: "Bowl depth" },
      describe: { de: "Tiefe der Schale im Verhältnis zu ihrer halben Breite: 0,5 eine flache Schale, 0,8 üblich, 1 eine tiefe, halbrunde Schale.", en: "Depth of the bowl relative to half its width: 0.5 a shallow dish, 0.8 usual, 1 a deep, half-round bowl." } },
    end: { type: "choice", options: ["plain", "knob"], default: "knob", label: { de: "Stielende", en: "Handle end" },
      labels: { plain: { de: "Glatt", en: "Plain" }, knob: { de: "Knauf", en: "Knob" } },
      describe: { de: "Das obere Ende des Stiels: glatt, oder mit einem runden Holzknauf wie an vielen Saunakellen.", en: "The top end of the handle: plain, or with a round wooden knob as on many sauna ladles." } },
    bucket: { type: "boolean", default: false, label: { de: "Kübel", en: "Bucket" },
      describe: { de: "Die Kelle steht in einem Holzkübel mit einem Reifen; dann ragt nur der Stiel heraus, mindestens 45 Grad steil, und die Schale ist im Kübel verborgen.", en: "The ladle stands in a wooden bucket with one hoop; then only the handle shows, rising at least 45°, and the bowl is hidden in the bucket." } },
  },
  presets: {
    "sauna-ladle": { label: { de: "Saunakelle", en: "Sauna ladle" }, values: { angle: 30, bowl: 0.3, depth: 0.9 } },
    "soup-ladle": { label: { de: "Suppenkelle", en: "Soup ladle" }, values: { angle: 65, bowl: 0.45, depth: 1, end: "plain" } },
    "sauna-bucket": { label: { de: "Saunakübel", en: "Sauna bucket" }, values: { bucket: true, angle: 55 } },
  },
  build(p, pen) {
    // In a bucket the handle rises at least 45°, or it would lie along the rim
    const a = ((p.bucket ? Math.max(p.angle, 45) : p.angle) * Math.PI) / 180, dx = Math.cos(a), dy = -Math.sin(a);
    const kelle = (L: number): Part[] => {
      const teile: Part[] = [];
      let start: Pt;
      if (p.bucket) {
        // A wooden bucket, narrower at the bottom, with one hoop across its middle; the handle rises from its rim
        const w = 0.42 * L, u = 0.8 * w, h = 0.75 * L;
        teile.push(area(polygon([-w, 0], [w, 0], [u, h], [-u, h])));
        // The hoop runs out through the sides, so its cut parts a filled bucket cleanly
        const m = (w + u) / 2 + 0.75 * pen.width;
        teile.push(detail(line([-m, h / 2], [m, h / 2])));
        start = [-0.2 * w, 0];
      } else {
        // The bowl: a half ellipse below its rim, closed along the rim
        // never so shallow that the paper inside closes at 24 px
        const r = p.bowl * L, t = Math.max(p.depth * r, pen.width + 1.6), schale: Pt[] = [];
        for (let i = 0; i <= 16; i++) { const s = (i / 16) * Math.PI; schale.push([r * Math.cos(s), t * Math.sin(s)]); }
        teile.push(area(polygon(...schale)));
        start = [r, 0];
      }
      // Out of a bucket, only the upper part of the handle shows
      const k = p.bucket ? 0.7 * L : L, ende: Pt = [start[0] + dx * k, start[1] + dy * k];
      teile.push(stroke(line(start, ende)));
      if (p.end === "knob") {
        // A round knob, a little longer along the handle than across it
        const rx = 0.8 * pen.width + 0.8, ry = 0.8 * pen.width + 0.5, knauf: Pt[] = [];
        for (let i = 0; i < 16; i++) {
          const s = (i / 16) * 2 * Math.PI, x = rx * Math.cos(s), y = ry * Math.sin(s);
          knauf.push([ende[0] + x * dx - y * dy, ende[1] + x * dy + y * dx]);
        }
        teile.push(dot(polygon(...knauf)));
      }
      return teile;
    };
    return largest(8, 30, pen, kelle);
  },
});
