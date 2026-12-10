import { BufferGeometry, CircleGeometry, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

const OBEN = new Vector3(0, 1, 0);

/** A round tube through `punkte` with the radius `radien` at each point, closed in a dome at the end. */
function zweig(punkte: Vector3[], radien: number[], um = 8): BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  let n = new Vector3(1, 0, 0), vorher = -1;
  const ring = (c: Vector3, t: Vector3, r: number, v: number) => {
    n = n.clone().sub(t.clone().multiplyScalar(n.dot(t)));
    if (n.lengthSq() < 1e-8) n = new Vector3(0, 0, 1).cross(t);
    n.normalize();
    const b = new Vector3().crossVectors(t, n), start = pos.length / 3;
    for (let i = 0; i <= um; i++) {
      const a = (i / um) * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r;
      pos.push(c.x + n.x * x + b.x * y, c.y + n.y * x + b.y * y, c.z + n.z * x + b.z * y);
      uv.push(i / um, v);
    }
    if (vorher >= 0) for (let i = 0; i < um; i++) idx.push(vorher + i, vorher + i + 1, start + i + 1, vorher + i, start + i + 1, start + i);
    vorher = start;
  };
  const tangente = (i: number) => punkte[Math.min(i + 1, punkte.length - 1)].clone().sub(punkte[Math.max(i - 1, 0)]).normalize();
  punkte.forEach((c, i) => ring(c, tangente(i), radien[i], i / punkte.length));
  const ende = punkte[punkte.length - 1], t = tangente(punkte.length - 1), r = radien[radien.length - 1];
  for (let k = 1; k <= 3; k++) { const a = (k / 4) * (Math.PI / 2); ring(ende.clone().addScaledVector(t, r * Math.sin(a)), t, r * Math.cos(a), 1); }
  const spitze = pos.length / 3, s = ende.clone().addScaledVector(t, r);
  pos.push(s.x, s.y, s.z); uv.push(0.5, 1);
  for (let i = 0; i < um; i++) idx.push(vorher + i, vorher + i + 1, spitze);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const coral = defineAsset({
  id: "coral", category: "nature",
  title: { de: "Koralle", en: "Coral" },
  description: {
    de: "Eine Koralle für Riff und Aquarium: ein Geweih aus verzweigten, sich verjüngenden Ästen auf einem Stein, oder eine Hirnkoralle, eine flache Kuppel mit gewundenen Rillen; jeder Seed verzweigt sie anders.",
    en: "A coral for a reef or an aquarium: an antler of branching, tapering arms on a rock, or a brain coral, a low dome with winding grooves; every seed branches it differently.",
  },
  params: {
    form: { type: "choice", label: { de: "Wuchsform", en: "Growth form" }, options: ["branching", "brain"], default: "branching",
      labels: { branching: { de: "Verzweigt", en: "Branching" }, brain: { de: "Hirnkoralle", en: "Brain coral" } },
      describe: { de: "Verzweigt: Äste wie ein Hirschgeweih auf einem Stein, wie eine Geweihkoralle. Hirnkoralle: eine flache Kuppel mit gewundenen Rillen.", en: "Branching: arms like a stag's antlers on a rock, like a staghorn coral. Brain coral: a low dome with winding grooves." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.1, max: 1.5, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Höhe über dem Boden: 0,15 m eine kleine Koralle im Aquarium, 0,5 m üblich am Riff, 1,5 m ein großer Stock.", en: "Height above the ground: 0.15 m a small coral in an aquarium, 0.5 m usual on a reef, 1.5 m a large colony." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.1, max: 2, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite des Steins oder der Kuppel: 0,15 m im Aquarium, 0,6 m üblich, 2 m eine große Hirnkoralle; die Äste ragen etwas darüber hinaus.", en: "Width of the rock or the dome: 0.15 m in an aquarium, 0.6 m usual, 2 m a large brain coral; the arms reach a little beyond it." } },
    branches: { type: "integer", label: { de: "Äste", en: "Branches" }, min: 1, max: 9, default: 5,
      describe: { de: "Zahl der Hauptäste, die aus dem Stein wachsen (nur verzweigt): 1 ein einzelnes Geweih, 5 üblich, 9 ein dichter Busch.", en: "Number of main arms growing out of the rock (branching only): 1 a single antler, 5 usual, 9 a dense bush." } },
    forks: { type: "integer", label: { de: "Gabelungen", en: "Forks" }, min: 0, max: 3, default: 2,
      describe: { de: "Wie oft sich jeder Ast gabelt (nur verzweigt): 0 gerade Finger, 2 üblich, 3 fein verzweigt.", en: "How often each arm forks (branching only): 0 straight fingers, 2 usual, 3 finely branched." } },
    thickness: { type: "number", label: { de: "Aststärke", en: "Arm thickness" }, min: 0.005, max: 0.06, step: 0.001, default: 0.025, unit: "m",
      describe: { de: "Radius der Äste am Fuß (nur verzweigt): 0,006 m zart wie eine Edelkoralle, 0,025 m üblich, 0,06 m dicke Finger.", en: "Radius of the arms at their foot (branching only): 0.006 m slender like a precious coral, 0.025 m usual, 0.06 m thick fingers." } },
    grooves: { type: "integer", label: { de: "Rillen", en: "Grooves" }, min: 4, max: 14, default: 8,
      describe: { de: "Zahl der Windungen quer über die Kuppel (nur Hirnkoralle): 4 breite Wülste, 8 üblich, 14 fein gewunden.", en: "Number of windings across the dome (brain coral only): 4 broad ridges, 8 usual, 14 finely wound." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#e0846a",
      describe: { de: "Farbe der Koralle: Lachsrosa #e0846a, Ocker #c8a868, Rot wie Edelkoralle #c83a2e, Violett #8a5aa8.", en: "Colour of the coral: salmon pink #e0846a, ochre #c8a868, red like precious coral #c83a2e, violet #8a5aa8." } },
    rockColour: { type: "color", label: { de: "Stein", en: "Rock" }, default: "#9a958a",
      describe: { de: "Farbe des Steins unter den Ästen: Grau #9a958a, Sand #c8b898, Dunkel #5a5852.", en: "Colour of the rock under the arms: grey #9a958a, sand #c8b898, dark #5a5852." } },
  },
  presets: {
    staghorn: { label: { de: "Geweihkoralle", en: "Staghorn" }, values: { height: 0.7, width: 0.7, branches: 7, forks: 2, thickness: 0.03, colour: "#c8a868" } },
    brain: { label: { de: "Hirnkoralle", en: "Brain coral" }, values: { form: "brain", height: 0.4, width: 0.8, grooves: 10, colour: "#a8a060" } },
    "red-coral": { label: { de: "Edelkoralle", en: "Red coral" }, values: { height: 0.2, width: 0.12, branches: 3, forks: 3, thickness: 0.006, colour: "#c83a2e", rockColour: "#5a5852" } },
    "aquarium-coral": { label: { de: "Aquariumkoralle", en: "Aquarium coral" }, values: { height: 0.18, width: 0.15, branches: 4, forks: 1, thickness: 0.01, colour: "#8a5aa8", rockColour: "#c8b898" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 40000, drawCalls: 2 },
  build(p, seed) {
    const r = rng(seed), t = new Parts();
    const koralle = material("stone", p.colour, 1 / Math.max(0.15, Math.min(1, p.width))), stein = material("stone", p.rockColour, 1 / Math.max(0.15, Math.min(1, p.width)));
    if (p.form === "brain") {
      // a low dome with grooves that wind like a maze: the zero line of two warped sine waves
      const R = p.width / 2, H = Math.min(p.height, R * 1.2), f = (p.grooves * Math.PI) / p.width, tiefe = Math.min(0.06, p.width / p.grooves / 3);
      const ph = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28];
      const nu = Math.max(64, p.grooves * 12), nv = Math.max(24, p.grooves * 5);
      t.add(koralle, grid(nu, nv, (u, v) => {
        const phi = u * Math.PI * 2, th = v * (Math.PI / 2), x = R * Math.sin(th) * Math.cos(phi), z = R * Math.sin(th) * Math.sin(phi);
        const m = Math.sin(f * x + 1.8 * Math.sin(0.6 * f * z + ph[0]) + ph[1]) + Math.sin(f * z + 1.8 * Math.sin(0.6 * f * x + ph[2]) + ph[3]);
        const rille = Math.pow(Math.max(0, 1 - Math.abs(m) / 0.7), 1.5) * (1 - Math.pow(v, 6));
        const k = 1 - (rille * tiefe) / R;
        return new Vector3(x * k, H * Math.cos(th) * k, z * k);
      }, (q) => q.clone().setY(q.y + 0.01)));
      t.add(koralle, new CircleGeometry(R, nu).rotateX(Math.PI / 2));
      return t.group();
    }
    // the rock: a squashed, lumpy stone with a flat underside
    const rw = p.width / 2, rh = Math.max(0.03, Math.min(p.width * 0.28, p.height * 0.3));
    const fels = new IcosahedronGeometry(1, 4), a = fels.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const v = new Vector3(a.getX(i), a.getY(i), a.getZ(i)), k = 0.85 + 0.15 * Math.sin(v.x * 5 + seed) * Math.cos(v.z * 4 + seed * 0.7);
      a.setXYZ(i, v.x * rw * k, Math.max(0, v.y) * rh * k, v.z * rw * k);
    }
    fels.computeVertexNormals();
    t.add(stein, fels);
    // the arms: each one bends slightly upwards and forks into two thinner ones
    const ebenen = p.forks + 1, summe = Array.from({ length: ebenen }, (_, i) => Math.pow(0.72, i)).reduce((s, x) => s + x, 0);
    const L0 = Math.max(0.02, (p.height - rh * 0.8) / summe) * 1.05;
    const ast = (start: Vector3, dir: Vector3, L: number, r0: number, ebene: number) => {
      const punkte: Vector3[] = [], radien: number[] = [], d = dir.clone();
      let c = start.clone();
      for (let k = 0; k <= 4; k++) {
        punkte.push(c.clone()); radien.push(r0 * (1 - 0.3 * (k / 4)));
        d.addScaledVector(OBEN, 0.07).normalize();
        c = c.clone().addScaledVector(d, L / 4);
      }
      t.add(koralle, zweig(punkte, radien));
      if (ebene + 1 >= ebenen) return;
      const ende = punkte[4], quer = new Vector3().crossVectors(d, OBEN);
      if (quer.lengthSq() < 1e-6) quer.set(Math.cos(r() * 6.28), 0, Math.sin(r() * 6.28));
      quer.normalize();
      for (const s of [-1, 1]) {
        const w = s * (0.5 + 0.3 * r()), nd = d.clone().applyAxisAngle(d.clone().cross(quer).normalize(), w).applyAxisAngle(d, (r() - 0.5) * 1.2);
        if (nd.y < 0.35) nd.setY(0.35).normalize();
        ast(ende, nd, L * 0.72, radien[4] * 0.92, ebene + 1);
      }
    };
    for (let i = 0; i < p.branches; i++) {
      const w = (i / p.branches) * Math.PI * 2 + r() * 0.8, abstand = p.branches === 1 ? 0 : rw * (0.25 + 0.3 * r());
      const fuss = new Vector3(Math.cos(w) * abstand, rh * 0.7, Math.sin(w) * abstand);
      const neig = p.branches === 1 ? 0.2 : 0.45 + 0.4 * r();
      const dir = new Vector3(Math.cos(w) * Math.sin(neig), Math.cos(neig), Math.sin(w) * Math.sin(neig));
      ast(fuss, dir, L0 * (0.85 + 0.3 * r()), Math.min(p.thickness, rw * 0.5), 0);
    }
    return t.group();
  },
});
