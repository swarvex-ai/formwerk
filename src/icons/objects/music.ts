import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const music = defineIcon({
  id: "music", category: "objects",
  title: { de: "Musik", en: "Music" },
  description: {
    de: "Eine Musiknote: eine Viertel- oder Achtelnote mit Fähnchen, oder zwei Noten mit einem oder zwei Balken, für Musik, Klang, Wiedergabelisten, Lieder, Konzerte und Tonaufnahmen.",
    en: "A music note: a quarter or eighth note with a flag, or two notes joined by one or two beams, for music, sound, playlists, songs, concerts and recordings.",
  },
  params: {
    note: { type: "choice", options: ["quarter", "eighth", "beamed", "sixteenths"], default: "beamed", label: { de: "Note", en: "Note" },
      labels: { quarter: { de: "Viertel", en: "Quarter" }, eighth: { de: "Achtel", en: "Eighth" }, beamed: { de: "Zwei Achtel", en: "Two eighths" }, sixteenths: { de: "Zwei Sechzehntel", en: "Two sixteenths" } },
      describe: { de: "Welche Note: eine Viertelnote mit Hals, eine Achtelnote mit Fähnchen, zwei Achtel mit einem Balken (das übliche Musikzeichen) oder zwei Sechzehntel mit zwei Balken.", en: "Which note: a quarter note with a stem, an eighth note with a flag, two eighths joined by one beam (the usual music sign) or two sixteenths joined by two beams." } },
    height: { type: "number", min: 14, max: 20, step: 1, default: 18, label: { de: "Höhe", en: "Height" },
      describe: { de: "Länge des Notenhalses mit Kopf in Rasterpunkten (von 24): 14 gedrungen, 18 üblich, 20 schlank und hoch.", en: "Length of the stem with its head in grid units (of 24): 14 stocky, 18 usual, 20 slim and tall." } },
    head: { type: "number", min: 0.3, max: 0.45, step: 0.05, default: 0.35, label: { de: "Notenkopf", en: "Note head" },
      describe: { de: "Breite des Notenkopfs als Anteil der Höhe: 0,3 ein kleiner Kopf, 0,35 üblich, 0,45 ein großer runder Kopf.", en: "Width of the note head as a share of the height: 0.3 a small head, 0.35 usual, 0.45 a large round head." } },
    tilt: { type: "number", min: 0, max: 30, step: 5, default: 20, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie schräg der ovale Notenkopf liegt, in Grad: 0 waagerecht, 20 wie im Notensatz üblich, 30 stark geneigt.", en: "How far the oval note head is tilted, in degrees: 0 level, 20 as usual in printed music, 30 steeply tilted." } },
    rise: { type: "number", min: 0, max: 4, step: 1, default: 2, label: { de: "Anstieg", en: "Rise" },
      describe: { de: "Bei zwei Noten: wie viel höher die rechte Note steht, in Rasterpunkten; der Balken steigt mit. 0 gleich hoch, 2 üblich, 4 ein großer Schritt.", en: "With two notes: how much higher the right note sits, in grid units; the beam rises with it. 0 the same pitch, 2 usual, 4 a big step." } },
  },
  presets: {
    music: { label: { de: "Musik", en: "Music" }, values: { note: "beamed" } },
    note: { label: { de: "Einzelnote", en: "Single note" }, values: { note: "eighth", height: 19 } },
    quarter: { label: { de: "Viertel", en: "Quarter" }, values: { note: "quarter", head: 0.4 } },
    fast: { label: { de: "Schnell", en: "Fast" }, values: { note: "sixteenths", rise: 3 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, two = p.note === "beamed" || p.note === "sixteenths", t = (p.tilt * Math.PI) / 180;
    const note = (h: number): Part[] => {
      // The head: an oval tilted upwards to the right, wide enough that its inside stays open at the boldest pen
      const rx = Math.max((p.head * h) / 2, pen.width + 1.2), ry = Math.max(0.66 * rx, hw + 1.1);
      const right = Math.sqrt(rx * rx * Math.cos(t) ** 2 + ry * ry * Math.sin(t) ** 2);
      const oval = (cx: number, cy: number) => polygon(...Array.from({ length: 24 }, (_, i): Pt => {
        const a = (i * Math.PI) / 12, x = rx * Math.cos(a), y = ry * Math.sin(a);
        return [cx + x * Math.cos(t) + y * Math.sin(t), cy - x * Math.sin(t) + y * Math.cos(t)];
      }));
      // The stem runs up from the rightmost point of the head, where it meets the outline at a right angle
      const yAt = (cy: number) => cy - (rx * rx - ry * ry) * Math.sin(t) * Math.cos(t) / right;
      if (!two) {
        const cy = h - ry, sx = right, teile: Part[] = [area(oval(0, cy)), stroke(line([sx, yAt(cy)], [sx, 0]))];
        if (p.note === "eighth") {
          // The flag leaves the stem across it, then swings down; its end stays clear of the stem
          const f = 0.45 * h, w = Math.max(0.42 * f, pen.width + CLEAR + 1.2);
          teile.push(stroke(line(...Array.from({ length: 9 }, (_, i): Pt => {
            const u = i / 8, a = (u * Math.PI) / 2;
            return [sx + w * Math.sin(a) * (1 - 0.25 * u * u), f * (1 - Math.cos(a)) * 0.9 + 0.1 * f * u];
          }))));
        }
        return teile;
      }
      // Two notes: the right one higher by the rise, the beam joins the tops of both stems. The rise stops where the
      // right head would come closer to the lowest beam than a clear gap (the beam drops towards the head's left side)
      const d = p.note === "sixteenths" ? pen.width + CLEAR + 0.4 : 0, up = Math.sqrt(rx * rx * Math.sin(t) ** 2 + ry * ry * Math.cos(t) ** 2);
      const dx = Math.max(2 * right + pen.width + CLEAR + 2, 0.55 * h);
      const rise = Math.max(0, Math.min(p.rise, (h - ry - up - d - pen.width - CLEAR - 1) / (1 + (2 * right) / dx)));
      const cyl = h - ry, cyr = h - ry - rise;
      const top = (x: number) => rise - (rise * x) / dx;
      const teile: Part[] = [area(oval(0, cyl)), area(oval(dx, cyr)),
        stroke(line([right, yAt(cyl)], [right, top(0)])), stroke(line([dx + right, yAt(cyr)], [dx + right, top(dx)])),
        stroke(line([right, top(0)], [dx + right, top(dx)]))];
      if (d > 0) {
        teile.push(stroke(line([right, top(0) + d], [dx + right, top(dx) + d])));
      }
      return teile;
    };
    return largest(10, p.height, pen, note);
  },
});
