import { BoxGeometry, DoubleSide, Quaternion, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

export const parasol = defineAsset({
  id: "parasol", category: "props",
  title: { de: "Sonnenschirm", en: "Parasol" },
  description: {
    de: "Ein Sonnenschirm mit Holzstock und einem Dach aus Stoffbahnen auf Speichen, mit Knick zum Neigen, im Sand steckend oder auf einem Fuß: für Strände, Cafés, Gärten und Schwimmbäder.",
    en: "A parasol with a wooden pole and a canopy of cloth panels on ribs, with a joint to tilt it, stuck in the sand or on a stand: for beaches, cafés, gardens and pools.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 1.4, max: 2.6, step: 0.05, default: 1.8, unit: "m",
      describe: { de: "Durchmesser des Schirmdachs: 1,6 m ein kleiner Strandschirm, 1,8 m üblich, 2,5 m ein großer Café-Schirm.", en: "Diameter of the canopy: 1.6 m a small beach parasol, 1.8 m usual, 2.5 m a large café parasol." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.9, max: 2.6, step: 0.05, default: 2.2, unit: "m",
      describe: { de: "Höhe der Schirmspitze über dem Boden, wenn der Schirm gerade steht: 2,0 m im Sand, 2,4 m über einem Tisch.", en: "Height of the canopy tip above the floor when the parasol stands straight: 2.0 m in the sand, 2.4 m over a table." } },
    rise: { type: "number", label: { de: "Wölbung", en: "Rise" }, min: 0.15, max: 0.45, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Wie weit der Rand des Dachs unter der Spitze liegt: 0,15 m fast flach, 0,3 m üblich, 0,45 m steil wie eine Pagode.", en: "How far the canopy edge lies below the tip: 0.15 m almost flat, 0.3 m usual, 0.45 m steep like a pagoda." } },
    panels: { type: "integer", label: { de: "Bahnen", en: "Panels" }, min: 6, max: 12, default: 8,
      describe: { de: "Zahl der Stoffbahnen und Speichen: 6 bei einem einfachen Schirm, 8 üblich, 12 bei einem runden großen.", en: "Number of cloth panels and ribs: 6 on a simple parasol, 8 usual, 12 on a large round one." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 0, max: 30, step: 1, default: 0, unit: "°",
      describe: { de: "Wie weit das Dach am Knick nach vorn geneigt ist, gegen die tiefe Sonne: 0° gerade, 20° am Nachmittag, 30° stark geneigt.", en: "How far the canopy is tilted forward at the joint, against a low sun: 0° straight, 20° in the afternoon, 30° steeply tilted." } },
    valance: { type: "number", label: { de: "Volant", en: "Valance" }, min: 0, max: 0.18, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Länge des Stoffrands, der in Bögen vom Dach hängt: 0 ohne, 0,1 m üblich, 0,18 m lang.", en: "Length of the cloth edge that hangs from the canopy in scallops: 0 none, 0.1 m usual, 0.18 m long." } },
    pattern: { type: "choice", label: { de: "Muster", en: "Pattern" }, options: ["panels", "plain", "border"], labels: { panels: { de: "Bahnen im Wechsel", en: "Alternating panels" }, plain: { de: "Einfarbig", en: "Plain" }, border: { de: "Mit Rand", en: "Border" } }, default: "panels",
      describe: { de: "Bahnen abwechselnd in beiden Farben, alles in Farbe 1, oder Farbe 1 mit einem Rand und Volant in Farbe 2.", en: "Panels alternating in both colours, everything in colour 1, or colour 1 with a border and valance in colour 2." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["spike", "stand"], labels: { spike: { de: "Im Sand", en: "Spike" }, stand: { de: "Schirmständer", en: "Stand" } }, default: "spike",
      describe: { de: "Der Stock steckt im Sand, oder er steht in einem runden eisernen Schirmständer.", en: "The pole is stuck in the sand, or it stands in a round iron parasol stand." } },
    colour1: { type: "color", label: { de: "Farbe 1", en: "Colour 1" }, default: "#d9473b",
      describe: { de: "Erste Farbe des Stoffs (auch die Farbe ohne Muster): #d9473b rot, #2f5fa8 blau, #e8c547 gelb.", en: "First colour of the cloth (also the colour without pattern): #d9473b red, #2f5fa8 blue, #e8c547 yellow." } },
    colour2: { type: "color", label: { de: "Farbe 2", en: "Colour 2" }, default: "#f1eee6",
      describe: { de: "Zweite Farbe für Bahnen oder Rand: #f1eee6 weiß, #3e8f7a türkis.", en: "Second colour for panels or border: #f1eee6 white, #3e8f7a teal." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c9a36b",
      describe: { de: "Farbe von Stock und Speichen: #c9a36b helle Buche, #8a5a3c dunkles Teak.", en: "Colour of the pole and ribs: #c9a36b light beech, #8a5a3c dark teak." } },
  },
  presets: {
    beach: { label: { de: "Strand", en: "Beach" }, values: { pattern: "panels", base: "spike", tilt: 15, colour1: "#d9473b", colour2: "#f1eee6" } },
    cafe: { label: { de: "Café", en: "Café" }, values: { pattern: "border", base: "stand", diameter: 2.5, height: 2.45, rise: 0.22, panels: 8, colour1: "#f1eee6", colour2: "#3e8f7a", wood: "#8a5a3c" } },
    pagoda: { label: { de: "Pagode", en: "Pagoda" }, values: { pattern: "plain", base: "stand", rise: 0.45, panels: 12, valance: 0, colour1: "#e8c547" } },
    pool: { label: { de: "Schwimmbad", en: "Pool" }, values: { pattern: "panels", base: "stand", panels: 6, valance: 0.06, colour1: "#2f5fa8", colour2: "#f1eee6" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 2, undefined, { grain: "part" }), stoff = [material("paint", p.colour1), material("paint", p.colour2)], t = new Parts();
    for (const s of stoff) s.side = DoubleSide;
    // The pole stands from the floor to the joint J; above it the top piece carries the canopy, tilted forward (+z) by tilt
    const R = p.diameter / 2, oben = 0.8, J = p.height - oben, a = (p.tilt * Math.PI) / 180;
    const dreh = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), a);
    // Canopy coordinates (pole axis = y, origin at the joint) to asset coordinates
    const welt = (v: Vector3) => v.applyQuaternion(dreh).add(new Vector3(0, J, 0));
    const stab = (a0: Vector3, b0: Vector3, d: number) => {
      const l = a0.distanceTo(b0), g = grained(new BoxGeometry(d, l, d), "y");
      g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b0.clone().sub(a0).normalize()));
      t.add(holz, g.translate((a0.x + b0.x) / 2, (a0.y + b0.y) / 2, (a0.z + b0.z) / 2));
    };
    const rp = 0.019;
    t.add(holz, grained(turned([[0, 0], [rp, 0], [rp, J - 0.03], [rp + 0.006, J - 0.025], [rp + 0.006, J], [0, J]], 12), "y"));
    // Top piece with a knuckle at the joint, the tip and a turned finial on top
    const top = turned([[0, -0.03], [rp + 0.006, -0.03], [rp + 0.006, 0.03], [rp, 0.035], [rp, oben], [0.012, oben + 0.02], [0.022, oben + 0.05], [0.016, oben + 0.08], [0, oben + 0.09]], 12);
    t.add(holz, grained(top.applyQuaternion(dreh).translate(0, J, 0), "y"));
    // Runner on the pole where the stretchers meet
    const lauf = oben - 0.42;
    t.add(holz, grained(turned([[0, 0], [0.03, 0], [0.032, 0.03], [0.03, 0.06], [0, 0.06]], 12).translate(0, lauf - 0.03, 0).applyQuaternion(dreh).translate(0, J, 0), "y"));
    // Canopy: rib i at angle phi_i; a rib from the tip falls by rise to the rim, curving down towards the edge
    const n = p.panels, rise = p.rise;
    const rippe = (phi: number, v: number, unter = 0) => new Vector3(Math.cos(phi) * R * v, oben - rise * (0.35 * v + 0.65 * v * v) - unter, Math.sin(phi) * R * v);
    const winkel = (i: number) => (i / n) * Math.PI * 2 + Math.PI / 2;
    const auf = new Vector3(0, 1, 0).applyQuaternion(dreh);
    const rand = p.pattern === "border" ? 0.82 : 1;
    for (let i = 0; i < n; i++) {
      const f0 = winkel(i), f1 = winkel(i + 1), farbe = p.pattern === "panels" ? stoff[i % 2] : stoff[0];
      // The cloth is pulled straight between two ribs
      const tuch = (v0: number, v1: number, m: typeof farbe) => t.add(m, grid(3, 6, (u, v) => {
        const vv = v0 + (v1 - v0) * v;
        return welt(rippe(f0, vv).lerp(rippe(f1, vv), u));
      }, () => auf));
      tuch(0, rand, farbe);
      if (rand < 1) tuch(rand, 1, stoff[1]);
      // Valance: hangs straight down from the rim chord in a scallop
      if (p.valance > 0) {
        const vm = p.pattern === "plain" ? stoff[0] : p.pattern === "border" ? stoff[1] : farbe;
        t.add(vm, grid(6, 1, (u, v) => {
          const q = rippe(f0, 1).lerp(rippe(f1, 1), u);
          q.y -= v * p.valance * (0.55 + 0.45 * Math.sin(Math.PI * u));
          return welt(q);
        }, (q) => q.clone().sub(welt(new Vector3(0, q.y, 0))).setY(0)));
      }
      // Rib under the cloth and a stretcher from the runner to the middle of the rib
      const k = 10;
      for (let j = 0; j < k; j++) stab(welt(rippe(f0, j / k, 0.012)), welt(rippe(f0, (j + 1) / k, 0.012)), 0.012);
      stab(welt(new Vector3(Math.cos(f0) * 0.03, lauf, Math.sin(f0) * 0.03)), welt(rippe(f0, 0.5, 0.02)), 0.01);
    }
    if (p.base === "stand") {
      // A round cast-iron stand with a sleeve around the pole
      const eisen = material("iron", "#3a3d40", 2, undefined, { rust: 0.15 });
      t.add(eisen, turned([[0, 0], [0.26, 0], [0.27, 0.015], [0.25, 0.045], [0.12, 0.07], [0.05, 0.09], [0.035, 0.11], [0.035, 0.26], [0.04, 0.27], [0, 0.27]], 24));
    }
    return t.group();
  },
});
