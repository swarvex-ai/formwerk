import { BufferGeometry, CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const hydrant = defineAsset({
  id: "hydrant", category: "props",
  title: { de: "Hydrant", en: "Fire hydrant" },
  description: {
    de: "Ein Überflurhydrant aus Gusseisen für Straße, Gehweg, Hof und Feuerwache: ein Flansch mit Schrauben im Boden, eine runde Säule mit Haube und fünfkantiger Spindelmutter, seitlich zwei Abgänge für Schläuche und auf Wunsch vorn ein dicker Abgang für die Feuerwehrpumpe, jeder mit Deckel.",
    en: "A cast-iron pillar fire hydrant for a street, a pavement, a yard or a fire station: a bolted flange at the ground, a round barrel with a bonnet and a five-sided operating nut, two hose outlets at the sides and, if wanted, a large pumper outlet at the front, each with a cap.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 1.1, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Höhe über dem Boden bis zur Spindelmutter: 0,5 m ein kleiner Hydrant, 0,75 m üblich, 1,1 m ein hoher Hydrant für Gegenden mit viel Schnee.", en: "Height above the ground up to the operating nut: 0.5 m a small hydrant, 0.75 m usual, 1.1 m a tall hydrant for snowy places." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.08, max: 0.15, step: 0.005, default: 0.11, unit: "m",
      describe: { de: "Radius der Säule: 0,08 m schlank, 0,11 m üblich, 0,15 m ein dicker, schwerer Hydrant.", en: "Radius of the barrel: 0.08 m slim, 0.11 m usual, 0.15 m a thick, heavy hydrant." } },
    outlets: { type: "choice", label: { de: "Abgänge", en: "Outlets" }, options: ["2", "3"], default: "3",
      labels: { "2": { de: "2 seitlich", en: "2 at the sides" }, "3": { de: "2 seitlich und 1 vorn", en: "2 at the sides and 1 in front" } },
      describe: { de: "Zwei Schlauchabgänge links und rechts, oder dazu vorn ein dicker Abgang, an den die Feuerwehr ihre Pumpe anschließt.", en: "Two hose outlets on the left and right, or also a large outlet at the front where the fire brigade connects its pump." } },
    reach: { type: "number", label: { de: "Abgangslänge", en: "Outlet reach" }, min: 0.04, max: 0.12, step: 0.005, default: 0.07, unit: "m",
      describe: { de: "Wie weit die Abgänge mit ihren Deckeln aus der Säule ragen: 0,04 m kurz und gedrungen, 0,07 m üblich, 0,12 m lang.", en: "How far the outlets with their caps stick out of the barrel: 0.04 m short and stubby, 0.07 m usual, 0.12 m long." } },
    top: { type: "choice", label: { de: "Haube", en: "Bonnet" }, options: ["dome", "flat"], default: "dome",
      labels: { dome: { de: "Kuppel", en: "Dome" }, flat: { de: "flach", en: "Flat" } },
      describe: { de: "Die Haube oben: eine runde Kuppel wie an amerikanischen Hydranten, oder ein flacher Deckel mit Rand wie an alten europäischen.", en: "The bonnet on top: a round dome as on American hydrants, or a flat cap with a rim as on old European ones." } },
    rust: { type: "number", label: { de: "Rost", en: "Rust" }, min: 0, max: 1, step: 0.05, default: 0.15,
      describe: { de: "Wie viel Rost durch die Farbe kommt: 0 frisch gestrichen, 0,15 ein paar Jahre an der Straße, 1 alt und verwittert.", en: "How much rust shows through the paint: 0 freshly painted, 0.15 a few years at the kerb, 1 old and weathered." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8261e",
      describe: { de: "Farbe der Säule: Rot #b8261e, Gelb #d8a820, Silber #a8acb0, Grün #2e5a34.", en: "Colour of the barrel: red #b8261e, yellow #d8a820, silver #a8acb0, green #2e5a34." } },
    capColour: { type: "color", label: { de: "Deckelfarbe", en: "Cap colour" }, default: "#d8d8d4",
      describe: { de: "Farbe von Haube und Deckeln, in vielen Städten ein Zeichen dafür, wie viel Wasser der Hydrant liefert: Weiß #d8d8d4, Blau #2a5aa0, Grün #3a7040, Rot #b03028.", en: "Colour of the bonnet and caps, in many towns a sign of how much water the hydrant gives: white #d8d8d4, blue #2a5aa0, green #3a7040, red #b03028." } },
  },
  presets: {
    street: { label: { de: "Straßenhydrant", en: "Street hydrant" }, values: { outlets: "3", top: "dome" } },
    yellow: { label: { de: "Gelber Hydrant", en: "Yellow hydrant" }, values: { colour: "#d8a820", capColour: "#2a5aa0", height: 0.7, radius: 0.12 } },
    old: { label: { de: "Alter Hydrant", en: "Old hydrant" }, values: { outlets: "2", top: "flat", height: 0.95, radius: 0.09, reach: 0.06, rust: 0.4, colour: "#2e5a34", capColour: "#2e5a34" } },
  },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 3000, drawCalls: 2 },
  build(p) {
    // Drawn solid, the hydrant is a hollow casting: about 100 kg for the usual size
    const eisen = material("iron", p.colour, 2, 1600, { rust: p.rust }), deckel = material("iron", p.capColour, 2, 1600, { rust: 0.6 * p.rust });
    const t = new Parts(), seg = 28, h = p.height, r = p.radius;
    // Heights: flange to yf, the barrel up to the bonnet at yb, the outlets at yo, the nut on top ends at h
    const yf = 0.045, nut = 0.04, yb = h - nut - (p.top === "dome" ? 0.6 * r : 0.03), yo = yb - Math.max(0.09, 1.1 * r);
    // Flange: a wide ring on the ground with a chamfer, the barrel's foot above it
    const rf = r + 0.05;
    t.add(eisen, turned([[0.001, 0], [rf, 0], [rf, yf - 0.012], [rf - 0.01, yf], [r + 0.012, yf], [r + 0.004, yf + 0.03], [r, yf + 0.05], [r, yb - 0.035],
      [r + 0.018, yb - 0.025], [r + 0.018, yb], [0.001, yb]], seg));
    // Bolts round the flange
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) / 8) * Math.PI * 2, k = r + 0.028;
      t.add(eisen, new CylinderGeometry(0.011, 0.011, 0.016, 6).translate(Math.sin(a) * k, yf + 0.008, Math.cos(a) * k));
    }
    // Bonnet: a dome or a flat cap with a rim, the five-sided operating nut on top
    if (p.top === "dome") {
      const dome: [number, number][] = [[0.001, yb - 0.01], [r + 0.022, yb - 0.01], [r + 0.022, yb + 0.006]];
      for (let i = 1; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); dome.push([0.04 + (r + 0.02 - 0.04) * Math.cos(a), yb + 0.006 + (h - nut - yb - 0.006) * Math.sin(a)]); }
      dome.push([0.001, h - nut]);
      t.add(deckel, turned(dome, seg));
    } else {
      t.add(deckel, turned([[0.001, yb - 0.01], [r + 0.026, yb - 0.01], [r + 0.026, yb + 0.012], [r + 0.012, yb + 0.02], [r + 0.004, h - nut - 0.004], [0.06, h - nut], [0.001, h - nut]], seg));
    }
    t.add(deckel, new CylinderGeometry(0.026, 0.03, nut, 5).translate(0, h - nut / 2, 0));
    // An outlet along +y: a neck from inside the barrel, a thread collar, the cap and its five-sided nut; then turned to face out
    const abgang = (rn: number, len: number): BufferGeometry[] => {
      const r0 = r - 0.02, rc = rn + 0.012, lc = Math.max(0.03, 0.4 * len);
      const hals = turned([[rn, r0], [rn, r + len - lc - 0.012], [rn + 0.008, r + len - lc - 0.008], [rn + 0.008, r + len - lc], [0.001, r + len - lc]], 16);
      const kappe = turned([[0.001, r + len - lc + 0.002], [rc, r + len - lc + 0.002], [rc, r + len - 0.006], [rc - 0.006, r + len], [0.001, r + len]], 16);
      const mutter = new CylinderGeometry(0.6 * rn, 0.6 * rn, 0.02, 5).translate(0, r + len + 0.01, 0);
      return [hals, kappe, mutter];
    };
    const setze = (gs: BufferGeometry[], dreh: (g: BufferGeometry) => BufferGeometry, y: number) => {
      const [hals, kappe, mutter] = gs.map((g) => dreh(g).translate(0, y, 0));
      t.add(eisen, hals); t.add(deckel, kappe); t.add(deckel, mutter);
    };
    for (const s of [-1, 1]) setze(abgang(0.032, p.reach), (g) => g.rotateZ(-s * Math.PI / 2), yo);
    // The pumper outlet at the front sits lower and is wider
    if (p.outlets === "3") setze(abgang(Math.min(0.05, 0.42 * r), p.reach + 0.01), (g) => g.rotateX(Math.PI / 2), yo - 0.015);
    return t.cylinder(rf, h).group();
  },
});
