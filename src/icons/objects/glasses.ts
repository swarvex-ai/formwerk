import { line, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const glasses = defineIcon({
  id: "glasses", category: "objects",
  title: { de: "Brille", en: "Glasses" },
  description: {
    de: "Eine Brille von vorn: zwei runde, eckige oder katzenförmige Gläser mit einem Steg dazwischen und kurzen Bügeln an den Seiten; für Sehen, Lesen, Optiker, Augen, Ansicht und Brillenträger.",
    en: "A pair of glasses from the front: two round, square or cat-eye lenses with a bridge between them and short temples at the sides; for sight, reading, opticians, eyes, viewing and spectacle wearers.",
  },
  params: {
    shape: { type: "choice", options: ["round", "square", "cat-eye"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "Rund", en: "Round" }, square: { de: "Eckig", en: "Square" }, "cat-eye": { de: "Katzenauge", en: "Cat-eye" } },
      describe: { de: "Form der Gläser: rund wie eine Nickelbrille, eckig mit runden Ecken, oder Katzenauge mit nach außen hochgezogenen oberen Ecken.", en: "Shape of the lenses: round like wire-rimmed glasses, square with rounded corners, or cat-eye with the outer top corners swept up." } },
    height: { type: "number", min: 0.6, max: 1, step: 0.05, default: 0.8, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Gläser als Anteil ihrer Breite: 0,6 schmal wie eine Lesebrille, 0,8 üblich, 1 so hoch wie breit.", en: "Height of the lenses as a share of their width: 0.6 narrow like reading glasses, 0.8 usual, 1 as tall as wide." } },
    bridge: { type: "number", min: 1.5, max: 4, step: 0.5, default: 2.5, label: { de: "Steg", en: "Bridge" },
      describe: { de: "Abstand zwischen den Gläsern in Rasterpunkten (von 24), den der Steg überbrückt: 1,5 eng, 2,5 üblich, 4 weit.", en: "Distance between the lenses in grid units (of 24) that the bridge spans: 1.5 close, 2.5 usual, 4 wide." } },
    temples: { type: "boolean", default: true, label: { de: "Bügel", en: "Temples" },
      describe: { de: "Kurze Bügel, die oben an den äußeren Rändern der Gläser zur Seite abgehen; ohne sieht man nur die Gläser und den Steg.", en: "Short temples leaving the outer edges of the lenses at the top to the sides; without them only the lenses and the bridge show." } },
  },
  presets: {
    reading: { label: { de: "Lesebrille", en: "Reading glasses" }, values: { shape: "square", height: 0.6 } },
    wire: { label: { de: "Nickelbrille", en: "Wire-rimmed" }, values: { shape: "round", height: 1, bridge: 2 } },
    "cat-eye": { label: { de: "Katzenaugenbrille", en: "Cat-eye glasses" }, values: { shape: "cat-eye", height: 0.7 } },
    plain: { label: { de: "Ohne Bügel", en: "Without temples" }, values: { temples: false, shape: "square", bridge: 3 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const brille = (L: number): Part[] => {
      // Lenses L wide, centred on x = ±(b / 2 + L / 2), their middle at y = 0; s = 1 is the right lens
      // At least so tall that the opening stays clear at 24 px under a heavy stroke
      const b = p.bridge, h = Math.max(p.height * L, pen.width + 2.4), teile: Part[] = [];
      const linse = (s: number): Part => {
        // A cat-eye lens tilts its inner end down and in, so it sits a little further out
        const cx = s * (b / 2 + L / 2 + (p.shape === "cat-eye" ? 0.12 * h : 0));
        if (p.shape === "square") return area(rect(cx - L / 2, -h / 2, L, h, Math.min(1.6, h * 0.3)));
        // An ellipse; the cat-eye lifts its outer top corner and pulls it outward
        const n = 28, k = p.shape === "cat-eye" ? 1 : 0;
        return area(polygon(...Array.from({ length: n }, (_, i): Pt => {
          const t = (2 * Math.PI * i) / n, u = Math.sin(t), v = -Math.cos(t), aus = Math.max(0, u * s), oben = Math.max(0, -v);
          const x = (L / 2) * u + s * k * 0.1 * L * aus * oben, y = (h / 2) * v - k * 0.3 * h * aus * oben;
          // Tilted so the outer end rises
          const a = k * s * 0.2;
          return [cx + x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a)];
        })));
      };
      teile.push(linse(-1), linse(1));
      // The bridge: a stroke between the inner edges a third from the top, arched up a little
      const yb = -h * 0.2, xi = b / 2 + 0.4 + (p.shape === "cat-eye" ? 0.12 * h : 0), bogen = Math.min(0.8, b * 0.25);
      teile.push(stroke(line([-xi, yb], [0, yb - bogen], [xi, yb])));
      // Round lenses whose rims nearly touch close a small pocket under the bridge: it is solid down to where they meet
      if (p.shape !== "square" && 2 * xi - 0.8 - pen.width < CLEAR + 0.6) teile.push(dot(polygon([-xi, yb], [0, yb - bogen], [xi, yb], [xi, 0.3], [-xi, 0.3])));
      if (p.temples) {
        // A short temple from each outer edge near the top, out to the side
        const yt = -h * 0.25, xo = b / 2 + L - 0.3 + (p.shape === "cat-eye" ? 0.24 * h : 0), l = Math.max(1.2, hw + CLEAR * 0.6);
        for (const s of [-1, 1]) teile.push(stroke(line([s * xo, yt], [s * (xo + l), yt - 0.2])));
      }
      return teile;
    };
    return largest(3, 10, pen, brille);
  },
});
