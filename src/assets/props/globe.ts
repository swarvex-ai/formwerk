import { BufferGeometry, Float32BufferAttribute, SphereGeometry, TorusGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// The earth's axis leans 23.5° from the vertical; the globe leans it towards +x
const NEIGUNG = (23.5 * Math.PI) / 180;

// Coastlines as rough outlines in [longitude, latitude] degrees, enough to know the continents at a glance; WASSER
// cuts inland seas and bays back out of them
const LAND: [number, number][][] = [
  // North America
  [[-166, 68], [-156, 71], [-141, 70], [-128, 70], [-115, 68], [-100, 68], [-95, 72], [-85, 70], [-82, 66], [-88, 64], [-94, 60], [-92, 57], [-82, 55], [-79, 62], [-72, 62], [-65, 60], [-61, 56], [-56, 52], [-60, 47], [-66, 44], [-70, 42], [-74, 40], [-76, 35], [-81, 31], [-80, 26], [-81, 25], [-82, 28], [-84, 30], [-89, 30], [-94, 29], [-97, 26], [-97, 22], [-91, 21], [-87, 21], [-88, 16], [-84, 15], [-83, 10], [-78, 8], [-80, 7], [-85, 10], [-88, 13], [-92, 15], [-97, 16], [-105, 20], [-110, 24], [-112, 30], [-115, 30], [-117, 32], [-120, 34], [-124, 40], [-124, 46], [-125, 49], [-130, 54], [-135, 57], [-140, 60], [-150, 60], [-160, 58], [-165, 62]],
  // Greenland, Baffin Island and the islands north of Canada
  [[-73, 78], [-60, 82], [-30, 83], [-20, 80], [-18, 75], [-22, 70], [-30, 68], [-40, 65], [-43, 60], [-50, 62], [-53, 67], [-56, 72], [-66, 76]],
  [[-80, 73], [-70, 72], [-62, 67], [-65, 63], [-75, 65], [-78, 70]],
  [[-120, 77], [-90, 82], [-65, 82], [-78, 78], [-90, 76], [-110, 73], [-123, 74]],
  // Cuba and Iceland
  [[-85, 22], [-80, 23], [-74, 20], [-78, 20], [-82, 22]],
  [[-24, 64], [-22, 66], [-14, 66], [-14, 64], [-18, 63]],
  // South America
  [[-78, 8], [-72, 12], [-62, 11], [-55, 6], [-50, 2], [-44, -2], [-35, -5], [-37, -12], [-39, -18], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -40], [-65, -45], [-68, -50], [-69, -55], [-72, -53], [-75, -48], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 0], [-78, 2], [-77, 7]],
  // Africa and Madagascar
  [[-17, 21], [-16, 28], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [34, 28], [38, 22], [43, 12], [51, 12], [48, 5], [40, -3], [40, -15], [35, -24], [32, -28], [27, -34], [20, -35], [18, -32], [15, -26], [12, -17], [13, -8], [9, -1], [9, 4], [5, 6], [-4, 5], [-8, 4], [-13, 8], [-17, 14]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -16]],
  // Europe and Asia
  [[-9, 43], [-9, 37], [-5, 36], [0, 38], [3, 42], [7, 43], [10, 44], [12, 42], [16, 38], [17, 40], [13, 45], [19, 42], [20, 39], [23, 37], [24, 40], [27, 41], [26, 38], [30, 36], [36, 36], [35, 33], [34, 31], [35, 28], [39, 21], [43, 13], [45, 13], [52, 16], [57, 19], [60, 22], [56, 26], [51, 24], [50, 27], [48, 30], [52, 28], [57, 26], [62, 25], [67, 24], [73, 21], [73, 16], [77, 8], [80, 13], [80, 16], [87, 21], [92, 22], [94, 18], [98, 16], [98, 8], [100, 4], [104, 1], [103, 4], [101, 7], [100, 13], [105, 9], [109, 12], [108, 18], [106, 21], [110, 21], [117, 23], [121, 28], [122, 31], [120, 35], [122, 37], [118, 38], [121, 41], [125, 40], [127, 38], [129, 35], [129, 40], [133, 43], [140, 48], [141, 53], [136, 55], [142, 59], [155, 59], [160, 62], [163, 60], [157, 51], [162, 56], [164, 60], [170, 60], [180, 65], [180, 69], [170, 70], [160, 70], [150, 72], [140, 72], [130, 71], [120, 73], [113, 74], [105, 77], [100, 78], [90, 75], [80, 73], [70, 73], [68, 70], [60, 70], [55, 68], [45, 68], [40, 66], [33, 69], [25, 71], [18, 70], [12, 66], [8, 63], [5, 60], [7, 58], [10, 59], [12, 56], [10, 54], [8, 54], [4, 52], [2, 51], [-2, 48], [-5, 48], [-1, 46], [-2, 44]],
  // Britain, Ireland, Japan
  [[-5, 50], [1, 51], [2, 53], [0, 54], [-2, 57], [-3, 59], [-6, 58], [-5, 55], [-3, 54], [-5, 52]],
  [[-10, 52], [-6, 52], [-6, 55], [-8, 55]],
  [[130, 31], [132, 34], [135, 34], [140, 35], [141, 38], [142, 42], [145, 44], [141, 45], [140, 41], [139, 38], [136, 36], [131, 34]],
  // Sumatra, Java, Borneo, the Philippines, New Guinea
  [[95, 5], [98, 4], [104, -2], [106, -6], [102, -4]],
  [[105, -7], [114, -8], [114, -7], [106, -6]],
  [[109, 2], [117, 7], [119, 5], [118, 1], [116, -4], [110, -3]],
  [[120, 18], [122, 18], [126, 7], [125, 6], [122, 10], [120, 14]],
  [[131, -1], [138, -2], [147, -6], [150, -10], [143, -9], [138, -8], [132, -4]],
  // Australia and New Zealand
  [[114, -22], [114, -34], [118, -35], [124, -34], [131, -31], [135, -35], [138, -35], [140, -38], [147, -39], [150, -37], [153, -28], [153, -25], [149, -20], [146, -18], [145, -15], [142, -11], [141, -17], [136, -15], [137, -12], [132, -11], [129, -15], [125, -14], [122, -18], [118, -20]],
  [[172, -34], [178, -37], [177, -39], [174, -42], [171, -46], [167, -46], [171, -42], [174, -39]],
  // The Antarctic Peninsula (the rest of Antarctica is everything south of about 70° S)
  [[-70, -62], [-57, -63], [-62, -72], [-75, -72]],
];
const WASSER: [number, number][][] = [
  // Baltic, Black and Caspian Sea
  [[10, 54], [14, 54], [21, 55], [22, 58], [24, 60], [30, 60], [25, 65], [21, 65], [18, 60], [16, 56], [12, 56]],
  [[28, 42], [28, 46], [34, 46], [40, 45], [41, 42], [35, 42]],
  [[47, 45], [51, 47], [54, 44], [54, 38], [49, 37], [49, 41]],
];
const innen = (lon: number, lat: number, poly: [number, number][]) => {
  let drin = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) drin = !drin;
  }
  return drin;
};
const erde = (lon: number, lat: number) =>
  lat < -70 + 2.5 * Math.sin((lon * Math.PI) / 45) || (LAND.some((p) => innen(lon, lat, p)) && !WASSER.some((p) => innen(lon, lat, p)));

export const globe = defineAsset({
  id: "globe", category: "props",
  title: { de: "Globus", en: "Globe" },
  description: {
    de: "Ein Globus für Klassenzimmer, Arbeitszimmer und Bibliotheken: eine Kugel mit erhabenen Erdteilen, um 23,5° geneigt in einem Messingmeridian, auf einem gedrechselten Holzfuß; die Kugel dreht sich als bewegliches Teil „globe“ um ihre Achse. Statt der Erde kann sie eine erfundene Welt aus dem Seed zeigen.",
    en: "A globe for classrooms, studies and libraries: a ball with raised continents, tilted by 23.5° in a brass meridian, on a turned wooden stand; the ball spins about its axis as the movable part \"globe\". Instead of the earth it can show an invented world from the seed.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.2, max: 0.6, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Durchmesser der Kugel: 0,2 m ein kleiner Schreibtischglobus, 0,3 m ein Schulglobus, 0,5 m ein großer Standglobus.", en: "Diameter of the ball: 0.2 m a small desk globe, 0.3 m a school globe, 0.5 m a large floor globe." } },
    height: { type: "number", label: { de: "Fußhöhe", en: "Stand height" }, min: 0.06, max: 0.8, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Höhe des Holzfußes bis zum Meridian: 0,08 m ein flacher Tischfuß, 0,12 m üblich, 0,7 m eine Säule für einen Standglobus am Boden.", en: "Height of the wooden stand up to the meridian: 0.08 m a low desk foot, 0.12 m usual, 0.7 m a column for a floor globe." } },
    meridian: { type: "choice", label: { de: "Meridian", en: "Meridian" }, options: ["half", "full"], labels: { half: { de: "Halbkreis", en: "Half" }, full: { de: "Vollkreis", en: "Full" } }, default: "half",
      describe: { de: "Halbkreis: ein Messingbogen von Pol zu Pol unter einer Seite der Kugel, wie bei Schulgloben; Vollkreis: ein ganzer Ring um die Kugel, wie bei alten Globen.", en: "Half: a brass arc from pole to pole under one side of the ball, as on school globes; full: a whole ring around the ball, as on old globes." } },
    map: { type: "choice", label: { de: "Karte", en: "Map" }, options: ["earth", "invented"], labels: { earth: { de: "Erde", en: "Earth" }, invented: { de: "Erfunden", en: "Invented" } }, default: "earth",
      describe: { de: "Erde: die Erdteile in groben Umrissen; Erfunden: Kontinente einer ausgedachten Welt, die der Seed bestimmt, etwa für ein Fantasy-Spiel.", en: "Earth: the continents in rough outlines; invented: the continents of a made-up world chosen by the seed, e.g. for a fantasy game." } },
    sea: { type: "color", label: { de: "Meer", en: "Sea" }, default: "#4f86b8",
      describe: { de: "Farbe der Meere: Blau #4f86b8, altes Pergament #d9c79a, Nachtblau #1f3550.", en: "Colour of the seas: blue #4f86b8, old parchment #d9c79a, night blue #1f3550." } },
    land: { type: "color", label: { de: "Land", en: "Land" }, default: "#8fae5e",
      describe: { de: "Farbe der Erdteile: Grün #8fae5e, Sepia #a8865a, Gold #c9a548.", en: "Colour of the continents: green #8fae5e, sepia #a8865a, gold #c9a548." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6e4a2e",
      describe: { de: "Farbe des Holzfußes: Nussbaum #6e4a2e, Buche #a8784c, schwarz lackiert #2a2420.", en: "Colour of the wooden stand: walnut #6e4a2e, beech #a8784c, black lacquer #2a2420." } },
  },
  presets: {
    school: { label: { de: "Schulglobus", en: "School globe" }, values: { diameter: 0.3, height: 0.12, meridian: "half" } },
    floor: { label: { de: "Standglobus", en: "Floor globe" }, values: { diameter: 0.5, height: 0.7, meridian: "full" } },
    antique: { label: { de: "Antik", en: "Antique" }, values: { meridian: "full", sea: "#d9c79a", land: "#a8865a", wood: "#4a3020" } },
    fantasy: { label: { de: "Fantasy-Welt", en: "Fantasy world" }, values: { map: "invented", sea: "#1f3550", land: "#c9a548" } },
  },
  rig: { globe: { label: { de: "Kugel", en: "Ball" }, type: "rotate", axis: [Math.sin(NEIGUNG), Math.cos(NEIGUNG), 0], min: 0, max: 360 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 15000, drawCalls: 4 },
  build(p, seed) {
    const t = new Parts();
    const holz = material("wood", p.wood, 2, 650, { grain: "rings" });
    const messing = material("metal", "#b8913a", 1, 8500);
    // The ball is a hollow shell of card and plaster: light for its size
    const meer = material("paint", p.sea, 1, 120), erdteil = material("paint", p.land, 1, 120);
    const R = p.diameter / 2, Rm = R + 0.006 + 0.02 * R, rohr = 0.003 + 0.012 * R;
    // Stand: a round foot, a turned column and a cup at the top that holds the meridian
    const H = p.height, rf = Math.max(0.07, 0.45 * R + 0.15 * H), fh = Math.min(0.03, 0.25 * H), rs = 0.012 + 0.02 * R + 0.01 * H;
    t.add(holz, turned([[0.001, 0], [rf, 0], [rf, fh * 0.6], [rf * 0.85, fh], [rs * 1.6, fh * 1.3], [rs, fh * 1.3 + 0.01], [rs * 0.8, (fh + H) / 2], [rs, H - 0.02], [rs * 1.4, H - 0.008], [rs * 1.4, H], [0.001, H]], 24));
    // The globe's centre: the meridian's lowest point sits in the cup
    const yc = H + Rm - rohr * 0.5, ax = Math.sin(NEIGUNG), ay = Math.cos(NEIGUNG);
    // Meridian: a brass ring in the x-y plane through both poles; the half one runs from the north pole down the +x side,
    // under the ball and up to the south pole
    const bogen = p.meridian === "full" ? Math.PI * 2 : Math.PI;
    const ring = new TorusGeometry(Rm, rohr, 8, p.meridian === "full" ? 96 : 48, bogen);
    // The torus starts at +x and turns towards +y; turn its start to the north pole and let it run clockwise
    ring.rotateX(Math.PI).rotateZ(Math.PI / 2 - NEIGUNG).translate(0, yc, 0);
    t.add(messing, ring);
    // Pins at both poles from the meridian into the ball, each held by a round brass knob on the meridian (it also
    // closes the half meridian's tube ends), and a collar where the meridian sits in the cup
    for (const s of [-1, 1]) {
      const pin = turned([[0.001, 0], [rohr * 0.7, 0], [rohr * 0.7, Rm - R + 0.004], [0.001, Rm - R + 0.004]], 10)
        .translate(0, R - 0.004, 0).rotateZ(-NEIGUNG + (s < 0 ? Math.PI : 0)).translate(0, yc, 0);
      t.add(messing, pin);
      t.add(messing, new SphereGeometry(rohr * 1.7, 10, 6).translate(s * ax * Rm, yc + s * ay * Rm, 0));
    }
    t.add(messing, turned([[0.001, 0], [rs * 1.25, 0], [rs * 1.25, rohr * 1.2], [0.001, rohr * 1.2]], 16, 0, H, 0));
    // The ball spins about its axis: seas as a smooth sphere, the continents as a raised skin 0.4 % above it
    const kugel = t.moving("globe", 0, yc, 0);
    const NU = 64, NV = 32, nu = 144, nv = 72;
    const punkt = (lon: number, lat: number, r: number): [number, number, number] => {
      // In the ball's own frame y is the axis and +z faces the viewer at longitude 0; then tilt it towards +x
      const x = r * Math.cos(lat) * Math.sin(lon), y = r * Math.sin(lat), z = r * Math.cos(lat) * Math.cos(lon);
      return [x * ay + y * ax, -x * ax + y * ay + yc, z];
    };
    const flaeche = (n: number, m: number, r: number, drin: (i: number, j: number) => boolean) => {
      const pos: number[] = [], nor: number[] = [], uv: number[] = [];
      const ecke = (i: number, j: number) => {
        const lon = (i / n) * Math.PI * 2 - Math.PI, lat = Math.PI / 2 - (j / m) * Math.PI;
        const q = punkt(lon, lat, r);
        pos.push(...q); nor.push(q[0] / r, (q[1] - yc) / r, q[2] / r); uv.push(i / n, 1 - j / m);
      };
      for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
        if (!drin(i, j)) continue;
        ecke(i, j); ecke(i, j + 1); ecke(i + 1, j + 1);
        ecke(i, j); ecke(i + 1, j + 1); ecke(i + 1, j);
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
      g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      return g;
    };
    kugel.add(meer, flaeche(NU, NV, R, () => true));
    const lon = (i: number) => (((i + 0.5) / nu) * 360 - 180) * Math.PI / 180, lat = (j: number) => (90 - ((j + 0.5) / nv) * 180) * Math.PI / 180;
    let istLand = (i: number, j: number) => erde((lon(i) * 180) / Math.PI, (lat(j) * 180) / Math.PI);
    if (p.map === "invented") {
      // Invented worlds: a height from seeded bumps on the sphere, 24 broad ones for continents and 40 small ones for bays and islands; the highest cells are land until they cover 30 % of the surface, as on the earth, or 40 % of the cells (the triangle budget)
      const zufall = rng(seed), buckel = Array.from({ length: 64 }, (_, n) => {
        const z = zufall() * 2 - 1, w = zufall() * Math.PI * 2, s = Math.sqrt(1 - z * z);
        return { v: [s * Math.cos(w), z, s * Math.sin(w)], k: n < 24 ? 10 + 30 * zufall() : 80 + 160 * zufall(), a: n < 24 ? 0.5 + zufall() : 0.5 + 0.7 * zufall() };
      });
      const hoehe = new Float64Array(nu * nv);
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const v = [Math.cos(lat(j)) * Math.sin(lon(i)), Math.sin(lat(j)), Math.cos(lat(j)) * Math.cos(lon(i))];
        hoehe[j * nu + i] = buckel.reduce((s, b) => s + b.a * Math.exp(b.k * (v[0] * b.v[0] + v[1] * b.v[1] + v[2] * b.v[2] - 1)), 0) + 0.08 * Math.sin(9 * lon(i) + 3 * lat(j)) * Math.cos(7 * lat(j));
      }
      // Cells near the poles are smaller: count each by its area
      const folge = Array.from(hoehe.keys()).sort((a, b) => hoehe[b] - hoehe[a]), land = new Uint8Array(nu * nv);
      const gesamt = folge.reduce((s, k) => s + Math.cos(lat(Math.floor(k / nu))), 0);
      for (let k = 0, anteil = 0; anteil < 0.3 * gesamt && k < 0.4 * nu * nv; k++) { land[folge[k]] = 1; anteil += Math.cos(lat(Math.floor(folge[k] / nu))); }
      istLand = (i, j) => land[j * nu + i] === 1;
    }
    kugel.add(erdteil, flaeche(nu, nv, R * 1.004, istLand));
    return t.group();
  },
});
