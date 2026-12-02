import { circle, line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const fishhook = defineIcon({
  id: "fishhook", category: "objects",
  title: { de: "Angelhaken", en: "Fishhook" },
  description: {
    de: "Ein Angelhaken mit Öhr, geradem Schenkel und rundem Bogen, dessen Spitze wieder nach oben zeigt, wahlweise mit Widerhaken und angeknoteter Schnur; für Angeln, Häfen, Köder und Fischerei.",
    en: "A fishhook with an eye, a straight shank and a round bend whose point turns back up, optionally with a barb and a tied line; for fishing, harbours, bait and fisheries.",
  },
  params: {
    shank: { type: "number", min: 6, max: 12, step: 0.5, default: 10, label: { de: "Schenkel", en: "Shank" },
      describe: { de: "Länge des geraden Schenkels vom Öhr bis zum Bogen in Rasterpunkten (von 24): 6 kurz wie ein Drillingshaken, 10 üblich, 12 lang wie ein Wurmhaken; wird kürzer, wenn sonst nichts mehr ins Raster passt.", en: "Length of the straight shank from the eye to the bend in grid units (of 24): 6 short like a treble hook, 10 usual, 12 long like a worm hook; gets shorter where nothing else would fit the grid." } },
    gape: { type: "number", min: 5.5, max: 9, step: 0.5, default: 7, label: { de: "Bogenweite", en: "Gape" },
      describe: { de: "Abstand zwischen Schenkel und Spitze in Rasterpunkten: 5,5 eng wie ein feiner Haken, 7 üblich, 9 weit wie ein Karpfenhaken.", en: "Distance between the shank and the point in grid units: 5.5 narrow like a fine hook, 7 usual, 9 wide like a carp hook." } },
    barb: { type: "boolean", default: true, label: { de: "Widerhaken", en: "Barb" },
      describe: { de: "An: die Spitze trägt einen Widerhaken nach innen. Aus: ein glatter Haken ohne Widerhaken, der sich leicht lösen lässt, wenn der Fisch wieder ins Wasser kommt.", en: "On: the point carries a barb on its inner side. Off: a smooth barbless hook as used for catch and release." } },
    line: { type: "boolean", default: false, label: { de: "Schnur", en: "Line" },
      describe: { de: "An: eine Schnur ist ans Öhr geknotet und läuft nach oben aus dem Bild; der Haken wird dafür etwas kleiner. Aus: nur der Haken.", en: "On: a line is tied to the eye and runs up out of the picture; the hook gets a little smaller for it. Off: only the hook." } },
  },
  presets: {
    hook: { label: { de: "Angelhaken", en: "Fishhook" }, values: { barb: true, line: false } },
    "barbless-hook": { label: { de: "Schonhaken", en: "Barbless hook" }, values: { barb: false, gape: 6, shank: 8 } },
    "tied-hook": { label: { de: "Haken an der Schnur", en: "Tied hook" }, values: { line: true, gape: 8 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, R = p.gape / 2;
    // The eye is an open ring like the anchor's: its hole stays at least 2.5 wide at every stroke
    const rr = Math.max(1.6, (2.5 + pen.width) / 2);
    const haken = (s: number): Part[] => {
      // Eye centre at y = 0 on the shank x = 0; the bend's centre sits s below the eye, one radius left of the shank
      const unten = rr + s, px = -2 * R, fuss = unten - R * 0.8;
      // Shank, bend and point are one stroke, so sharp corners leave no square caps sticking out where they meet
      const bogen = Array.from({ length: 13 }, (_, i): Pt => onCircle([-R, unten], R, 90 + i * 15));
      const parts: Part[] = [area(circle([0, 0], rr))];
      const zug = (ende: number) => stroke(line([0, rr], ...bogen, [px, ende]));
      if (p.barb) {
        // A solid arrowhead on the point: pointed on its axis, the barb sticking out on the inner side with a level
        // underside, so no narrow wedge of paper forms under it; the point's stroke ends just inside it
        const bw = Math.min(hw + 1.4, 2 * R - pen.width - CLEAR - 0.3 - hw), spitze = fuss - pen.width - 2.2;
        parts.push(zug(fuss + hw + 0.5));
        parts.push(dot(polygon([px, spitze], [px + hw + bw, fuss], [px + hw, fuss], [px + hw, fuss + hw + 0.5], [px - hw, fuss + hw + 0.5], [px - hw, fuss])));
      } else parts.push(zug(fuss - 1));
      if (p.line) parts.push(stroke(line([0, -rr], [0, -rr - 5])));
      return parts;
    };
    return largest(4, p.shank, pen, haken);
  },
});
