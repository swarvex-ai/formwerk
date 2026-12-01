import { line, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const spool = defineIcon({
  id: "spool", category: "objects",
  title: { de: "Garnrolle", en: "Spool" },
  description: {
    de: "Eine Garnrolle für Nähen, Schneiderei und Handarbeit: zwei breite Scheiben oben und unten, dazwischen das aufgewickelte Garn in Reihen und ein loses Fadenende, das sich oben abwickelt und rechts herabhängt.",
    en: "A spool of thread for sewing, tailoring and crafts: two wide flanges at the top and bottom, the wound thread between them in rows, and a loose thread end unwinding from the top and hanging down to the right.",
  },
  params: {
    width: { type: "number", min: 0.7, max: 1.3, step: 0.1, default: 1, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Scheiben im Verhältnis zur Höhe: 0,7 schlank wie eine Spule für die Nähmaschine, 1 so breit wie hoch, 1,3 breit und flach.", en: "Width of the flanges relative to the height: 0.7 slim like a sewing machine bobbin, 1 as wide as tall, 1.3 wide and flat." } },
    fill: { type: "number", min: 0.5, max: 0.9, step: 0.1, default: 0.8, label: { de: "Garnmenge", en: "Thread amount" },
      describe: { de: "Wie dick das Garn aufgewickelt ist, im Verhältnis zur Scheibe: 0,5 fast leer, 0,8 üblich, 0,9 bis kurz vor den Rand voll.", en: "How thick the wound thread is relative to the flanges: 0.5 nearly empty, 0.8 usual, 0.9 full almost to the rim." } },
    rows: { type: "integer", min: 0, max: 3, step: 1, default: 2, label: { de: "Wicklungen", en: "Rows" },
      describe: { de: "Sichtbare Wicklungsreihen auf dem Garn: 0 glatt, 2 üblich, 3 dicht; bei dicken Strichen passen weniger.", en: "Visible rows of winding on the thread: 0 smooth, 2 usual, 3 dense; fewer fit at heavy strokes." } },
    thread: { type: "boolean", default: true, label: { de: "Fadenende", en: "Thread end" },
      describe: { de: "Das lose Fadenende, das sich von der obersten Wicklung abwickelt und rechts neben der Rolle nach unten hängt.", en: "The loose thread end unwinding from the top row and hanging down to the right of the spool." } },
  },
  presets: {
    spool: { label: { de: "Garnrolle", en: "Spool" }, values: { width: 1, fill: 0.8, rows: 2, thread: true } },
    bobbin: { label: { de: "Spule", en: "Bobbin" }, values: { width: 0.7, fill: 0.9, rows: 3, thread: false } },
    cotton: { label: { de: "Nähgarn", en: "Cotton reel" }, values: { width: 1.3, fill: 0.7, rows: 3 } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, s = w + CLEAR;
    const baue = (H: number): Part[] => {
      const fw = (p.width * H) / 2, cw = Math.max(fw * p.fill, hw + CLEAR), top = 12 - H / 2, bot = 12 + H / 2;
      // Flanges as strokes; the thread between them is an area whose top and bottom lie on the flange lines
      const teile: Part[] = [area(rect(12 - cw, top, 2 * cw, H)), stroke(line([12 - fw, top], [12 + fw, top])), stroke(line([12 - fw, bot], [12 + fw, bot]))];
      let n = p.rows;
      while (n > 0 && (n + 1) * s > H) n--;
      // Rows of winding run from side to side of the thread, so the bands between them read as wound thread
      // (filled: the cut overshoots the sides a little, or a round cap leaves a hairline bridge at each end)
      const ov = p.style === "filled" && pen.corners === "round" ? Math.max(0.45, w / 4) : 0;
      for (let k = 0; k < n; k++) {
        const y = top + ((k + 1) * H) / (n + 1);
        // (the row the thread leaves from stops short of the right side in the filled style, so the side holds the thread)
        const r = k === 0 && p.thread && p.style === "filled" ? -(hw + 1.0) : ov;
        teile.push(detail(line([12 - cw - ov, y], [12 + cw + r, y])));
      }
      if (p.thread) {
        // Unwinding from the top row (or below the top flange without rows), out past the flange tip and down beside the spool
        const ya = n > 0 ? top + H / (n + 1) : top + s, x = 12 + fw + s, a: Pt = [12 + cw, ya], b: Pt = [x, ya], d: Pt = [x + 0.5, bot];
        const pts: Pt[] = [];
        for (let i = 0; i <= 12; i++) {
          const t = i / 12;
          pts.push([(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * d[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * d[1]]);
        }
        teile.push(stroke(line(...pts)));
      }
      return teile;
    };
    return largest(8, 20, pen, baue);
  },
});
