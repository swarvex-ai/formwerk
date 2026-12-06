import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

type P2 = [number, number];

/** Points of a bend about the centre c with radius r from angle a0 to a1 (radians), about every 15°. */
function bend(c: P2, r: number, a0: number, a1: number): P2[] {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 12)));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as P2;
  });
}

/**
 * A round tube of radius r along a path in one plane: `path` gives (s, y) points, `at` places them in the asset and
 * `side` is the normal of the plane. 12 sides with smooth normals; the ends stay open (they sit in the floor or in
 * another tube).
 */
function tube(path: P2[], r: number, at: (s: number, y: number) => Vector3, side: Vector3): BufferGeometry {
  const pts: Vector3[] = [];
  for (const [s, y] of path) {
    const p = at(s, y);
    if (!pts.length || pts[pts.length - 1].distanceTo(p) > 1e-6) pts.push(p);
  }
  const S = 12, pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  let len = 0;
  pts.forEach((p, i) => {
    if (i) len += p.distanceTo(pts[i - 1]);
    const t = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const n2 = new Vector3().crossVectors(t, side);
    for (let k = 0; k <= S; k++) {
      const a = (2 * Math.PI * k) / S;
      const d = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a));
      pos.push(p.x + r * d.x, p.y + r * d.y, p.z + r * d.z);
      nor.push(d.x, d.y, d.z);
      uv.push(len / (2 * Math.PI * r), k / S);
    }
  });
  for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < S; k++) {
    const a = i * (S + 1) + k, b = a + S + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export const bikeRack = defineAsset({
  id: "bike-rack", category: "architecture",
  title: { de: "Fahrradständer", en: "Bike rack" },
  description: {
    de: "Fahrradständer aus gebogenem Stahlrohr für Straßen, Schulhöfe und Bahnhöfe: eine Reihe Anlehnbügel, eckig oder rund, oder ein Wellenbügel aus einem Rohr; auf Fußplatten oder einbetoniert, mit Querstange und Warnstreifen.",
    en: "Bike racks of bent steel tube for streets, schoolyards and stations: a row of hoop stands, square or round, or a wave rack bent from one tube; on base plates or set in concrete, with a crossbar and warning bands.",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["hoop", "arch", "wave"],
      labels: { hoop: { de: "Bügel", en: "Hoop" }, arch: { de: "Rundbogen", en: "Arch" }, wave: { de: "Welle", en: "Wave" } }, default: "hoop",
      describe: { de: "Bügel: ein umgedrehtes U mit runden Ecken, an das sich je Seite ein Rad lehnt. Rundbogen: oben ein Halbkreis. Welle: ein Rohr in Schleifen auf und ab, die Räder stehen in den Lücken.", en: "Hoop: an upside-down U with round corners, one bike leans on each side. Arch: a half circle on top. Wave: one tube looping up and down, the bikes stand in the gaps." } },
    stands: { type: "integer", label: { de: "Bügel", en: "Stands" }, min: 1, max: 6, default: 2,
      describe: { de: "Anzahl der Bügel oder der oberen Schleifen der Welle: ein Bügel nimmt zwei Räder, eine Welle mit 4 Schleifen sieben.", en: "Number of hoops, or of top loops of the wave: a hoop takes two bikes, a wave with 4 loops seven." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.6, max: 1, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Oberkante des Rohrs über dem Boden: 0,8 m üblich, 0,6 m für Kinderräder, 1 m an Bahnhöfen.", en: "Top of the tube above the floor: 0.8 m usual, 0.6 m for children's bikes, 1 m at stations." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Abstand der beiden Beine eines Bügels, Mitte zu Mitte: 0,75 m üblich, 0,5 m knapp; die Welle nutzt ihn nicht.", en: "Distance between the two legs of a hoop, centre to centre: 0.75 m usual, 0.5 m tight; the wave does not use it." } },
    spacing: { type: "number", label: { de: "Abstand", en: "Spacing" }, min: 0.4, max: 1.4, step: 0.01, default: 1, unit: "m",
      describe: { de: "Abstand von Bügel zu Bügel oder von Schleife zu Schleife: 1 m bei Bügeln üblich, 0,6 m bei einer Welle; eine Schleife wird höchstens so breit wie die halbe Höhe.", en: "Distance from hoop to hoop, or from loop to loop: 1 m usual for hoops, 0.6 m for a wave; a loop is at most half the height wide." } },
    tube: { type: "number", label: { de: "Rohrdurchmesser", en: "Tube diameter" }, min: 0.03, max: 0.065, step: 0.001, default: 0.048, unit: "m",
      describe: { de: "Außendurchmesser des Stahlrohrs: 0,048 m üblich, 0,034 m leicht, 0,06 m schwer.", en: "Outside diameter of the steel tube: 0.048 m usual, 0.034 m light, 0.06 m heavy." } },
    rail: { type: "boolean", label: { de: "Querstange", en: "Crossbar" }, default: false,
      describe: { de: "Eine Querstange tief zwischen den Beinen eines Bügels, für Kinderräder und als Tastleiste; nicht bei der Welle.", en: "A crossbar low between the legs of a hoop, for children's bikes and as a tapping rail; not on the wave." } },
    mount: { type: "choice", label: { de: "Befestigung", en: "Mount" }, options: ["plate", "embedded"],
      labels: { plate: { de: "Fußplatte", en: "Base plate" }, embedded: { de: "Einbetoniert", en: "Set in concrete" } }, default: "plate",
      describe: { de: "Fußplatte: jedes Rohrende steht auf einer runden Platte, auf den Boden geschraubt. Einbetoniert: die Rohre verschwinden im Boden.", en: "Base plate: each tube end stands on a round plate bolted to the floor. Set in concrete: the tubes go straight into the ground." } },
    bands: { type: "boolean", label: { de: "Warnstreifen", en: "Warning bands" }, default: false,
      describe: { de: "Gelbe Streifen um die Beine der Bügel, damit man sie im Dunkeln sieht; nicht bei der Welle.", en: "Yellow bands around the legs of the hoops so they show in the dark; not on the wave." } },
    color: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#a3a9ad",
      describe: { de: "Farbe des Rohrs: verzinkt #a3a9ad, Schwarz #2a2b2e, Dunkelgrün #2f5d43, Blau #2f5d9a.", en: "Colour of the tube: galvanised #a3a9ad, black #2a2b2e, dark green #2f5d43, blue #2f5d9a." } },
  },
  presets: {
    sheffield: { label: { de: "Anlehnbügel", en: "Sheffield stands" }, values: { stands: 3, color: "#2a2b2e" } },
    "town-arch": { label: { de: "Rundbögen in der Stadt", en: "Town arches" }, values: { style: "arch", height: 0.75, width: 0.6, mount: "embedded", color: "#2f5d43" } },
    "school-wave": { label: { de: "Welle am Schulhof", en: "School wave" }, values: { style: "wave", stands: 4, spacing: 0.7, height: 0.85, color: "#2f5d9a" } },
    station: { label: { de: "Bahnhof", en: "Station" }, values: { stands: 6, height: 0.9, rail: true, bands: true } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 2 },
  build(p) {
    // Hollow tube drawn solid: about a quarter of the steel's density
    const stahl = material("metal", p.color, 1, 1800), streifen = material("paint", "#e8c22a", 1, 1800);
    const t = new Parts();
    const rt = p.tube / 2, h = p.height, top = h - rt;
    // A base plate under a tube end at (x, z)
    const fuss = (x: number, z: number) => {
      if (p.mount === "plate") t.add(stahl, turned([[0, 0], [rt + 0.045, 0], [rt + 0.045, 0.008], [rt + 0.006, 0.014], [rt + 0.006, 0.03], [rt, 0.03]], 16, x, 0, z));
    };
    if (p.style === "wave") {
      // Loops of radius rw: top bends at the top, bottom bends resting on the floor, the ends standing on the floor
      const rw = Math.min(p.spacing / 4, (h - 2 * rt) / 4);
      const n = p.stands, x0 = -(n - 1) * 2 * rw, yo = top - rw, yu = rt + rw;
      let path: P2[] = [[x0 - rw, 0]];
      for (let i = 0; i < n; i++) {
        const c = x0 + 4 * i * rw;
        path = path.concat(bend([c, yo], rw, Math.PI, 0));
        if (i < n - 1) path = path.concat(bend([c + 2 * rw, yu], rw, Math.PI, 2 * Math.PI));
      }
      const xe = x0 + 4 * (n - 1) * rw + rw;
      path.push([xe, 0]);
      t.add(stahl, tube(path, rt, (s, y) => new Vector3(s, y, 0), new Vector3(0, 0, 1)));
      fuss(x0 - rw, 0);
      fuss(xe, 0);
      return t.group();
    }
    // Hoops across x, each in its own y-z plane; the corners round, or a half circle for the arch
    const w = p.width / 2;
    const rc = Math.min(p.style === "arch" ? w : Math.min(0.16, w), top - 0.15);
    const knie = top - rc;
    const schiene = Math.min(0.35 * h, knie - 0.03);
    const band = Math.min(0.6 * h, knie - 0.09);
    for (let i = 0; i < p.stands; i++) {
      const x = (i - (p.stands - 1) / 2) * p.spacing;
      const at = (s: number, y: number) => new Vector3(x, y, s);
      const quer = new Vector3(1, 0, 0);
      const path: P2[] = [[-w, 0], ...bend([-w + rc, knie], rc, Math.PI, Math.PI / 2), ...bend([w - rc, knie], rc, Math.PI / 2, 0), [w, 0]];
      t.add(stahl, tube(path, rt, at, quer));
      if (p.rail) t.add(stahl, tube([[-w, schiene], [w, schiene]], rt * 0.8, at, quer));
      for (const s of [-1, 1]) {
        fuss(x, s * w);
        if (p.bands) t.add(streifen, turned([[rt, 0], [rt + 0.0015, 0], [rt + 0.0015, 0.07], [rt, 0.07]], 16, x, band, s * w));
      }
    }
    return t.group();
  },
});
