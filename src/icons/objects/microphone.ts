import { line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, gap, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const microphone = defineIcon({
  id: "microphone", category: "objects",
  title: { de: "Mikrofon", en: "Microphone" },
  description: {
    de: "Ein Mikrofon: eine runde Kapsel mit Gitterlinien in einem Bügel auf einem Ständer, auf Wunsch durchgestrichen für stumm: für Aufnahme, Sprachsuche, Podcast und Radio.",
    en: "A microphone: a rounded capsule with grille lines in a cradle on a stand, struck through for muted if wanted: for recording, voice search, podcasts and radio.",
  },
  params: {
    head: { type: "number", min: 0.5, max: 0.8, step: 0.05, default: 0.6, label: { de: "Kapselbreite", en: "Capsule width" },
      describe: { de: "Breite der Kapsel im Verhältnis zu ihrer Höhe: 0,5 schlank wie ein Handmikrofon, 0,6 üblich, 0,8 rund wie ein Studiomikrofon.", en: "Width of the capsule as a share of its height: 0.5 slim like a handheld microphone, 0.6 usual, 0.8 round like a studio microphone." } },
    grille: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Gitterlinien", en: "Grille lines" },
      describe: { de: "Linien quer über die Kapsel: 0 glatt, 2 üblich, 3 wie ein Gitter (bei kräftigem Strich fallen Linien weg, wenn kein Platz ist).", en: "Lines across the capsule: 0 plain, 2 usual, 3 like a grille (with a bold stroke lines drop when there is no room)." } },
    cradle: { type: "boolean", default: true, label: { de: "Bügel", en: "Cradle" },
      describe: { de: "Ein U-förmiger Bügel um die untere Hälfte der Kapsel, wie bei einem Tischmikrofon.", en: "A U-shaped cradle around the lower half of the capsule, as on a desk microphone." } },
    stand: { type: "choice", options: ["foot", "stem", "none"], default: "foot", label: { de: "Ständer", en: "Stand" },
      labels: { foot: { de: "Mit Fuß", en: "With foot" }, stem: { de: "Nur Stiel", en: "Stem only" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Was unter dem Mikrofon steht: ein Stiel mit Fuß wie auf dem Tisch, nur ein Stiel oder nichts wie bei einem Handmikrofon.", en: "What stands under the microphone: a stem with a foot as on a desk, a stem only, or nothing as for a handheld microphone." } },
    muted: { type: "boolean", default: false, label: { de: "Stumm", en: "Muted" },
      describe: { de: "Ein Schrägstrich durch das Mikrofon: Mikrofon aus (die Kapsel ist dann glatt, ohne Gitterlinien).", en: "A slash through the microphone: microphone off (the capsule is then plain, without grille lines)." } },
  },
  presets: {
    record: { label: { de: "Aufnahme", en: "Record" }, values: { head: 0.6, grille: 2, stand: "foot" } },
    voice: { label: { de: "Spracheingabe", en: "Voice input" }, values: { head: 0.55, grille: 0, stand: "stem", style: "filled" } },
    studio: { label: { de: "Studio", en: "Studio" }, values: { head: 0.75, grille: 3, stand: "foot", style: "duotone" } },
    muted: { label: { de: "Stumm", en: "Muted" }, values: { muted: true } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, step = w + CLEAR;
    // In a filled icon the grille lines are cut out: they stop short of the inner edge of the outline, further where
    // the outline slopes in the round ends. Drawn lines end on the outline; square caps stop short, else their corners
    // poke out of a round end
    const ende = (x: number, a: number) => ((p.style === "filled" ? hw + inkRadius(pen) : pen.corners === "sharp" ? hw : 0) * a) / Math.max(x, 0.5 * a);
    const bild = (n: number) => (S: number): Part[] => {
      // Capsule from y = 0 (top) to S, centred on x = 0, with round ends in both corner styles; yc is the centre of its
      // round bottom
      const a = (p.head * S) / 2, yc = S - a;
      const kapsel = [...Array.from({ length: 13 }, (_, i): Pt => { const q = onCircle([0, 0], a, -90 + i * 15); return [q[0], a + q[1]]; }),
        ...Array.from({ length: 13 }, (_, i): Pt => { const q = onCircle([0, 0], a, 90 + i * 15); return [q[0], yc + q[1]]; })];
      const teile: Part[] = [area(polygon(...kapsel))];
      // Grille lines around the middle of the capsule, a stroke and clear paper apart; in the round ends they end on
      // the outline
      const sp = Math.max(step, 0.22 * S);
      for (let k = 0; k < n; k++) {
        const y = S / 2 + (k - (n - 1) / 2) * sp, d = Math.max(0, Math.abs(y - S / 2) - (S / 2 - a)), x = Math.sqrt(Math.max(0, a * a - d * d));
        teile.push(detail(line([-x + ende(x, a), y], [x - ende(x, a), y])));
      }
      let fuss = S;
      if (p.cradle) {
        // The cradle keeps clear paper from the capsule; its arms reach up to the middle of the capsule
        const R = a + w + CLEAR, arm = Math.max(0, yc - S / 2);
        const bogen = Array.from({ length: 13 }, (_, i): Pt => { const q = onCircle([0, 0], R, 90 + i * 15); return [q[0], yc + q[1]]; });
        teile.push(stroke(line([R, yc - arm], ...bogen, [-R, yc - arm])));
        fuss = yc + R;
      }
      if (p.stand !== "none") {
        const lang = Math.max(step, 0.18 * S), f = Math.max(a, step);
        teile.push(stroke(line([0, fuss], [0, fuss + lang])));
        if (p.stand === "foot") teile.push(stroke(line([-f, fuss + lang], [f, fuss + lang])));
      }
      if (p.muted) {
        // A slash from above the top left to the bottom right with clear paper around it; starting it a unit higher keeps
        // it from cutting a thin tip off the lower left of the capsule
        const x0 = -(p.cradle ? a + w + CLEAR : a) - hw, sl = line([x0, -hw - 1], [-x0, fuss + (p.stand === "none" ? 0 : Math.max(step, 0.18 * S))]);
        teile.push(gap(sl), stroke(sl));
      }
      return teile;
    };
    // A heavy stroke on a small capsule leaves no room for every grille line: the outer lines must stay at least a
    // stroke and clear paper (and a fifth of the half width) inside the top and bottom of the capsule, else lines drop
    // A muted microphone is plain: the slash would chop the grille lines into specks
    let n = p.muted ? 0 : p.grille, teile = largest(6, 16, pen, bild(n));
    for (;;) {
      const ys = (teile[0].shape as { points: readonly Pt[] }).points.map((q) => q[1]), S = Math.max(...ys) - Math.min(...ys), a = (p.head * S) / 2, sp = Math.max(step, 0.22 * S);
      if (n === 0 || S / 2 - ((n - 1) / 2) * sp >= Math.max(0.2 * a, step) - 1e-6) return teile;
      teile = largest(6, 16, pen, bild(--n));
    }
  },
});
