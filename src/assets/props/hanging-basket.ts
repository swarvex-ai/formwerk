import { CatmullRomCurve3, IcosahedronGeometry, Quaternion, TorusGeometry, TubeGeometry, Vector3, type BufferGeometry, type Material } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

// A geometry built standing on the origin along +y, tilted towards `dir` and moved to `at`
function place(g: BufferGeometry, dir: Vector3, at: Vector3) {
  return g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())).translate(at.x, at.y, at.z);
}

// A leaf from the stem outwards, both faces built: narrow at the base, widest past the middle, drooping to its tip
function leaf(out: [Material, BufferGeometry][], m: Material, at: Vector3, yaw: number, len: number, w: number, rise: number) {
  const ca = Math.cos(yaw), sa = Math.sin(yaw);
  const f = (u: number, v: number) => {
    const half = w * Math.sin(Math.PI * (0.1 + 0.9 * v)) * (u * 2 - 1), d = len * v;
    return new Vector3(at.x + ca * d - sa * half, at.y + d * rise - len * 0.35 * v * v, at.z + sa * d + ca * half);
  };
  out.push([m, grid(1, 3, f, () => new Vector3(0, 1, 0))], [m, grid(1, 3, f, () => new Vector3(0, -1, 0))]);
}

export const hangingBasket = defineAsset({
  id: "hanging-basket", category: "props",
  title: { de: "Blumenampel", en: "Hanging basket" },
  description: {
    de: "Eine Blumenampel für Hauswände, Veranden und Ladeneingänge: ein Drahtkorb mit Kokosmatte, der an Ketten von einem Ring mit Haken hängt, oben voller Blätter und Blüten, mit Ranken, die über den Rand nach unten hängen.",
    en: "A hanging basket for house walls, porches and shop doors: a wire basket lined with coir, hanging on chains from a ring with a hook, full of leaves and flowers on top, with trailing stems that hang down over the rim.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.25, max: 0.5, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Durchmesser des Korbs am Rand: 0,25 m eine kleine Ampel am Fenster, 0,35 m üblich, 0,5 m eine große Ampel vor einem Gasthaus.", en: "Diameter of the basket at the rim: 0.25 m a small basket by a window, 0.35 m usual, 0.5 m a large basket outside an inn." } },
    chains: { type: "integer", label: { de: "Ketten", en: "Chains" }, min: 3, max: 4, default: 3,
      describe: { de: "Zahl der Ketten vom Rand zum Ring: 3 üblich, 4 bei großen, schweren Körben.", en: "Number of chains from the rim to the ring: 3 usual, 4 for large, heavy baskets." } },
    chainLength: { type: "number", label: { de: "Kettenlänge", en: "Chain length" }, min: 0.25, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe vom Korbrand bis zum Ring, an dem die Ketten zusammenlaufen: 0,25 m kurz unter einem Vordach, 0,45 m üblich, 0,7 m lang von einer hohen Konsole.", en: "Height from the basket rim up to the ring where the chains meet: 0.25 m short under a canopy, 0.45 m usual, 0.7 m long from a high bracket." } },
    trail: { type: "number", label: { de: "Ranken", en: "Trailing" }, min: 0, max: 0.6, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Wie weit die Ranken unter den Rand hängen: 0 keine Ranken, 0,3 m eine gut eingewachsene Ampel, 0,6 m lange Ranken im Spätsommer.", en: "How far the trailing stems hang below the rim: 0 no trailing stems, 0.3 m a well-grown basket, 0.6 m long trails in late summer." } },
    bloom: { type: "choice", label: { de: "Blüten", en: "Blooms" }, options: ["petunia", "geranium", "none"], default: "petunia",
      labels: { petunia: { de: "Petunien", en: "Petunias" }, geranium: { de: "Geranien", en: "Geraniums" }, none: { de: "Nur Blätter", en: "Leaves only" } },
      describe: { de: "Form der Blüten: offene Petunientrichter, runde Geraniendolden oder nur Blätter wie bei Efeu.", en: "Shape of the blooms: open petunia trumpets, round geranium clusters, or only leaves as with ivy." } },
    fullness: { type: "number", label: { de: "Fülle", en: "Fullness" }, min: 0.3, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Wie dicht die Ampel bepflanzt ist: 0,3 frisch gepflanzt im Frühjahr, 0,7 gut eingewachsen, 1 übervoll im Hochsommer.", en: "How densely the basket is planted: 0.3 freshly planted in spring, 0.7 well grown, 1 overflowing in high summer." } },
    colour: { type: "color", label: { de: "Blütenfarbe", en: "Bloom colour" }, default: "#c2307a",
      describe: { de: "Farbe der Blüten: Magenta #c2307a, Rot #d02a2a, Violett #6a3fa0, Weiß #f2efe6, Lachs #f08a6a.", en: "Colour of the blooms: magenta #c2307a, red #d02a2a, violet #6a3fa0, white #f2efe6, salmon #f08a6a." } },
    frameColour: { type: "color", label: { de: "Drahtfarbe", en: "Wire colour" }, default: "#26282a",
      describe: { de: "Farbe von Drahtkorb und Ketten: Schwarz #26282a, Dunkelgrün #2c4a34, verzinkt #9aa0a6.", en: "Colour of the wire basket and the chains: black #26282a, dark green #2c4a34, galvanised #9aa0a6." } },
  },
  presets: {
    "petunia-basket": { label: { de: "Petunienampel", en: "Petunia basket" }, values: { bloom: "petunia", colour: "#6a3fa0", trail: 0.4, fullness: 0.85 } },
    "geranium-inn": { label: { de: "Geranien am Gasthaus", en: "Inn geraniums" }, values: { diameter: 0.5, chains: 4, chainLength: 0.6, bloom: "geranium", colour: "#d02a2a", trail: 0.2 } },
    ivy: { label: { de: "Efeuampel", en: "Ivy basket" }, values: { diameter: 0.3, bloom: "none", trail: 0.55, fullness: 0.6, frameColour: "#2c4a34" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 30000, drawCalls: 4 },
  build(p, seed) {
    const r = rng(seed);
    const draht = material("iron", p.frameColour, 4, 1200, { rust: 0.1 });
    // The liner is drawn solid: coir and wet compost weigh about 500 kg per m³ of the bowl
    const matte = material("leaf", "#6b4a2c", 1, 500, { plain: true });
    const gruen = material("leaf", "#3e7a34", 1, 200, { plain: true });
    const bluete = material("paint", p.colour);
    // Everything is built with the rim at y = 0 and lifted at the end, so the lowest trailing leaf stands on the floor
    const teile: [Material, BufferGeometry][] = [];
    const R = p.diameter / 2, T = R * 0.85, w = 0.003;
    // The bowl: half an ellipsoid from the rim down to its bottom
    const bowl = (a: number) => [R * Math.sin(a), -T * Math.cos(a)] as const;

    // Wire frame: ribs from the bottom ring to the rim, a ring halfway and a thicker rim ring
    const ribs = 8;
    for (let k = 0; k < ribs; k++) {
      const yaw = (k / ribs) * Math.PI * 2, pts: Vector3[] = [];
      for (let j = 0; j <= 8; j++) {
        const [x, y] = bowl(0.25 + (Math.PI / 2 - 0.25) * (j / 8));
        pts.push(new Vector3(Math.cos(yaw) * (x + w), y - w * 0.6, Math.sin(yaw) * (x + w)));
      }
      teile.push([draht, new TubeGeometry(new CatmullRomCurve3(pts), 10, w, 4)]);
    }
    for (const [a, dick] of [[0.25, w], [0.9, w], [Math.PI / 2, w * 1.8]] as const) {
      const [x, y] = bowl(a);
      teile.push([draht, new TorusGeometry(x + w, dick, 4, 24).rotateX(Math.PI / 2).translate(0, y, 0)]);
    }
    // Coir liner just inside the wire, closed at the top by the compost a little under the rim
    const profil: [number, number][] = [];
    for (let j = 0; j <= 8; j++) { const [x, y] = bowl((Math.PI / 2) * (j / 8)); profil.push([j === 0 ? 0 : x, y]); }
    profil.push([R * 0.97, 0.004], [R * 0.9, -0.012], [0, -0.016]);
    teile.push([matte, turned(profil, 16)]);

    // Chains: from lugs on the rim to the ring above the middle, oval links turned a quarter from one to the next
    const top = new Vector3(0, p.chainLength, 0), link = 0.026;
    for (let k = 0; k < p.chains; k++) {
      const yaw = (k / p.chains) * Math.PI * 2 + Math.PI / 2;
      const from = new Vector3(Math.cos(yaw) * (R + w), w * 1.8, Math.sin(yaw) * (R + w));
      const dir = top.clone().sub(from), len = dir.length(), n = Math.max(2, Math.round(len / link));
      for (let j = 0; j < n; j++) {
        const g = new TorusGeometry(0.0075, 0.0022, 4, 8).scale(1, 1.6, 1);
        if (j % 2) g.rotateY(Math.PI / 2);
        teile.push([draht, place(g.rotateY(yaw), dir, from.clone().addScaledVector(dir, (j + 0.5) / n))]);
      }
    }
    // The ring where the chains meet and an S-hook above it
    teile.push([draht, new TorusGeometry(0.022, 0.004, 6, 16).translate(0, p.chainLength + 0.015, 0)]);
    teile.push([draht, new TorusGeometry(0.018, 0.0035, 4, 12, Math.PI * 1.4).rotateZ(-Math.PI * 0.95).translate(0, p.chainLength + 0.05, 0)]);
    teile.push([draht, new TorusGeometry(0.018, 0.0035, 4, 12, Math.PI * 1.4).rotateZ(Math.PI * 0.05).translate(0, p.chainLength + 0.086, 0)]);

    // Bloom shapes: an open trumpet with a dished face (closed, so it shows from every side), or a round cluster of florets
    const B = 0.028 + 0.012 * R;
    const trichter = turned([[0, 0], [0.12, 0.05], [0.22, 0.55], [0.55, 0.9], [1, 1.05], [0.95, 1.12], [0.3, 0.95], [0, 0.9]], 8);
    const bloomAt = (at: Vector3, dir: Vector3) => {
      if (p.bloom === "petunia") teile.push([bluete, place(trichter.clone().scale(B, B * 0.9, B), dir, at)]);
      else if (p.bloom === "geranium") {
        for (let q = 0; q < 5; q++) {
          const a = q * 1.26 + r(), d = q === 0 ? 0 : B * 0.55;
          teile.push([bluete, new IcosahedronGeometry(B * 0.5, 0).translate(at.x + Math.cos(a) * d, at.y + (q === 0 ? B * 0.45 : B * 0.15), at.z + Math.sin(a) * d)]);
        }
      }
    };
    // The top: a mound of leaves and blooms rising from the compost, more of them the fuller the basket
    const mound = Math.round(8 + 18 * p.fullness), L = 0.04 + 0.06 * R;
    for (let k = 0; k < mound; k++) {
      const a = k * 2.4 + r() * 0.5, d = R * 0.8 * Math.sqrt((k + 0.5) / mound);
      const fuss = new Vector3(Math.cos(a) * d, -0.016, Math.sin(a) * d);
      const lean = new Vector3(Math.cos(a) * d / R * 0.9, 1, Math.sin(a) * d / R * 0.9).normalize();
      const h = (0.05 + 0.07 * p.fullness) * (1 - 0.5 * d / R) * (0.8 + 0.4 * r());
      const kopf = fuss.clone().addScaledVector(lean, h);
      teile.push([gruen, place(turned([[0.0025, 0], [0.002, h]], 3), lean, fuss)]);
      // Three leaves per plant spread low over the compost and hide it
      for (let q = 0; q < 3; q++) leaf(teile, gruen, fuss.clone().addScaledVector(lean, h * (0.25 + 0.25 * q)), a + q * 2.1 + r(), L * (1.1 - 0.15 * q) * (0.85 + 0.3 * r()), L * 0.42, 0.15 + 0.15 * q);
      if (p.bloom === "none") leaf(teile, gruen, kopf, a + r(), 0.04, 0.016, 0.7);
      else bloomAt(kopf, lean);
    }
    // Trailing stems: over the rim and down, a leaf pair at every node and a bloom at every other one
    if (p.trail > 0.02) {
      const vines = Math.round(5 + 7 * p.fullness);
      for (let k = 0; k < vines; k++) {
        const a = (k / vines) * Math.PI * 2 + r() * 0.4, drop = p.trail * (0.55 + 0.45 * r()), sway = (r() - 0.5) * 0.08;
        const ca = Math.cos(a), sa = Math.sin(a), pts: Vector3[] = [];
        for (let j = 0; j <= 6; j++) {
          const s = j / 6, out = R * 0.92 + 0.035 * Math.sin(Math.min(1, s * 2.5) * Math.PI / 2) + 0.015 * s;
          pts.push(new Vector3(ca * out - sa * sway * s * s, 0.012 - drop * Math.pow(s, 1.3), sa * out + ca * sway * s * s));
        }
        const curve = new CatmullRomCurve3(pts);
        teile.push([gruen, new TubeGeometry(curve, 8, 0.0022, 3)]);
        const nodes = Math.max(2, Math.round(drop / 0.045));
        for (let j = 1; j <= nodes; j++) {
          const at = curve.getPoint(j / (nodes + 0.3));
          for (const s of [-1, 1]) leaf(teile, gruen, at, a + s * (0.9 + 0.4 * r()), 0.035 + 0.01 * r(), 0.014, -0.2);
          if (p.bloom !== "none" && j % 2 === 0) bloomAt(at.clone().add(new Vector3(ca * 0.015, 0, sa * 0.015)), new Vector3(ca, -0.6, sa));
        }
      }
    }

    let low = Infinity;
    for (const [, g] of teile) { g.computeBoundingBox(); low = Math.min(low, g.boundingBox!.min.y); }
    const t = new Parts();
    for (const [m, g] of teile) t.add(m, g.translate(0, -low, 0));
    return t.group();
  },
});
