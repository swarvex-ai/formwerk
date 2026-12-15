import { rect } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const battery = defineIcon({
  id: "battery", category: "status",
  title: { de: "Akku", en: "Battery" },
  description: {
    de: "Eine Batterie mit Pol an der Stirnseite, darin der Ladestand als Balken oder als Füllung: für Akkustand, Stromsparen, Geräte und Spiele.",
    en: "A battery with a terminal at its end, the charge inside as bars or as a fill: for battery level, power saving, devices and games.",
  },
  params: {
    level: { type: "number", min: 0, max: 1, step: 0.05, default: 0.75, label: { de: "Ladestand", en: "Charge" },
      describe: { de: "Wie voll der Akku ist: 0 leer, 0,2 fast leer, 0,75 gut geladen, 1 voll; als Balken auf ganze Balken aufgerundet.", en: "How full the battery is: 0 empty, 0.2 nearly empty, 0.75 well charged, 1 full; as bars, rounded up to whole bars." } },
    display: { type: "choice", options: ["bars", "fill"], default: "bars", label: { de: "Anzeige", en: "Display" },
      labels: { bars: { de: "Balken", en: "Bars" }, fill: { de: "Füllung", en: "Fill" } },
      describe: { de: "Balken: der Ladestand in getrennten Stufen wie auf vielen Handys; Füllung: ein durchgehender Streifen, so lang wie der Ladestand.", en: "Bars: the charge in separate steps as on many phones; fill: one continuous strip as long as the charge." } },
    segments: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Zahl der Balken", en: "Bar count" },
      describe: { de: "Zahl der Balken bei der Anzeige mit Balken: 3 grob, 4 üblich, 5 fein; bei der Füllung ohne Wirkung.", en: "Number of bars when the display shows bars: 3 coarse, 4 usual, 5 fine; no effect with the fill." } },
    height: { type: "number", min: 0.4, max: 0.65, step: 0.05, default: 0.5, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Dicke des Gehäuses als Anteil seiner Länge: 0,4 eine schlanke Batterie, 0,5 üblich, 0,65 ein dicker Block.", en: "Thickness of the case as a share of its length: 0.4 a slim battery, 0.5 usual, 0.65 a thick block." } },
  },
  presets: {
    full: { label: { de: "Voll", en: "Full" }, values: { level: 1 } },
    low: { label: { de: "Fast leer", en: "Low" }, values: { level: 0.2, display: "fill" } },
    slim: { label: { de: "Schmal", en: "Slim" }, values: { height: 0.4, segments: 3, level: 0.6 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const akku = (L: number): Part[] => {
      const H = p.height * L, parts: Part[] = [area(rect(0, 0, L, H, Math.min(1.5, 0.15 * H)))];
      // The terminal: a solid nub that starts inside the stroke of the right end, so the two read as one shape
      const tw = Math.max(1, 0.07 * L), th = Math.max(pen.width + 0.8, 0.45 * H);
      parts.push(dot(rect(L, (H - th) / 2, hw + tw, th, 0.4)));
      // The room inside: clear of the outline by CLEAR on every side
      const m = hw + CLEAR, iw = L - 2 * m, ih = H - 2 * m;
      if (iw < 2 || ih < 1.2) return parts;
      if (p.display === "bars") {
        const n = p.segments, g = CLEAR, bw = (iw - (n - 1) * g) / n, lit = Math.ceil(p.level * n - 1e-9);
        for (let i = 0; i < lit; i++) parts.push(detail(rect(m + i * (bw + g), m, bw, ih, 0.3), true));
      } else if (p.level * iw >= 1) parts.push(detail(rect(m, m, p.level * iw, ih, 0.3), true));
      return parts;
    };
    return largest(8, 22, pen, akku);
  },
});
