import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { largest } from "../shared";

export const martialBeltIcon = defineIcon({
  id: "martial-belt-icon", category: "objects",
  title: { de: "Gürtel für Kampfsport", en: "Martial arts belt" },
  description: {
    de: "Ein gebundener Gürtel für Karate, Judo und Taekwondo als Zeichen für Kampfsport, Dojo, Ränge, Prüfungen und Kurse: ein Band mit dem Knoten in der Mitte und zwei herabhängenden Enden, auf Wunsch mit Streifen für den Rang.",
    en: "A tied belt for karate, judo and taekwondo as a sign for martial arts, dojos, ranks, gradings and classes: a band with the knot in the middle and two hanging ends, with rank stripes if you like.",
  },
  params: {
    width: { type: "number", min: 13, max: 20, step: 0.5, default: 19, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge des waagerechten Bands in Rasterpunkten (von 24): 13 kurz, 19 üblich, 20 fast über die ganze Breite; das Ganze wird so groß gezeichnet, wie es passt.", en: "Length of the level band in grid units (of 24): 13 short, 19 usual, 20 almost the whole width; the whole is drawn as large as it fits." } },
    band: { type: "number", min: 3, max: 5, step: 0.5, default: 3.5, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Stoffs in Rasterpunkten, für Band und Enden: 3 ein schmaler Gürtel, 3,5 üblich, 5 ein breiter; der Knoten wird etwa doppelt so breit.", en: "Width of the cloth in grid units, for the band and the ends: 3 a narrow belt, 3.5 usual, 5 a wide one; the knot is about twice as wide." } },
    ends: { type: "number", min: 5, max: 10, step: 0.5, default: 9, label: { de: "Enden", en: "Ends" },
      describe: { de: "Länge der herabhängenden Enden unter dem Knoten in Rasterpunkten: 5 kurz gebunden, 9 üblich, 10 lange Enden.", en: "Length of the hanging ends below the knot in grid units: 5 tied short, 9 usual, 10 long ends." } },
    spread: { type: "number", min: 0, max: 35, step: 5, default: 25, unit: "°", label: { de: "Spreizung", en: "Spread" },
      describe: { de: "Wie weit jedes Ende von der Senkrechten nach außen fällt: 0° gerade nebeneinander, 25° üblich nach einem festen Knoten, 35° weit gespreizt.", en: "How far each end falls outwards from the vertical: 0° straight side by side, 25° usual after a firm knot, 35° spread wide." } },
    stripes: { type: "integer", min: 0, max: 2, default: 0, label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Rangstreifen quer über das rechte Ende: 0 keine, 1 oder 2 wie bei Zwischengraden oder Dan-Graden; kurze oder weit gespreizte Enden fassen nur einen, bei kräftigem Strich auch lange.", en: "Rank stripes across the right end: 0 none, 1 or 2 as for intermediate grades or dan grades; short or widely spread ends hold only one, at a bold stroke long ones too." } },
  },
  presets: {
    "black-belt": { label: { de: "Schwarzgurt", en: "Black belt" }, values: { stripes: 2, ends: 10, spread: 15 } },
    straight: { label: { de: "Gerade Enden", en: "Straight ends" }, values: { spread: 0, ends: 7 } },
    wide: { label: { de: "Breiter Gürtel", en: "Wide belt" }, values: { band: 5, ends: 7 } },
    solid: { label: { de: "Gefüllt", en: "Solid" }, values: { style: "filled", stripes: 1 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, a = (p.spread * Math.PI) / 180, sin = Math.sin(a), cos = Math.cos(a);
    const teile = (k: number): Part[] => {
      // The cloth keeps room inside its outline at every stroke; straight ends part far enough for a clear notch
      // between them, spread ones meet under the knot, which is as wide as both ends
      const T = Math.max(p.band * k, pen.width + 1.3), auf = Math.max(1.1 * k, 1);
      const g = Math.max(0, hw + 0.9 - 1.2 * Math.tan(a)), kh = g + T / cos;
      const L = Math.max((p.width / 2) * k, kh + pen.width + 1.2), E = Math.max(p.ends * k, T * Math.tan(a) + pen.width + 1.3), yt = -T / 2 - auf, yb = T / 2 + auf;
      // The right end: from the lower edge of the knot along its slant, cut square at the bottom, long enough on its outer
      // side for room inside
      const p4: Pt = [g + E * sin, yb + E * cos], p3: Pt = [p4[0] + T * cos, p4[1] - T * sin];
      const rechts: Pt[] = [[kh, -T / 2], [L, -T / 2], [L, T / 2], [kh, T / 2], ...(a > 0 ? [[kh, yb] as Pt] : []), p3, p4, [g, yb]];
      const links = rechts.slice(0, g > 0 ? undefined : -1).reverse().map(([x, y]): Pt => [-x, y]);
      const teil: Part[] = [area(polygon([-kh, yt], [kh, yt], ...rechts, ...links))];
      // The sides of the knot across the band, and where the ends come out below it; filled, cuts beside its sides and
      // below it part the knot from the band and the ends
      if (p.style === "filled") {
        const w = 1.2, u = hw + 0.3, x = kh + w * Math.tan(a) + hw + 0.3;
        for (const s of [-1, 1]) {
          const x0 = s * (kh - 0.15), x1 = s * (kh + w);
          teil.push(detail(polygon([x0, yt - u], [x1, yt - u], [x1, yb + 0.2], [x0, yb + 0.2]), true));
        }
        teil.push(detail(polygon([-x, yb - 0.15], [x, yb - 0.15], [x, yb + w], [-x, yb + w]), true));
      } else for (const s of [-1, 1]) {
        teil.push(detail(line([s * kh, -T / 2], [s * kh, T / 2])));
        if (g > 0 || a > 0) teil.push(detail(line([s * g, yb], [s * kh, yb])));
      }
      // Rank stripes across the right end, parallel to its cut, as many as its length holds with a clear gap below the
      // knot; filled, they cut right through the end, below the cut under the knot
      const schritt = pen.width + 1, ueber = p.style === "filled" ? hw + 0.6 : 0;
      const frei = E - T * Math.tan(a) - (p.style === "filled" ? 1.2 + hw + 0.9 : schritt);
      const zahl = Math.min(p.stripes, Math.floor(frei / schritt + 1e-6));
      for (let i = 1; i <= zahl; i++) {
        const q: Pt = [p4[0] - i * schritt * sin - ueber * cos, p4[1] - i * schritt * cos + ueber * sin], l = T + 2 * ueber;
        teil.push(detail(line(q, [q[0] + l * cos, q[1] - l * sin])));
      }
      return teil;
    };
    return largest(0.3, 1, pen, teile);
  },
});
