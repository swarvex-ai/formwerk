import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, IcosahedronGeometry, Quaternion, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

export const grapevine = defineAsset({
  id: "grapevine", category: "nature",
  title: { de: "Weinrebe", en: "Grapevine" },
  description: {
    de: "Ein Stück Rebzeile: Weinstöcke an einem Drahtrahmen zwischen zwei Holzpfählen. Aus dem knorrigen Stamm wachsen zwei Arme am Biegedraht entlang, aus ihnen die Triebe mit gelappten Blättern nach oben, und über dem Draht hängen die Trauben.",
    en: "A piece of a vineyard row: vines on a wire trellis between two wooden posts. From the gnarled trunk two arms grow along the fruit wire, from them the shoots with lobed leaves grow upwards, and the bunches of grapes hang just above the wire.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.2, max: 4, step: 0.1, default: 2.4, unit: "m",
      describe: { de: "Abstand der beiden Pfähle: 1,2 m für einen einzelnen Stock, 2,4 m ein übliches Feld, 4 m ein langes Stück Zeile.", en: "Distance between the two posts: 1.2 m for a single vine, 2.4 m a usual bay, 4 m a long piece of row." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 2.2, step: 0.05, default: 1.7, unit: "m",
      describe: { de: "Höhe der Pfähle und des obersten Drahts: 1,2 m eine niedrige Erziehung, 1,7 m üblich, 2,2 m eine hohe Laubwand.", en: "Height of the posts and the top wire: 1.2 m a low trellis, 1.7 m usual, 2.2 m a tall canopy." } },
    fruitWire: { type: "number", label: { de: "Biegedraht", en: "Fruit wire" }, min: 0.5, max: 1, step: 0.05, default: 0.8, unit: "m",
      describe: { de: "Höhe des untersten Drahts, an dem die Arme des Stocks entlangwachsen und über dem die Trauben hängen: 0,5 m niedrig, 0,8 m üblich, 1 m hoch für bequemes Lesen.", en: "Height of the lowest wire that the arms of the vine grow along, with the grapes hanging just above it: 0.5 m low, 0.8 m usual, 1 m high for easy picking." } },
    vines: { type: "integer", label: { de: "Stöcke", en: "Vines" }, min: 1, max: 4, default: 2,
      describe: { de: "Wie viele Weinstöcke zwischen den Pfählen stehen, gleichmäßig verteilt: 1 ein einzelner Stock, 2 üblich, 4 eng gepflanzt.", en: "How many vines stand between the posts, evenly spaced: 1 a single vine, 2 usual, 4 planted close." } },
    leaves: { type: "number", label: { de: "Laub", en: "Leaves" }, min: 0.2, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Wie dicht die Laubwand ist: 0,2 junge Triebe im Frühjahr, 0,7 im Sommer, 1 eine dichte Wand vor der Lese.", en: "How dense the canopy is: 0.2 young shoots in spring, 0.7 in summer, 1 a dense wall before the harvest." } },
    bunches: { type: "integer", label: { de: "Trauben", en: "Bunches" }, min: 0, max: 8, default: 4,
      describe: { de: "Trauben je Stock: 0 ohne Früchte, 4 üblich, 8 ein voll behangener Stock.", en: "Bunches per vine: 0 no fruit, 4 usual, 8 a heavily laden vine." } },
    grapeColour: { type: "color", label: { de: "Trauben", en: "Grapes" }, default: "#3b2648",
      describe: { de: "Farbe der Beeren: blaue Trauben #3b2648, rote #7a2a3a, weiße #a8b05a.", en: "Colour of the berries: black grapes #3b2648, red #7a2a3a, white #a8b05a." } },
    leafColour: { type: "color", label: { de: "Blätter", en: "Leaves" }, default: "#4f7f34",
      describe: { de: "Farbe der Blätter: Sommergrün #4f7f34, junges Hellgrün #7aa04a, Herbstgelb #c8952e.", en: "Colour of the leaves: summer green #4f7f34, young light green #7aa04a, autumn yellow #c8952e." } },
    barkColour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a4634",
      describe: { de: "Farbe von Stamm, Trieben, Pfählen und den alten Drähten.", en: "Colour of the trunk, shoots, posts and the old wires." } },
  },
  presets: {
    "black-grapes": { label: { de: "Blaue Trauben", en: "Black grapes" }, values: { bunches: 5 } },
    "white-grapes": { label: { de: "Weiße Trauben", en: "White grapes" }, values: { grapeColour: "#a8b05a", leafColour: "#5a8a3a" } },
    "young-vine": { label: { de: "Junger Stock", en: "Young vine" }, values: { leaves: 0.25, bunches: 0, leafColour: "#7aa04a" } },
    autumn: { label: { de: "Herbst", en: "Autumn" }, values: { leaves: 0.55, bunches: 2, grapeColour: "#7a2a3a", leafColour: "#c8952e" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 125000, drawCalls: 3 },
  build(p, seed) {
    const r = rng(seed), lr = rng(seed + 2), br = rng(seed + 1);
    // Three draw calls (the nature limit): posts, wires and wood share the bark; one leaf shade; the berries
    const holz = material("bark", p.barkColour, 4), laub = material("leaf", p.leafColour, 1, undefined, { plain: true });
    const beere = material("paint", p.grapeColour), t = new Parts();
    const L = p.length, H = p.height, C = p.fruitWire, X = L / 2;
    // a tapered round piece from a to b (bark), its foot kept on the floor
    const ast = (a: Vector3, b: Vector3, r0: number, r1: number, seg = 6, knoten = false) => {
      const d = b.clone().sub(a), len = d.length();
      if (len < 1e-3) return;
      const g = new CylinderGeometry(r1, r0, len, seg, 1, true);
      g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
      g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      g.computeBoundingBox();
      if (g.boundingBox!.min.y < 0) g.translate(0, -g.boundingBox!.min.y, 0);
      t.add(holz, g);
      // a knot closes the bend to the next piece
      if (knoten) t.add(holz, new IcosahedronGeometry(r1, 1).translate(b.x, b.y, b.z));
    };
    // End posts: round stakes with a flat top, a little taller than the top wire
    const PR = 0.04;
    for (const s of [-1, 1]) t.post(holz, PR, H + 0.05, s * X, 0, 0, 10);
    // Wires: the fruit wire, then pairs up to the top, each through both posts
    const drahtY = [C];
    const paare = Math.max(1, Math.round((H - C) / 0.35));
    for (let k = 1; k <= paare; k++) drahtY.push(C + ((H - C) * k) / paare);
    const DR = 0.003;
    for (const y of drahtY) for (const z of y === C ? [0] : [-(PR + DR), PR + DR]) {
      const g = new CylinderGeometry(DR, DR, L, 4, 1, true).rotateZ(Math.PI / 2).translate(0, y, z);
      t.add(holz, g);
    }
    // Vines: a gnarled trunk up to the fruit wire, two arms along it, shoots up between the wire pairs
    const abstand = L / p.vines, triebe: { fuss: Vector3; spitze: Vector3 }[] = [];
    for (let v = 0; v < p.vines; v++) {
      const x0 = -X + abstand * (v + 0.5), wurzel = new Vector3(x0, 0, 0);
      let vor = wurzel, rad = 0.035;
      const stufen = 4;
      for (let k = 1; k <= stufen; k++) {
        const y = k === stufen ? C + 0.03 : (C * k) / stufen;
        const n = k === stufen ? new Vector3(x0, y, 0) : new Vector3(x0 + (r() - 0.5) * 0.06, y, (r() - 0.5) * 0.05);
        ast(vor, n, rad, rad * 0.9, 7, true);
        vor = n; rad *= 0.9;
      }
      const kopf = vor;
      // the arms rest on the fruit wire, reaching most of the way to the next vine
      const arm = abstand * 0.46, armY = C + DR + 0.014;
      for (const s of [-1, 1]) {
        const ende = new Vector3(x0 + s * arm, armY, 0), mitte = new Vector3(x0 + s * arm * 0.35, armY + 0.01, 0);
        ast(kopf, mitte, 0.022, 0.018, 6, true);
        ast(mitte, ende, 0.018, 0.011, 6);
        // shoots every 0.1 m along the arm, growing up between the wire pairs and leaning a little
        const anzahl = Math.max(1, Math.floor(arm / 0.1));
        for (let j = 0; j < anzahl; j++) {
          const x = x0 + s * arm * ((j + 0.6) / anzahl);
          const fuss = new Vector3(x, armY + 0.008, 0);
          const spitze = new Vector3(x + (r() - 0.5) * 0.12, H + 0.05 + r() * 0.2, (r() - 0.5) * 0.06);
          const knick = fuss.clone().lerp(spitze, 0.5).add(new Vector3((r() - 0.5) * 0.05, 0, (r() - 0.5) * 0.04));
          ast(fuss, knick, 0.008, 0.006, 5);
          ast(knick, spitze, 0.006, 0.003, 5);
          triebe.push({ fuss, spitze: knick.clone().lerp(spitze, 0.85) });
        }
      }
    }
    // Leaves along each shoot on alternating sides, facing out of the canopy wall (±z)
    const blaetter = new Blattliste(), auf = new Vector3(0, 1, 0);
    for (const tr of triebe) {
      const hoch = tr.spitze.y - tr.fuss.y, n = Math.max(2, Math.round((p.leaves * hoch) / 0.045));
      for (let i = 0; i < n; i++) {
        const f = 0.12 + 0.88 * (i + lr()) / n, seite = i % 2 ? 1 : -1;
        const stiel = tr.fuss.clone().lerp(tr.spitze, f);
        const R = 0.07 + 0.035 * lr(), raus = new Vector3((lr() - 0.5) * 0.6, 0.2 + lr() * 0.5, seite).normalize();
        const mitte = stiel.clone().add(new Vector3((lr() - 0.5) * 0.12, R * 0.4, seite * (0.03 + 0.08 * lr())));
        const quer = new Vector3().crossVectors(auf, raus).normalize(), hin = new Vector3().crossVectors(raus, quer).normalize();
        blaetter.blatt(mitte, quer, hin, R, lr() * 0.6 - 0.3, raus);
      }
    }
    if (blaetter.anzahl) t.add(laub, blaetter.geometrie());
    // Bunches hang from the lower shoots just above the fruit wire: a stalk, then berries in rings that narrow downwards
    const BR = 0.009, kugel = new IcosahedronGeometry(BR, 0), kern = new IcosahedronGeometry(BR, 1);
    for (let v = 0; v < p.vines && triebe.length; v++) {
      const eigene = triebe.slice(Math.floor((v * triebe.length) / p.vines), Math.floor(((v + 1) * triebe.length) / p.vines));
      for (let b = 0; b < p.bunches; b++) {
        const tr = eigene[Math.floor(((b + 0.5) / p.bunches) * eigene.length) % eigene.length];
        const s = b % 2 ? 1 : -1, ansatz = tr.fuss.clone().lerp(tr.spitze, 0.08 + 0.06 * br());
        const lang = 0.15 + 0.07 * br(), oben = new Vector3(ansatz.x + (br() - 0.5) * 0.04, ansatz.y + 0.01, s * (0.04 + 0.02 * br()));
        ast(ansatz, oben, 0.003, 0.0025, 4);
        const breit = 0.05 + 0.02 * br(), neig = (br() - 0.5) * BR * 0.5, ringe = Math.round(lang / (BR * 1.6));
        for (let k = 0; k < ringe; k++) {
          const f = k / Math.max(1, ringe - 1), y = oben.y - BR - k * BR * 1.6;
          const rr = Math.max(0, breit * Math.min(1, 0.6 + 3 * f) * (1 - f) ** 0.9 - BR * 0.6);
          const n = rr < BR * 0.5 ? 1 : Math.max(3, Math.round((2 * Math.PI * rr) / (BR * 2)));
          const dreh = br() * Math.PI * 2;
          for (let i = 0; i < n; i++) {
            // berries sit a little loose, and a few gaps keep the bunch from looking like a cone
            const a = dreh + ((i + (br() - 0.5) * 0.5) / n) * Math.PI * 2, rk = n === 1 ? 0 : rr + (br() - 0.5) * BR * 0.4;
            if (n > 4 && br() < 0.12) continue;
            t.add(beere, kugel.clone().translate(oben.x + neig * k + Math.cos(a) * rk, y + (br() - 0.5) * BR * 0.2, oben.z + Math.sin(a) * rk * 0.8));
          }
          // a filled core, so the bunch is not hollow from below
          if (n > 1) t.add(beere, kern.clone().scale(rr / BR * 0.9, 1.2, rr / BR * 0.7).translate(oben.x + neig * k, y, oben.z));
        }
      }
    }
    return t.group();
  },
});

/** Vine leaves: five pointed lobes round a deep notch at the stalk, both faces, lit as the outside of the canopy. */
class Blattliste {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; anzahl = 0;
  // outline as (angle from the leaf tip in degrees, radius share): lobe tips and the sinuses between them
  static UMRISS: [number, number][] = [[0, 1], [28, 0.62], [55, 0.9], [85, 0.55], [112, 0.72], [140, 0.42], [160, 0.3]];
  blatt(mitte: Vector3, quer: Vector3, hin: Vector3, R: number, drehung: number, licht: Vector3) {
    const pkt: Vector3[] = [], c = Math.cos(drehung), s = Math.sin(drehung);
    const u = quer.clone().multiplyScalar(c).addScaledVector(hin, s), w = hin.clone().multiplyScalar(c).addScaledVector(quer, -s);
    const voll = [...Blattliste.UMRISS.slice().reverse().map(([a, f]) => [-a, f] as [number, number]), ...Blattliste.UMRISS.slice(1)];
    for (const [a, f] of voll) {
      const rad = (a * Math.PI) / 180;
      pkt.push(mitte.clone().addScaledVector(w, Math.cos(rad) * f * R).addScaledVector(u, Math.sin(rad) * f * R));
    }
    const nn = licht;
    for (let i = 0; i < pkt.length - 1; i++) {
      const a = pkt[i], b = pkt[i + 1];
      for (const [p1, p2] of [[a, b], [b, a]]) {
        for (const q of [mitte, p1, p2]) this.pos.push(q.x, q.y, q.z);
        for (let k = 0; k < 3; k++) this.nor.push(nn.x, nn.y, nn.z);
        this.uv.push(0.5, 0.5, 0, 0, 1, 1);
      }
    }
    this.anzahl++;
  }
  geometrie(): BufferGeometry {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    return g;
  }
}
