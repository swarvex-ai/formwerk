import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, type Part } from "../define";
import { largest, turn } from "../shared";

export const razor = defineIcon({
  id: "razor", category: "objects",
  title: { de: "Rasierer", en: "Razor" },
  description: {
    de: "Ein Rasierhobel, schräg gestellt: der Kopf quer über einem geraden Griff, auf Wunsch mit Knauf am Fuß; für Rasieren, Barbiere, Bad, Körperpflege und Friseure.",
    en: "A safety razor at a slant: the head across a straight handle, with a knob at its foot if you like; for shaving, barbers, bathrooms, grooming and hairdressers.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 60, step: 10, default: 40, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel des Rasierers in Grad: 0 steht der Griff aufrecht mit dem Kopf oben, 40 die übliche Schräge, 60 stark geneigt.", en: "Angle of the razor in degrees: 0 the handle stands upright with the head at the top, 40 the usual slant, 60 leaning far." } },
    handle: { type: "number", min: 0.6, max: 0.85, step: 0.05, default: 0.75, label: { de: "Griff", en: "Handle" },
      describe: { de: "Länge des Griffs als Anteil der Größe des Zeichens: 0,6 ein kurzer Reisehobel, 0,75 üblich, 0,85 ein langer Griff.", en: "Length of the handle as a share of the icon's size: 0.6 a short travel razor, 0.75 usual, 0.85 a long handle." } },
    head: { type: "number", min: 0.35, max: 0.6, step: 0.05, default: 0.5, label: { de: "Kopfbreite", en: "Head width" },
      describe: { de: "Breite des Kopfs quer über dem Griff als Anteil der Größe des Zeichens: 0,35 schmal, 0,5 üblich, 0,6 ein breiter Kopf.", en: "Width of the head across the handle as a share of the icon's size: 0.35 narrow, 0.5 usual, 0.6 a wide head." } },
    cap: { type: "choice", options: ["flat", "domed"], default: "domed", label: { de: "Kappe", en: "Cap" },
      labels: { flat: { de: "Flach", en: "Flat" }, domed: { de: "Gewölbt", en: "Domed" } },
      describe: { de: "Flach: der Kopf ist ein gerader Balken; gewölbt: seine Oberseite ist zu einem flachen Bogen gerundet wie bei den meisten Rasierhobeln.", en: "Flat: the head is a straight bar; domed: its top is rounded into a low arch like on most safety razors." } },
    knob: { type: "boolean", default: true, label: { de: "Knauf", en: "Knob" },
      describe: { de: "An: ein breiterer Knauf am Fuß des Griffs. Aus: der Griff endet gerade.", en: "On: a wider knob at the foot of the handle. Off: the handle ends straight." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { cap: "domed", knob: true } },
    disposable: { label: { de: "Einwegrasierer", en: "Disposable" }, values: { cap: "flat", knob: false, head: 0.4, handle: 0.85, tilt: 30 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
  },
  build(p, pen) {
    // The handle is wide enough that its outline keeps clear paper inside at every stroke
    const breit = Math.max(2.5, pen.width + 1.5), b = breit / 2, ende = Math.min(b, 1.2);
    const rasierer = (L: number): Part[] => {
      // Upright, y down: the head's bottom edge at y = 0, the handle hanging below it, turned about the origin
      const stiel = p.handle * L, drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      const w = (p.head * L) / 2, hoch = Math.max(pen.width + 2.25, 0.12 * L), f = Math.min(0.8, hoch * 0.2);
      // The domed cap rises by a quarter of the head's height over its middle
      const bogen = p.cap === "domed" ? hoch / 4 : 0, kopf: Pt[] = [[-w, -hoch + f + bogen], [-w + f, -hoch + bogen]];
      for (let i = 1; i < 8; i++) { const x = -w + f + ((2 * w - 2 * f) * i) / 8; kopf.push([x, -hoch + bogen * (1 - Math.sin((Math.PI * i) / 8))]); }
      kopf.push([w - f, -hoch + bogen], [w, -hoch + f + bogen], [w, -f], [w - f, 0], [-w + f, 0], [-w, -f]);
      const teile: Part[] = [area(polygon(...drehen(kopf)))];
      if (!p.knob) {
        teile.push(area(polygon(...drehen([[-b, 0], [b, 0], [b, stiel - ende], [b - ende, stiel], [-b + ende, stiel], [-b, stiel - ende]]))));
        return teile;
      }
      const knauf = Math.max(pen.width + 2, 0.12 * L), kb = b + 0.75;
      teile.push(
        area(polygon(...drehen([[-b, 0], [b, 0], [b, stiel - knauf], [-b, stiel - knauf]]))),
        area(polygon(...drehen([[-kb, stiel - knauf], [kb, stiel - knauf], [kb, stiel - ende], [kb - ende, stiel], [-kb + ende, stiel], [-kb, stiel - ende]]))),
      );
      return teile;
    };
    return largest(10, 30, pen, rasierer);
  },
});
