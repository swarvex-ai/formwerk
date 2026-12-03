import { line, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const umbrella = defineIcon({
  id: "umbrella", category: "objects",
  title: { de: "Schirm", en: "Umbrella" },
  description: {
    de: "Ein aufgespannter Regenschirm von der Seite mit Bogenrand, Stock und Griff; für Wetter, Regen, Versicherung, Schutz, Strand und Garderobe.",
    en: "An open umbrella seen from the side with a scalloped edge, a shaft and a handle; for weather, rain, insurance, protection, beaches and cloakrooms.",
  },
  params: {
    size: { type: "number", min: 14, max: 20, step: 0.5, default: 20, label: { de: "Größe", en: "Size" },
      describe: { de: "Breite des Schirmdachs in Rasterpunkten (von 24): 14 ein kleiner Schirm, 20 üblich; Stock und Griff wachsen mit, das Ganze bleibt im Raster.", en: "Width of the canopy in grid units (of 24): 14 a small umbrella, 20 usual; the shaft and handle grow with it, and the whole stays inside the grid." } },
    dome: { type: "number", min: 0.3, max: 0.55, step: 0.05, default: 0.45, label: { de: "Wölbung", en: "Dome" },
      describe: { de: "Höhe des Dachs als Anteil seiner Breite: 0,3 flach wie ein Sonnenschirm, 0,45 üblich, 0,55 hoch gewölbt wie ein Glockenschirm.", en: "Height of the canopy as a share of its width: 0.3 flat like a parasol, 0.45 usual, 0.55 a high dome like a bell umbrella." } },
    edge: { type: "choice", options: ["3", "4", "5", "flat"], default: "4", label: { de: "Rand", en: "Edge" },
      labels: { "3": { de: "Drei Bögen", en: "Three scallops" }, "4": { de: "Vier Bögen", en: "Four scallops" }, "5": { de: "Fünf Bögen", en: "Five scallops" }, flat: { de: "Gerade", en: "Flat" } },
      describe: { de: "Unterkante des Dachs: drei bis fünf Bögen zwischen den Speichenenden wie bei einem Regenschirm, oder gerade.", en: "Lower edge of the canopy: three to five scallops between the rib ends like on an umbrella, or straight." } },
    handle: { type: "choice", options: ["hook", "straight"], default: "hook", label: { de: "Griff", en: "Handle" },
      labels: { hook: { de: "Krücke", en: "Hook" }, straight: { de: "Gerade", en: "Straight" } },
      describe: { de: "Ein gebogener Griff, der nach links aufwärts zeigt, oder ein gerader Griff als dicker Knauf am Ende des Stocks.", en: "A curved handle that turns up to the left, or a straight handle as a thick grip at the end of the shaft." } },
  },
  presets: {
    rain: { label: { de: "Regen", en: "Rain" }, values: { edge: "4", handle: "hook" } },
    parasol: { label: { de: "Sonnenschirm", en: "Parasol" }, values: { dome: 0.3, edge: "5", handle: "straight" } },
    simple: { label: { de: "Schlicht", en: "Simple" }, values: { edge: "flat" } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const schirm = (w: number): Part[] => {
      // The canopy's tip at y = 0, its rim at y = H; the shaft runs down from the middle of the edge
      const n = p.edge === "flat" ? 0 : Number(p.edge), dm = (0.28 * w) / (n || 1), sp0 = (2 * 0.985 * (w / 2)) / (n || 1);
      // How high the dome stands above its rim at x, as a share of H
      const hoch = (x: number) => Math.sqrt(Math.max(0, 1 - ((2 * x) / w) ** 2)) - 0.174;
      // The room inside the canopy, between the dome and the crown of a scallop, keeps clear at every stroke: a flat
      // dome on a small umbrella stands up as far as that needs
      const frei = pen.width + CLEAR + 0.3, xm = n % 2 ? 0 : sp0 / 2;
      const H = Math.max(p.dome * w, (frei + (n ? 0.6 * dm : 0)) / hoch(xm));
      const kuppel = Array.from({ length: 17 }, (_, i): Pt => { const [x, y] = onCircle([0, 0], 1, -80 + i * 10); return [(w / 2) * x, H + H * y]; });
      // Each scallop bows up between two rib ends; the rim corners sit where the dome reaches the edge
      const [rw, unten] = kuppel[16], sp = (2 * rw) / (n || 1);
      // How far the edge rises above the rim at x: a scallop out towards the rim, where the dome comes down, bows up
      // only as far as the room above it allows
      const hebt = (x: number) => {
        if (!n) return 0;
        const k = Math.min(n - 1, Math.max(0, Math.floor((x + rw) / sp))), u = (x + rw) / sp - k;
        return Math.min(dm, Math.max(0, H * hoch(-rw + sp * (k + 0.5)) - frei)) * Math.sin(Math.PI * u);
      };
      const kante = Array.from({ length: 8 * n - 1 }, (_, i): Pt => { const x = rw - ((i + 1) * sp) / 8; return [x, unten - hebt(x)]; });
      const teile: Part[] = [area(polygon(...kuppel, ...kante))];
      // Out at each rim corner the room between the dome and the edge narrows to nothing: it is solid from the corner
      // in to where the room inside is clear at 24 px
      let xf = rw;
      while (xf > 0 && H * hoch(xf) - hebt(xf) < frei) xf -= 0.05;
      for (const s of [-1, 1]) {
        const oben = kuppel.filter(([x]) => s * x > xf).map(([x, y]): Pt => [x, y]), rand = kante.filter(([x]) => s * x > xf);
        const innen: Pt[] = [[s * xf, unten - H * hoch(xf)], [s * xf, unten - hebt(s * xf)]];
        teile.push(dot(polygon(...(s > 0 ? [innen[0], ...oben, ...rand, innen[1]] : [innen[1], ...rand, ...oben, innen[0]]))));
      }
      // A short finial above the tip
      teile.push(stroke(line([0, 0], [0, -Math.max(1.2, 0.08 * w)])));
      // The shaft from the edge's middle; the edge there is a rib end (even count) or a scallop's crown (odd)
      const y0 = unten - hebt(0), L = 0.5 * w, yb = unten + L;
      if (p.handle === "hook") {
        const rh = Math.max(0.12 * w, hw + CLEAR / 2 + 0.5);
        teile.push(stroke(line([0, y0], [0, yb], ...Array.from({ length: 8 }, (_, i) => onCircle([-rh, yb], rh, 90 + (i + 1) * 22.5)))));
      } else {
        // A solid grip; the shaft runs into its middle so the two read as one
        const gw = pen.width + 1.4, gl = Math.max(0.2 * w, gw + 1);
        teile.push(stroke(line([0, y0], [0, yb - gl / 2])), dot(rect(-gw / 2, yb - gl, gw, gl, gw / 2)));
      }
      return teile;
    };
    return largest(10, p.size, pen, schirm);
  },
});
