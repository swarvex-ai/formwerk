import { CatmullRomCurve3, CylinderGeometry, ExtrudeGeometry, Shape, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

/** A cup outline: half widths rz (front to back) and ry (up), exponent 2 an ellipse, 4 a rounded square */
const umriss = (rz: number, ry: number, n: number) => {
  const s = new Shape();
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2, c = Math.cos(a), si = Math.sin(a);
    const x = Math.sign(c) * rz * Math.abs(c) ** (2 / n), y = Math.sign(si) * ry * Math.abs(si) ** (2 / n);
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  return s;
};

/** A soft slab of the outline from x0 to x1 across the asset, its edges rounded by b */
const scheibe = (rz: number, ry: number, n: number, x0: number, x1: number, b: number) =>
  new ExtrudeGeometry(umriss(rz - b, ry - b, n), { depth: Math.max(0.001, x1 - x0 - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 1 })
    .translate(0, 0, b).rotateY(Math.PI / 2).translate(x0, 0, 0);

export const headphones = defineAsset({
  id: "headphones", category: "props",
  title: { de: "Kopfhörer", en: "Headphones" },
  description: {
    de: "Ohrumschließende Kopfhörer für Tonstudio, Schreibtisch, Plattenladen und DJ-Pult: zwei Ohrmuscheln mit weichen Polstern an Gabeln aus Metall, ein Kopfbügel mit Polster, dazu wahlweise ein glattes oder ein Spiralkabel mit Klinkenstecker und ein Ständer aus Metall oder Holz, auf dem sie hängen.",
    en: "Over-ear headphones for a recording studio, a desk, a record shop or a DJ booth: two ear cups with soft pads on metal forks, a padded headband, plus a straight or coiled cable with a jack plug and a metal or wooden stand to hang them on, if wanted.",
  },
  params: {
    width: { type: "number", label: { de: "Kopfweite", en: "Head width" }, min: 0.13, max: 0.19, step: 0.005, default: 0.15, unit: "m",
      describe: { de: "Abstand zwischen den beiden Polstern, also die Breite des Kopfes: 0,13 m ein Kinderkopf, 0,15 m üblich, 0,19 m weit aufgezogen.", en: "Distance between the two pads, the width of the head: 0.13 m a child's head, 0.15 m usual, 0.19 m pulled wide open." } },
    cup: { type: "number", label: { de: "Muschelgröße", en: "Cup size" }, min: 0.035, max: 0.06, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Halbe Breite einer Ohrmuschel von vorn nach hinten: 0,035 m kleine DJ-Kopfhörer, 0,045 m üblich, 0,06 m große Studiokopfhörer.", en: "Half the width of an ear cup from front to back: 0.035 m small DJ headphones, 0.045 m usual, 0.06 m large studio headphones." } },
    depth: { type: "number", label: { de: "Muscheltiefe", en: "Cup depth" }, min: 0.02, max: 0.05, step: 0.005, default: 0.03, unit: "m",
      describe: { de: "Wie dick die Schale einer Ohrmuschel ohne Polster ist: 0,02 m flach, 0,03 m üblich, 0,05 m dicke, geschlossene Studiomuscheln.", en: "How thick the shell of an ear cup is without the pad: 0.02 m flat, 0.03 m usual, 0.05 m thick closed studio cups." } },
    shape: { type: "choice", label: { de: "Muschelform", en: "Cup shape" }, options: ["oval", "round", "square"], default: "oval",
      labels: { oval: { de: "oval", en: "oval" }, round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" } },
      describe: { de: "Form der Ohrmuscheln: oval und höher als breit wie bei Studiokopfhörern, rund wie bei alten Kopfhörern oder eckig mit runden Ecken wie bei kabellosen.", en: "Shape of the ear cups: oval and taller than wide as on studio headphones, round as on old headphones, or square with round corners as on wireless ones." } },
    band: { type: "number", label: { de: "Bügelbreite", en: "Band width" }, min: 0.02, max: 0.045, step: 0.005, default: 0.03, unit: "m",
      describe: { de: "Breite des Kopfbügels von vorn nach hinten: 0,02 m ein schmaler Bügel, 0,03 m üblich, 0,045 m ein breiter, gut gepolsterter Bügel.", en: "Width of the headband from front to back: 0.02 m a narrow band, 0.03 m usual, 0.045 m a wide, well padded band." } },
    cable: { type: "choice", label: { de: "Kabel", en: "Cable" }, options: ["none", "straight", "coiled"], default: "straight",
      labels: { none: { de: "keins", en: "none" }, straight: { de: "glatt", en: "straight" }, coiled: { de: "Spiralkabel", en: "coiled" } },
      describe: { de: "Kein Kabel (kabellos), ein glattes Kabel oder ein Spiralkabel wie im Studio, jeweils mit Klinkenstecker am Ende auf dem Boden.", en: "No cable (wireless), a straight cable or a coiled cable as in a studio, each with a jack plug at its end on the floor." } },
    stand: { type: "choice", label: { de: "Ständer", en: "Stand" }, options: ["none", "metal", "wood"], default: "metal",
      labels: { none: { de: "keiner", en: "none" }, metal: { de: "Metall", en: "metal" }, wood: { de: "Holz", en: "wood" } },
      describe: { de: "Ohne Ständer stehen die Kopfhörer auf ihren Muscheln; mit Ständer hängen sie am Bügel über einem runden Fuß aus Metall oder Holz.", en: "Without a stand the headphones stand on their cups; with a stand they hang by the band above a round foot of metal or wood." } },
    shell: { type: "color", label: { de: "Schale", en: "Shell" }, default: "#26262a",
      describe: { de: "Farbe von Schalen und Bügel: #26262a schwarz, #e8e8ea weiß, #c8463a rot, #e8e0cc creme.", en: "Colour of the shells and the band: #26262a black, #e8e8ea white, #c8463a red, #e8e0cc cream." } },
    pads: { type: "color", label: { de: "Polster", en: "Pads" }, default: "#1a1a1c",
      describe: { de: "Farbe von Ohr- und Bügelpolster und Kabel: #1a1a1c schwarz, #6a4030 braunes Leder, #c8c8cc hellgrau.", en: "Colour of the ear and band pads and the cable: #1a1a1c black, #6a4030 brown leather, #c8c8cc light grey." } },
    metal: { type: "color", label: { de: "Metall", en: "Metal" }, default: "#b8bcc2",
      describe: { de: "Farbe von Gabeln, Schiebern, Deckeln, Stecker und Metallständer: #b8bcc2 Stahl, #b8913a Messing, #2a2a2e schwarz.", en: "Colour of the forks, sliders, caps, plug and metal stand: #b8bcc2 steel, #b8913a brass, #2a2a2e black." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a5a30",
      describe: { de: "Farbe des Holzständers: #8a5a30 Nussbaum, #c09060 Eiche, #3a2418 dunkel gebeizt.", en: "Colour of the wooden stand: #8a5a30 walnut, #c09060 oak, #3a2418 dark stain." } },
  },
  presets: {
    studio: { label: { de: "Studio", en: "Studio" }, values: { shape: "oval", cup: 0.05, depth: 0.04, cable: "coiled", stand: "metal", shell: "#26262a", pads: "#1a1a1c", metal: "#b8bcc2" } },
    dj: { label: { de: "DJ", en: "DJ" }, values: { shape: "round", cup: 0.04, depth: 0.025, band: 0.025, cable: "coiled", stand: "none", shell: "#c8463a", pads: "#1a1a1c", metal: "#2a2a2e" } },
    retro: { label: { de: "Retro", en: "Retro" }, values: { shape: "round", cup: 0.05, depth: 0.035, band: 0.035, cable: "straight", stand: "wood", shell: "#e8e0cc", pads: "#6a4030", metal: "#b8913a", wood: "#8a5a30" } },
    wireless: { label: { de: "Kabellos", en: "Wireless" }, values: { shape: "square", cup: 0.045, depth: 0.03, cable: "none", stand: "none", shell: "#e8e8ea", pads: "#c8c8cc", metal: "#b8bcc2" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    // Shells and band are hollow plastic, the pads foam
    const schale = material("plastic", p.shell, 1, 400);
    const polster = material("plastic", p.pads, 1, 150);
    const blech = material("metal", p.metal, 2);
    const fuss = p.stand === "wood" ? material("wood", p.wood, 3) : blech;
    const n = p.shape === "square" ? 4 : 2, rz = p.cup, ry = p.shape === "oval" ? p.cup * 1.3 : p.cup;
    const W = p.width / 2, padT = 0.022, xa = W + padT + p.depth, xc = W + padT + p.depth / 2;
    // Fork around each cup, a slider up to the band, the band arching over the head (an ellipse) with its pad below
    const g = 0.005, rf = 0.0035, gab = 0.004, L = 0.03;
    const hb = xc * 0.95, th = 0.007, kissen = 0.012;
    // Heights relative to the cup centres; with a stand they hang 4 cm above its foot, without one they stand on the cups
    const yb0 = ry + g + L, oben = yb0 + hb - th / 2 - kissen;
    const fussH = 0.014, cy = p.stand === "none" ? ry : fussH + 0.04 + ry;
    const yb = cy + yb0;
    for (const s of [-1, 1]) {
      t.add(polster, scheibe(rz * 0.94, ry * 0.94, n, s > 0 ? W : -W - padT, s > 0 ? W + padT : -W, 0.008).translate(0, cy, 0));
      t.add(schale, scheibe(rz, ry, n, s > 0 ? W + padT : -xa, s > 0 ? xa : -W - padT, 0.004).translate(0, cy, 0));
      // A metal cap on the outer face
      t.add(blech, new CylinderGeometry(rz * 0.55, rz * 0.55, 0.003, 24).rotateZ(Math.PI / 2).translate(s * (xa + 0.0015), cy, 0));
      // The fork: a rod around the cup from its front over the top to its back, and a pivot button at each end
      const bogen: Vector3[] = [];
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI;
        bogen.push(new Vector3(s * xc, cy + (ry + g) * Math.sin(a), (rz + g) * Math.cos(a)));
      }
      t.add(blech, new TubeGeometry(new CatmullRomCurve3(bogen), 24, rf, 6, false));
      for (const z of [-1, 1]) t.add(blech, new CylinderGeometry(gab, gab, g + 0.002, 10).rotateX(Math.PI / 2).translate(s * xc, cy, z * (rz + g / 2 - 0.001)));
      // The slider: a flat bar from the fork's top into the band
      t.add(blech, rounded(0.004, L + 0.008, 0.012, 0.0015, s * xc, cy + ry + g + L / 2 + 0.002, 0));
    }
    // The band: a strip with a rounded section along half an ellipse from one slider to the other
    const P = (u: number) => new Vector3(xc * Math.cos(u * Math.PI), yb + hb * Math.sin(u * Math.PI), 0);
    const Nrm = (u: number) => new Vector3(hb * Math.cos(u * Math.PI), xc * Math.sin(u * Math.PI), 0).normalize();
    const streifen = (u0: number, u1: number, versatz: number, dick: number, breit: number, nu: number) => grid(nu, 12, (u, v) => {
      const w = u0 + (u1 - u0) * u, a = v * Math.PI * 2, c = Math.cos(a), si = Math.sin(a);
      const q = Math.sign(c) * Math.abs(c) ** 0.5, r = Math.sign(si) * Math.abs(si) ** 0.5;
      return P(w).add(Nrm(w).multiplyScalar(versatz + q * dick / 2)).add(new Vector3(0, 0, r * breit / 2));
    }, (q) => q.clone().sub(P((u0 + u1) / 2).add(Nrm((u0 + u1) / 2).multiplyScalar(versatz))));
    t.add(schale, streifen(0, 1, 0, th, p.band, 32));
    t.add(polster, streifen(0.2, 0.8, -th / 2 - kissen / 2 + 0.001, kissen, p.band * 0.85, 20));
    if (p.stand !== "none") {
      // A round foot, a post and a saddle the band pad rests on
      const top = cy + oben;
      t.add(fuss, turned([[0, 0], [0.07, 0], [0.072, 0.004], [0.07, fussH], [0.03, fussH + 0.003], [0, fussH + 0.003]], 32));
      t.add(fuss, turned([[0, 0], [0.009, 0], [0.008, top - fussH - 0.012], [0, top - fussH - 0.012]], 14, 0, fussH));
      t.add(fuss, rounded(0.03, 0.012, p.band + 0.02, 0.005, 0, top - 0.006, 0));
    }
    if (p.cable !== "none") {
      // The cable leaves the left cup low at the back, drops to the floor and curls away behind, ending in a jack plug
      const cr = 0.0022, a = 0.6, coil = p.cable === "coiled" ? 0.006 : 0, boden = cr + coil;
      const start = new Vector3(-xc, cy - ry * Math.cos(a) * 0.98, -rz * Math.sin(a) * 0.98);
      const weg = [start, new Vector3(-xc - 0.01, start.y - 0.025, start.z - 0.02)];
      const fall = start.y - boden;
      if (fall > 0.08) weg.push(new Vector3(-xc - 0.02, boden + fall * 0.35, start.z - 0.04));
      weg.push(new Vector3(-xc - 0.03, boden + 0.004, start.z - 0.08), new Vector3(-xc - 0.02, boden, start.z - 0.16),
        new Vector3(-xc + 0.06, boden, start.z - 0.22), new Vector3(-xc + 0.16, boden, start.z - 0.2));
      const pfad = new CatmullRomCurve3(weg, false, "centripetal");
      if (coil > 0) {
        // A helix around the path, starting straight for 4 cm at the cup
        const n0 = 400, fr = pfad.computeFrenetFrames(n0, false), len = pfad.getLength(), punkte: Vector3[] = [];
        for (let i = 0; i <= n0; i++) {
          const u = i / n0, l = u * len, r = Math.min(1, Math.max(0, (l - 0.03) / 0.02)) * coil, w = (l / 0.011) * Math.PI * 2;
          punkte.push(pfad.getPointAt(u).add(fr.normals[i].clone().multiplyScalar(Math.cos(w) * r)).add(fr.binormals[i].clone().multiplyScalar(Math.sin(w) * r)));
        }
        t.add(polster, new TubeGeometry(new CatmullRomCurve3(punkte), 600, cr, 5, false));
      } else {
        t.add(polster, new TubeGeometry(pfad, 48, cr, 6, false));
      }
      // The plug lying on the floor along the cable's end
      const ende = pfad.getPointAt(1), dir = pfad.getTangentAt(1).setY(0).normalize();
      const ang = Math.atan2(dir.x, dir.z);
      t.add(polster, new CylinderGeometry(0.005, 0.0045, 0.025, 10).rotateX(Math.PI / 2).rotateY(ang).translate(ende.x + dir.x * 0.0125, 0.005, ende.z + dir.z * 0.0125));
      t.add(blech, new CylinderGeometry(0.0018, 0.0018, 0.016, 8).rotateX(Math.PI / 2).rotateY(ang).translate(ende.x + dir.x * 0.033, 0.005, ende.z + dir.z * 0.033));
    }
    return t.group();
  },
});
