import { BufferGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

// A twine from a to b with radius r (open ends, four sides)
const garn = (a: Vector3, b: Vector3, r: number): BufferGeometry => {
  const d = new Vector3().subVectors(b, a);
  const g = new CylinderGeometry(r, r, d.length(), 4, 1, true);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

export const netRack = defineAsset({
  id: "net-rack", category: "props",
  title: { de: "Netzgestell", en: "Net rack" },
  description: {
    de: "Ein Gestell zum Trocknen von Fischernetzen für Häfen, Strände und Fischerdörfer: eine runde Stange auf gekreuzten Holzböcken oder auf Pfosten mit Fußkreuz, darüber zwischen den Stützen je ein Netz aus Rautenmaschen, das auf beiden Seiten herabhängt, auf Wunsch mit Korkschwimmern an der unteren Kante.",
    en: "A rack for drying fishing nets in harbours, on beaches and in fishing villages: a round pole on crossed wooden trestles or on posts with a cross foot, and between each pair of supports a net of diamond mesh hanging down on both sides, with cork floats along the lower edge if you like.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2, max: 5, step: 0.1, default: 3, unit: "m",
      describe: { de: "Länge der Stange: 2 m ein kurzes Gestell, 3 m üblich, 5 m ein langes Gestell am Strand.", en: "Length of the pole: 2 m a short rack, 3 m usual, 5 m a long rack on the beach." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.4, max: 2.2, step: 0.01, default: 1.8, unit: "m",
      describe: { de: "Höhe der Stangenmitte über dem Boden: 1,4 m niedrig, 1,8 m üblich, 2,2 m hoch für lange Netze.", en: "Height of the middle of the pole above the floor: 1.4 m low, 1.8 m usual, 2.2 m tall for long nets." } },
    drop: { type: "number", label: { de: "Netzlänge", en: "Drop" }, min: 0.4, max: 1.6, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Wie weit das Netz unter der Stange herabhängt, höchstens bis 0,15 m über dem Boden: 0,4 m ein kurzes Stück, 1,1 m üblich, 1,6 m fast bis zum Boden.", en: "How far the net hangs below the pole, at most to 0.15 m above the floor: 0.4 m a short piece, 1.1 m usual, 1.6 m almost to the floor." } },
    supports: { type: "integer", label: { de: "Stützen", en: "Supports" }, min: 2, max: 4, default: 2,
      describe: { de: "Stützen unter der Stange, zwischen je zwei hängt ein Netz: 2 an den Enden, 3 oder 4 bei einem langen Gestell.", en: "Supports under the pole, with a net between each two: 2 at the ends, 3 or 4 on a long rack." } },
    stand: { type: "choice", label: { de: "Stütze", en: "Stand" }, options: ["trestle", "posts"],
      labels: { trestle: { de: "Kreuzbock", en: "crossed trestle" }, posts: { de: "Pfosten", en: "posts" } }, default: "trestle",
      describe: { de: "Kreuzbock: zwei schräge Beine kreuzen sich, die Stange liegt in der Gabel darüber; Pfosten: ein senkrechter Pfosten auf einem Fußkreuz mit zwei Streben, die Stange liegt oben zwischen zwei Zapfen.", en: "Crossed trestle: two slanted legs cross and the pole lies in the fork above; posts: an upright post on a cross foot with two struts, the pole lies on top between two pegs." } },
    floats: { type: "boolean", label: { de: "Schwimmer", en: "Floats" }, default: true,
      describe: { de: "An: Korkschwimmer hängen alle 0,3 m an der unteren Kante der vorderen Netzseite. Aus: nur die Netzleine.", en: "On: cork floats hang every 0.3 m on the lower edge of the front side of the net. Off: only the net line." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a7458",
      describe: { de: "Farbe von Stange und Stützen: #8a7458 verwittertes Holz, #b89468 frisches Holz, #5a4a3a dunkel und geteert.", en: "Colour of the pole and the supports: #8a7458 weathered wood, #b89468 fresh wood, #5a4a3a dark and tarred." } },
    net: { type: "color", label: { de: "Netz", en: "Net" }, default: "#c8b68c",
      describe: { de: "Farbe des Netzes: #c8b68c Hanf, #3e6a5a grün, #b84a2a lohbraun gegerbt, #2a4a7a blau.", en: "Colour of the net: #c8b68c hemp, #3e6a5a green, #b84a2a tan-barked brown, #2a4a7a blue." } },
  },
  presets: {
    harbour: { label: { de: "Hafen", en: "Harbour" }, values: { net: "#b84a2a" } },
    "long-rack": { label: { de: "Langes Gestell", en: "Long rack" }, values: { length: 5, supports: 3, drop: 1.4, height: 2, net: "#3e6a5a" } },
    "post-rack": { label: { de: "Pfostengestell", en: "Post rack" }, values: { stand: "posts", length: 2.4, height: 1.5, drop: 0.8, floats: false, wood: "#b89468", net: "#2a4a7a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 18000, drawCalls: 3 },
  build(p, seed) {
    const holz = material("wood", p.wood, 2, undefined, { grain: "part" }), netz = material("wood", p.net, 1, undefined, { plain: true });
    const kork = material("wood", "#b08858", 6, 240, { plain: true });
    const t = new Parts(), r = rng(seed), L = p.length, H = p.height, n = p.supports;
    const rp = 0.04, leg = 0.07, half = leg / 2;

    // The pole along x, its middle at the height
    t.add(holz, grained(new CylinderGeometry(rp, rp, L, 12).rotateZ(Math.PI / 2).translate(0, H, 0), "x"));
    const xs = Array.from({ length: n }, (_, i) => -L / 2 + 0.2 + (i * (L - 0.4)) / (n - 1));

    for (const x of xs) {
      if (p.stand === "trestle") {
        // Two legs lean 20° and cross under the pole; the pole touches the inner faces of both legs above the crossing
        const lean = (20 * Math.PI) / 180, sin = Math.sin(lean), cos = Math.cos(lean), lift = half * sin;
        const yc = H - (rp + half) / sin, zf = (yc - lift) * Math.tan(lean), len = yc / cos + 0.22;
        for (const k of [-1, 1]) {
          const g = rounded(leg, len, leg, 0.004, 0, len / 2, 0, 1).rotateX(-k * lean);
          g.computeBoundingBox();
          g.translate(x + k * (half + 0.003), -g.boundingBox!.min.y, k * zf);
          t.add(holz, grained(g, "y"));
        }
        // A bolt through both legs at the crossing
        t.add(holz, grained(new CylinderGeometry(0.012, 0.012, 2 * leg + 0.04, 8).rotateZ(Math.PI / 2).translate(x, yc, 0), "x"));
      } else {
        // An upright post up to the pole's underside, two pegs beside the pole, a cross foot and two struts along z
        const pw = 0.09, top = H - rp;
        t.add(holz, grained(rounded(pw, top - 0.06, pw, 0.004, x, 0.06 + (top - 0.06) / 2, 0, 1), "y"));
        for (const k of [-1, 1]) t.add(holz, grained(new CylinderGeometry(0.012, 0.012, 0.1, 8).translate(x, top + 0.05, k * (rp + 0.014)), "y"));
        t.add(holz, grained(rounded(0.1, 0.06, 0.8, 0.004, x, 0.03, 0, 1), "z"));
        t.add(holz, grained(rounded(0.5, 0.04, 0.1, 0.004, x, 0.02, 0, 1), "x"));
        for (const k of [-1, 1]) {
          const a = new Vector3(x, 0.07, k * 0.3), b = new Vector3(x, 0.5, k * (pw / 2)), d = new Vector3().subVectors(b, a);
          const g = rounded(0.05, d.length(), 0.03, 0.003, 0, 0, 0, 1);
          g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()));
          t.add(holz, grained(g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), "y"));
        }
      }
    }

    // The nets: one between each pair of supports, over the pole and down both sides as diamond mesh. The lower edge
    // waves a little and the sides billow out between rows; both come from the seed
    const drop = Math.min(p.drop, H - 0.15), m = 0.14, rn = rp + 0.006, gap = 0.13;
    for (let b = 0; b < n - 1; b++) {
      const xa = xs[b] + gap, xb = xs[b + 1] - gap, nu = Math.max(2, Math.round((xb - xa) / m)), nv = Math.max(2, Math.round(drop / m));
      // The head line along the top of the pole, where both sides meet
      t.add(netz, garn(new Vector3(xa, H + rn, 0), new Vector3(xb, H + rn, 0), 0.008));
      for (const s of [-1, 1]) {
        const welle = r() * 6.28, bausch = 0.03 + 0.03 * r();
        // Row j = 0 lies on top of the pole, j = 1 wraps it at 45°, j = 2 at its side, then the net hangs down to the
        // lower edge at j = nv + 2
        const pkt = (i: number, j: number) => {
          const u = i / nu, x = xa + (xb - xa) * u;
          if (j < 2) return new Vector3(x, H + rn * Math.cos((j * Math.PI) / 4), s * rn * Math.sin((j * Math.PI) / 4));
          const v = (j - 2) / nv, unten = drop * (1 - 0.05 * (1 + Math.sin(welle + 9 * u))), y = H - unten * v;
          return new Vector3(x, y, s * (rn + bausch * Math.sin(Math.PI * v) * (0.6 + 0.4 * Math.sin(welle + 5 * u))));
        };
        for (let i = 0; i < nu; i++) for (let j = 0; j < nv + 2; j++) {
          t.add(netz, garn(pkt(i, j), pkt(i + 1, j + 1), 0.005));
          t.add(netz, garn(pkt(i + 1, j), pkt(i, j + 1), 0.005));
        }
        // The lines along the lower edge and down both ends
        for (let i = 0; i < nu; i++) t.add(netz, garn(pkt(i, nv + 2), pkt(i + 1, nv + 2), 0.008));
        for (const i of [0, nu]) for (let j = 0; j < nv + 2; j++) t.add(netz, garn(pkt(i, j), pkt(i, j + 1), 0.006));
        // Cork floats every 0.3 m on the lower edge of the front side, lying along it
        if (p.floats && s === 1) {
          const nf = Math.max(1, Math.floor((xb - xa) / 0.3));
          for (let f = 0; f < nf; f++) {
            const u = (f + 0.5) / nf, q = pkt(u * nu, nv + 2);
            t.add(kork, new CylinderGeometry(0.035, 0.035, 0.07, 10).rotateZ(Math.PI / 2).scale(1, 0.75, 1).translate(q.x, q.y - 0.018, q.z + 0.01));
          }
        }
      }
    }
    return t.group();
  },
});
