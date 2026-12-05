import { CylinderGeometry, ExtrudeGeometry, Shape } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

/** A five-pointed star of outer radius s, `depth` thick, facing +z with its back at z = 0. */
function star(s: number, depth: number) {
  const form = new Shape();
  for (let k = 0; k < 10; k++) {
    const r = k % 2 ? s * 0.42 : s, w = (k * Math.PI) / 5;
    if (k) form.lineTo(r * Math.sin(w), r * Math.cos(w));
    else form.moveTo(r * Math.sin(w), r * Math.cos(w));
  }
  return new ExtrudeGeometry(form, { depth, bevelEnabled: false });
}

/** A ring hugging a drum of radius r: dr thick, h tall, from y up; closed on top and below, open inside. */
function ring(r: number, dr: number, h: number, y: number) {
  return turned([[r, 0], [r + dr, 0], [r + dr, h], [r, h]], 40, 0, y, 0);
}

export const podium = defineAsset({
  id: "podium", category: "props",
  title: { de: "Zirkuspodest", en: "Circus podium" },
  description: {
    de: "Ein rundes Zirkuspodest, auf dem Tiere und Artisten in der Manege stehen: eine bemalte Trommel mit goldenen Reifen, einem Band mit Sternen und einem gepolsterten Deckel, einzeln oder zu einer Pyramide gestapelt.",
    en: "A round circus podium for animals and artists to stand on in the ring: a painted drum with gold hoops, a band of stars and a padded top, on its own or stacked into a pyramid.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.6, max: 1.6, step: 0.05, default: 1, unit: "m",
      describe: { de: "Durchmesser der untersten Trommel: 0,6 m für einen Hund oder Artisten, 1 m üblich, 1,6 m für einen Elefanten.", en: "Diameter of the bottom drum: 0.6 m for a dog or an artist, 1 m usual, 1.6 m for an elephant." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 1.2, step: 0.05, default: 0.55, unit: "m",
      describe: { de: "Höhe bis oben auf das Polster, alle Stufen zusammen; jede Trommel ist mindestens 0,22 m hoch: 0,3 m niedrig, 0,55 m üblich, 1,2 m eine hohe Pyramide.", en: "Height to the top of the padding, all tiers together; every drum is at least 0.22 m tall: 0.3 m low, 0.55 m usual, 1.2 m a tall pyramid." } },
    tiers: { type: "choice", label: { de: "Stufen", en: "Tiers" }, options: ["1", "2", "3"],
      labels: { "1": { de: "Eine", en: "One" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } }, default: "1",
      describe: { de: "Wie viele Trommeln übereinander stehen, jede kleiner als die darunter.", en: "How many drums stand on top of each other, each smaller than the one below." } },
    step: { type: "number", label: { de: "Absatz", en: "Step" }, min: 0.08, max: 0.25, step: 0.01, default: 0.14, unit: "m",
      describe: { de: "Wie weit jede höhere Trommel nach innen springt: 0,08 m schmaler Rand, 0,14 m üblich, 0,25 m breiter Tritt.", en: "How far each higher drum steps in: 0.08 m a narrow ledge, 0.14 m usual, 0.25 m a wide tread." } },
    stars: { type: "number", label: { de: "Sterne", en: "Stars" }, min: 0, max: 16, step: 1, default: 10,
      describe: { de: "Sterne rund um das Band der untersten Trommel (höhere Trommeln haben weniger): 0 ein schlichtes Band, 10 üblich, 16 dicht an dicht.", en: "Stars around the band of the bottom drum (higher drums have fewer): 0 a plain band, 10 usual, 16 close together." } },
    body: { type: "color", label: { de: "Trommel", en: "Drum" }, default: "#c0392b",
      describe: { de: "Farbe der Trommel: Rot #c0392b, Blau #2f5d9a, Weiß #ece6da.", en: "Colour of the drum: red #c0392b, blue #2f5d9a, white #ece6da." } },
    band: { type: "color", label: { de: "Band", en: "Band" }, default: "#2f5d9a",
      describe: { de: "Farbe des Bandes mit den Sternen: Blau #2f5d9a, Rot #c0392b, Grün #3d7a4a.", en: "Colour of the band with the stars: blue #2f5d9a, red #c0392b, green #3d7a4a." } },
    trim: { type: "color", label: { de: "Beschläge", en: "Trim" }, default: "#d9b04a",
      describe: { de: "Farbe von Reifen und Sternen: Gold #d9b04a, Silber #c9cdd2, Messing #b08d3c.", en: "Colour of the hoops and stars: gold #d9b04a, silver #c9cdd2, brass #b08d3c." } },
    top: { type: "color", label: { de: "Polster", en: "Padding" }, default: "#ece6da",
      describe: { de: "Farbe des gepolsterten Deckels: Creme #ece6da, Rot #8e2430, Blau #23406e.", en: "Colour of the padded top: cream #ece6da, red #8e2430, blue #23406e." } },
  },
  presets: {
    ring: { label: { de: "Manege", en: "Circus ring" }, values: { tiers: "1" } },
    pyramid: { label: { de: "Pyramide", en: "Pyramid" }, values: { tiers: "3", diameter: 1.5, height: 1.1, step: 0.16 } },
    elephant: { label: { de: "Elefantenpodest", en: "Elephant stand" }, values: { diameter: 1.6, height: 0.7, stars: 14, body: "#2f5d9a", band: "#c0392b", top: "#8e2430" } },
    poodle: { label: { de: "Pudelhocker", en: "Poodle stool" }, values: { diameter: 0.6, height: 0.45, stars: 6, body: "#ece6da", band: "#3d7a4a", trim: "#c9cdd2", top: "#23406e" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const trommel = material("paint", p.body, 1, 350), band = material("paint", p.band, 1, 350);
    const beschlag = material("metal", p.trim, 1), polster = material("paint", p.top, 1, 200);
    const t = new Parts();
    const n = Number(p.tiers), pad = 0.06, hoop = 0.035;
    // Every drum is at least 0.22 m tall, so three tiers stand taller than the lowest height
    const H = Math.max(p.height, n * 0.22 + pad);
    // The top drum keeps a radius of at least 0.2 m: a narrow podium steps in less
    const stufe = n > 1 ? Math.min(p.step, (p.diameter / 2 - 0.2) / (n - 1)) : 0;
    // Tier heights 1 : 0.8 : 0.65 of the height below the padded top, each drum `step` narrower in radius
    const anteile = [1, 0.8, 0.65].slice(0, n), summe = anteile.reduce((a, b) => a + b, 0);
    let y = 0;
    for (let i = 0; i < n; i++) {
      const h = ((H - pad) * anteile[i]) / summe, r = p.diameter / 2 - i * stufe;
      t.add(trommel, new CylinderGeometry(r, r, h, 40).translate(0, y + h / 2, 0));
      // Gold hoops at the foot and the rim, a band with stars between them
      for (const yr of [y, y + h - hoop]) t.add(beschlag, ring(r, 0.012, hoop, yr));
      const hb = (h - 2 * hoop) * 0.55, yb = y + h / 2;
      t.add(band, ring(r, 0.006, hb, yb - hb / 2));
      const zahl = Math.max(0, Math.round(p.stars * (r / (p.diameter / 2)))), s = Math.min(hb * 0.38, (Math.PI * r) / Math.max(zahl, 1) * 0.42);
      for (let k = 0; k < zahl; k++) {
        const w = (k / zahl) * Math.PI * 2;
        t.add(beschlag, star(s, 0.012).translate(0, 0, r + 0.001).rotateY(w).translate(0, yb, 0));
      }
      y += h;
    }
    // A padded cushion on the top drum, bulging and rounded at its edge
    const r = p.diameter / 2 - (n - 1) * stufe - 0.01;
    t.add(polster, turned([[0, 0], [r, 0], [r + 0.008, pad * 0.35], [r - 0.01, pad * 0.75], [r - 0.04, pad * 0.95], [r * 0.5, pad], [0, pad]], 40, 0, y, 0));
    return t.group();
  },
});
