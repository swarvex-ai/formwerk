import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const trafficCone = defineAsset({
  id: "traffic-cone", category: "props",
  title: { de: "Leitkegel", en: "Traffic cone" },
  description: {
    de: "Ein Leitkegel aus orangem Kunststoff auf einem schwarzen Gummifuß, mit weißen Reflexstreifen und einem offenen Kopf; für Baustellen, Straßen, Parkplätze und Übungsplätze.",
    en: "A traffic cone of orange plastic on a black rubber foot, with white reflective bands and an open top; for road works, streets, car parks and training grounds.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 1, step: 0.05, default: 0.75, unit: "m",
      describe: { de: "Höhe vom Boden bis zum Kopf: 0,3 m ein Übungshütchen, 0,5 m auf dem Parkplatz, 0,75 m an Baustellen, 1 m an Schnellstraßen.", en: "Height from the floor to the top: 0.3 m a training cone, 0.5 m in a car park, 0.75 m at road works, 1 m on a motorway." } },
    base: { type: "number", label: { de: "Fuß", en: "Foot" }, min: 0.2, max: 0.5, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Breite des Fußes: 0,2 m klein, 0,38 m üblich, 0,5 m breit und standfest; der Kegel unten ist knapp drei Viertel davon.", en: "Width of the foot: 0.2 m small, 0.38 m usual, 0.5 m wide and steady; the cone's bottom is just under three quarters of it." } },
    slim: { type: "number", label: { de: "Schlankheit", en: "Slimness" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Wie spitz der Kegel zuläuft: 0 ein breiter, stumpfer Kegel, 0,5 üblich, 1 schlank mit schmalem Kopf.", en: "How sharply the cone tapers: 0 a broad, blunt cone, 0.5 usual, 1 slender with a narrow top." } },
    bands: { type: "number", label: { de: "Streifen", en: "Bands" }, min: 0, max: 3, step: 1, default: 2,
      describe: { de: "Weiße Reflexstreifen um den Kegel: 0 keine, 1 ein breiter oben, 2 wie an Baustellen, 3 an hohen Kegeln.", en: "White reflective bands around the cone: 0 none, 1 one wide band near the top, 2 as at road works, 3 on tall cones." } },
    foot: { type: "choice", label: { de: "Fußform", en: "Foot shape" }, options: ["square", "round"],
      labels: { square: { de: "Eckig", en: "Square" }, round: { de: "Rund", en: "Round" } }, default: "square",
      describe: { de: "Form des Gummifußes: eckig wie an der Straße oder rund wie bei Sporthütchen.", en: "Shape of the rubber foot: square as on the road or round as on sports cones." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#ef6a1f",
      describe: { de: "Farbe des Kegels: Orange #ef6a1f, Rot #d23a2a, Gelb #f2c230, Blau #2f6fb8.", en: "Colour of the cone: orange #ef6a1f, red #d23a2a, yellow #f2c230, blue #2f6fb8." } },
    band: { type: "color", label: { de: "Streifenfarbe", en: "Band colour" }, default: "#f2f2ee",
      describe: { de: "Farbe der Streifen: Weiß #f2f2ee, Silber #c9cdd2, Schwarz #26282b.", en: "Colour of the bands: white #f2f2ee, silver #c9cdd2, black #26282b." } },
  },
  presets: {
    "road-works": { label: { de: "Baustelle", en: "Road works" }, values: { height: 0.75, bands: 2 } },
    motorway: { label: { de: "Schnellstraße", en: "Motorway" }, values: { height: 1, base: 0.45, bands: 3, slim: 0.7 } },
    "car-park": { label: { de: "Parkplatz", en: "Car park" }, values: { height: 0.5, base: 0.3, bands: 1 } },
    training: { label: { de: "Übungshütchen", en: "Training cone" }, values: { height: 0.3, base: 0.22, bands: 0, slim: 0.2, foot: "round", colour: "#f2c230" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 3000, drawCalls: 3 },
  build(p) {
    // The cone is hollow plastic and the foot a ribbed rubber mat: effective densities give 2–4 kg at road size
    const kegel = material("plastic", p.colour, 1, 180), streifen = material("plastic", p.band, 1, 180);
    const gummi = material("plastic", "#26282b", 1, 700);
    const t = new Parts();
    const H = p.height, B = p.base, fuss = Math.min(0.035, 0.03 + 0.01 * (B - 0.2));
    // Cone radius at its foot and its top: the top narrows with slim, never below a 2.2 cm opening
    const r0 = B * 0.36, r1 = Math.max(0.022, r0 * (0.32 - 0.2 * p.slim));
    const y0 = fuss, h = H - fuss;
    const r = (y: number) => r0 + (r1 - r0) * ((y - y0) / h);
    if (p.foot === "square") {
      t.add(gummi, rounded(B, fuss, B, 0.012, 0, fuss / 2, 0));
    } else {
      t.add(gummi, turned([[0, 0], [B / 2 - 0.01, 0], [B / 2, 0.008], [B / 2 - 0.004, fuss], [0, fuss]], 40));
    }
    // A flared collar where the cone meets the foot, then the cone up to a rolled lip and a shallow hollow in the open top
    const lip = Math.min(0.012, h * 0.03);
    t.add(kegel, turned([[r0 + 0.018, 0], [r0 + 0.014, 0.008], [r(y0 + 0.02), 0.02], [r(H - lip), h - lip], [r1 + 0.004, h - lip * 0.4], [r1, h],
      [r1 - 0.006, h], [r1 - 0.008, h - 0.03], [0, h - 0.03]], 32, 0, y0, 0));
    // Reflective bands hugging the slope: the top one wide, those below narrower, spaced down the cone
    const breit = 0.13 * h, schmal = 0.085 * h;
    for (let k = 0; k < p.bands; k++) {
      const w = k ? schmal : breit, oben = y0 + h * (0.84 - (k ? 0.11 + k * 0.17 : 0));
      const unten = oben - w;
      t.add(streifen, turned([[r(unten), unten], [r(unten) + 0.0025, unten], [r(oben) + 0.0025, oben], [r(oben), oben]], 32));
    }
    return t.group();
  },
});
