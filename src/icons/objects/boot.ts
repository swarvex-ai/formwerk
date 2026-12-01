import { circle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const boot = defineIcon({
  id: "boot", category: "objects",
  title: { de: "Stiefel", en: "Boot" },
  description: {
    de: "Ein Stiefel von der Seite mit der Spitze nach rechts, vom Halbschuh bis zum Reitstiefel, auf Wunsch mit Absatz und Schnürösen; für Schuhe, Schuhgeschäfte, Wandern, Ausrüstung, Kleidung und Schuster.",
    en: "A boot seen from the side with its toe to the right, from an ankle boot to a riding boot, optionally with a heel and lace eyelets; for shoes, shoe shops, hiking, equipment, clothing and cobblers.",
  },
  params: {
    shaft: { type: "number", min: 3, max: 12, step: 0.5, default: 8, label: { de: "Schaft", en: "Shaft" },
      describe: { de: "Höhe des Schafts über dem Knöchel in Rasterpunkten (von 24): 3 wie ein Halbschuh, 8 wie ein Arbeitsstiefel, 12 wie ein Reitstiefel.", en: "Height of the shaft above the ankle in grid units (of 24): 3 like a low shoe, 8 like a work boot, 12 like a riding boot." } },
    length: { type: "number", min: 13, max: 19, step: 0.5, default: 17, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge von der Ferse bis zur Spitze in Rasterpunkten (von 24): 13 kurz und gedrungen, 17 üblich, 19 lang und schmal; das Ganze wird so groß gezeichnet, wie es passt.", en: "Length from heel to toe in grid units (of 24): 13 short and stubby, 17 usual, 19 long and slender; the whole is drawn as large as it fits." } },
    heel: { type: "number", min: 0, max: 3, step: 0.5, default: 1.5, label: { de: "Absatz", en: "Heel" },
      describe: { de: "Höhe des Absatzes in Rasterpunkten: 0 eine flache Sohle ohne Lücke, 1,5 ein Absatz mit einer Lücke unter dem Spann, 3 ein hoher Absatz wie beim Westernstiefel; wo der Fuß über der Lücke zu dünn würde (bei kleiner Zeichnung oder dickem Strich), bleibt er niedriger.", en: "Height of the heel in grid units: 0 a flat sole without a gap, 1.5 a heel with a gap under the arch, 3 a tall heel like on a western boot; where the foot above the gap would get too thin (a small drawing, a thick stroke) it stays lower." } },
    toe: { type: "choice", options: ["round", "pointed", "square"], default: "round", label: { de: "Spitze", en: "Toe" },
      labels: { round: { de: "Rund", en: "Round" }, pointed: { de: "Spitz", en: "Pointed" }, square: { de: "Eckig", en: "Square" } },
      describe: { de: "Rund wie beim Wanderstiefel, spitz und flach auslaufend wie beim Westernstiefel, eckig mit steiler Kappe wie beim Arbeitsstiefel.", en: "Round like a hiking boot, pointed and running out flat like a western boot, square with a steep cap like a work boot." } },
    laces: { type: "boolean", default: true, label: { de: "Schnürung", en: "Laces" },
      describe: { de: "Eine Reihe Schnürösen vorn am Schaft hinunter bis zum Spann; entfällt, wo der Schaft zu niedrig ist.", en: "A row of lace eyelets down the front of the shaft to the instep; left out where the shaft is too low." } },
  },
  presets: {
    "work-boot": { label: { de: "Arbeitsstiefel", en: "Work boot" }, values: { toe: "square", shaft: 7, heel: 1 } },
    "riding-boot": { label: { de: "Reitstiefel", en: "Riding boot" }, values: { shaft: 12, length: 16, heel: 2, laces: false } },
    "western-boot": { label: { de: "Westernstiefel", en: "Western boot" }, values: { toe: "pointed", shaft: 10, heel: 3, laces: false } },
    "ankle-boot": { label: { de: "Stiefelette", en: "Ankle boot" }, values: { shaft: 4, length: 16 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const stiefel = (k: number): Part[] => {
      // Heel at x = 0, toe at x = L, floor at y = F, top of the shaft at y = 0; the ankle sits higher by the heel, so
      // the foot keeps its room above the gap under the arch
      const L = p.length * k, iH = (6.5 + p.heel) * k, F = iH + p.shaft * k, sw = 0.46 * L, tH = 4.2 * k, tL = 0.3 * L;
      const zehe: Pt[] = [];
      if (p.toe === "round") {
        for (let i = 0; i <= 6; i++) { const a = (i * Math.PI) / 12; zehe.push([L - tL + tL * Math.sin(a), F - tH * Math.cos(a)]); }
      } else if (p.toe === "pointed") {
        // A long low cap that runs out to a blunt point just above the floor
        const tp = 1.1 * tL;
        for (let i = 0; i <= 6; i++) { const t = i / 6; zehe.push([L - tp + tp * t, F - tH + (tH - 1.4 * k) * Math.sin((t * Math.PI) / 2)]); }
        zehe.push([L - 1.2 * k, F]);
      } else {
        zehe.push([L - tL, F - tH], [L - 0.9 * k, F - tH * 0.9], [L, F - tH * 0.65], [L, F]);
      }
      // The instep falls from the front of the shaft to the top of the toe cap
      const x0 = zehe[0][0], spann: Pt[] = Array.from({ length: 5 }, (_, i): Pt => {
        const t = (i + 1) / 6, e = (1 - Math.cos(Math.PI * t)) / 2;
        return [sw + (x0 - sw) * t, F - iH + (iH - tH) * e];
      });
      // The heel stays low enough for the foot above its gap to keep room
      const oben: Pt[] = [[sw, F - iH], ...spann, ...zehe], hx = 0.28 * L, ball = 0.6 * L;
      // The gap rises level from the heel block to xa and falls back to the floor at the ball
      const xa = ball - (1.2 + p.heel * 0.4) * k;
      const luft = (h: number) => {
        // The shortest distance from the gap's edge to the instep and the toe cap above it
        let m = Infinity;
        for (let x = hx; x <= ball; x += 0.25) {
          const q: Pt = [x, F - (x <= xa ? h : (h * (ball - x)) / (ball - xa))];
          for (let j = 1; j < oben.length; j++) {
            const [a, b] = [oben[j - 1], oben[j]], dx = b[0] - a[0], dy = b[1] - a[1];
            const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
            m = Math.min(m, Math.hypot(q[0] - a[0] - dx * t, q[1] - a[1] - dy * t));
          }
        }
        return m;
      };
      let h = p.heel * k;
      while (h > 0 && luft(h) < pen.width + CLEAR + 0.3) h -= 0.25;
      const sohle: Pt[] = h >= 0.5
        ? [[ball, F], [xa, F - h], [hx, F - h], [hx, F], [0, F]]
        : [[0, F]];
      const form: Pt[] = [[0, 0], [sw, 0], [sw, F - iH], ...spann, ...zehe, ...sohle];
      const teile: Part[] = [area(polygon(...form))];
      if (p.laces) {
        // Eyelets in a column inside the front of the shaft, clear of the top and of the instep
        const r = 0.65, x = sw - hw - CLEAR - 0.4 - r, oben = hw + CLEAR + 0.4 + r, unten = F - iH + 1.2 * k;
        const n = Math.min(4, Math.floor((unten - oben) / (2 * r + CLEAR + 0.4)) + 1);
        if (n >= 2 && x - r >= hw + CLEAR + 0.4) {
          for (let i = 0; i < n; i++) teile.push(detail(circle([x, oben + ((unten - oben) * i) / (n - 1)], r), true));
        }
      }
      return teile;
    };
    return largest(0.3, 1, pen, stiefel);
  },
});
