import { arc, circle } from "../../core/vector";
import { area, defineIcon, detail, dot, hole, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const disc = defineIcon({
  id: "disc", category: "objects",
  title: { de: "Schallplatte oder CD", en: "Disc" },
  description: {
    de: "Eine Schallplatte mit ihrem hellen Etikett und Rillen, oder eine CD mit kleinem Loch und Glanz: für Musik, Alben, Plattenläden, Wiedergabelisten und Aufnahmen.",
    en: "A record with its light label and grooves, or a CD with a small hole and a shine: for music, albums, record shops, playlists and recordings.",
  },
  params: {
    kind: { type: "choice", options: ["vinyl", "cd"], default: "vinyl", label: { de: "Art", en: "Kind" },
      labels: { vinyl: { de: "Schallplatte", en: "Vinyl" }, cd: { de: "CD", en: "CD" } },
      describe: { de: "Schallplatte: ein großes helles Etikett mit dem Mittelstift; CD: ein kleines leeres Loch in der Mitte, mit einem Ring darum, wo der Strich Platz lässt.", en: "Vinyl: a large light label with the centre pin; CD: a small empty hole in the middle, with a ring around it where the stroke leaves room." } },
    label: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.35, label: { de: "Etikett", en: "Label" },
      describe: { de: "Halbmesser des Etiketts (bei der CD des Rings um das Loch, wo er Platz hat) als Anteil vom Halbmesser der Scheibe: 0,3 klein mit viel Platz für Rillen, 0,35 üblich, 0,5 groß.", en: "Radius of the label (on a CD, of the ring around the hole, where it has room) as a share of the disc's radius: 0.3 small with room for grooves, 0.35 usual, 0.5 large." } },
    grooves: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Rillen", en: "Grooves" },
      describe: { de: "Wie viele Bögen als Rillen oder Glanz zwischen Etikett und Rand, je oben links und unten rechts: 0 keine, 1 üblich, 2 nur wo ein feiner Strich Platz lässt.", en: "How many arcs as grooves or shine between the label and the rim, each at the top left and bottom right: 0 none, 1 usual, 2 only where a fine stroke leaves room." } },
    span: { type: "number", min: 30, max: 110, step: 10, default: 70, unit: "°", label: { de: "Bogenlänge", en: "Arc length" },
      describe: { de: "Wie weit jeder Rillenbogen um die Scheibe reicht, in Grad: 30° ein kurzer Glanzstrich, 70° üblich, 110° fast ein Drittel der Scheibe.", en: "How far each groove arc reaches around the disc, in degrees: 30° a short glint, 70° usual, 110° almost a third of the disc." } },
  },
  presets: {
    record: { label: { de: "Langspielplatte", en: "Long player" }, values: { kind: "vinyl", span: 90, style: "filled" } },
    single: { label: { de: "Single", en: "Single" }, values: { kind: "vinyl", label: 0.5, grooves: 0 } },
    cd: { label: { de: "CD", en: "CD" }, values: { kind: "cd", label: 0.3, span: 50, style: "duotone" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (R: number): Part[] => {
      const teile: Part[] = [area(circle([0, 0], R))];
      const L = p.label * R;
      // The inner edge of the arcs: the label's rim on vinyl, the ring around the hole on a CD, or the hole without it
      let innen = L;
      if (p.kind === "vinyl") {
        teile.push(hole(circle([0, 0], L)));
        // The centre pin, only where it keeps clear of the label's rim
        const d = Math.max(0.7, 0.45 * w);
        if (L - hw - d >= CLEAR) teile.push(dot(circle([0, 0], d)));
      } else {
        const h = Math.max(hw + 0.9, 0.2 * R);
        if (L - h - w >= CLEAR) teile.push(detail(circle([0, 0], L)));
        else innen = h;
        teile.push(hole(circle([0, 0], h)));
      }
      // Grooves: evenly between the inner edge and the rim, as many as fit: one keeps 1 grid unit to both sides, two keep
      // CLEAR (at 1 the pixels of two grooves close up; the legibility test asks for 0.8)
      const a = innen + hw, b = R - hw, raum = b - a;
      let n = p.grooves;
      while (n > 0 && raum < n * w + (n + 1) * (n > 1 ? CLEAR : 1)) n--;
      for (let k = 1; k <= n; k++) {
        const r = a + (raum * k) / (n + 1);
        for (const mitte of [315, 135]) teile.push(detail(arc([0, 0], r, mitte - p.span / 2, mitte + p.span / 2)));
      }
      return teile;
    };
    return largest(5, 11, pen, bild);
  },
});
