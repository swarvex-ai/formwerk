import { BufferGeometry, CircleGeometry, CylinderGeometry, ExtrudeGeometry, Matrix4, PlaneGeometry, Shape, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

export const choppingBlock = defineAsset({
  id: "chopping-block", category: "props",
  title: { de: "Hackklotz", en: "Chopping block" },
  description: { de: "Ein gesägter Klotz aus einem dicken Stamm mit Rinde und hellem Hirnholz oben, eine Axt steckt im Holz, gespaltene Scheite liegen darum.", en: "A sawn block from a thick trunk with bark and pale end grain on top, an axe stuck in the wood, split logs lying around it." },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.3, max: 0.9, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Durchmesser des Klotzes: 0,35 m ein kleiner Klotz für Anzündholz, 0,5 m üblich, 0,85 m eine alte Eichenscheibe.", en: "Diameter of the block: 0.35 m a small block for kindling, 0.5 m usual, 0.85 m an old oak round." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.25, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe des Klotzes: 0,3 m niedrig für eine lange Axt, 0,45 m üblich, 0,65 m kniehoch für ein Beil.", en: "Height of the block: 0.3 m low for a long axe, 0.45 m usual, 0.65 m knee-high for a hatchet." } },
    axe: { type: "choice", label: { de: "Axt", en: "Axe" }, options: ["block", "log", "none"],
      labels: { block: { de: "Im Klotz", en: "In the block" }, log: { de: "Im Stammstück", en: "In a log" }, none: { de: "Keine", en: "None" } }, default: "block",
      describe: { de: "Wo die Axt steckt: oben im Klotz, in einem Stammstück, das zum Spalten auf dem Klotz steht, oder keine Axt.", en: "Where the axe is stuck: in the top of the block, in a log standing on the block to be split, or no axe." } },
    tilt: { type: "number", label: { de: "Stielneigung", en: "Handle tilt" }, min: 10, max: 45, step: 1, default: 25, unit: "°",
      describe: { de: "Wie steil der Axtstiel über der Waagrechten steht: 10° fast flach, 25° üblich, 45° steil (in einem Stammstück höchstens 30°).", en: "How steeply the axe handle rises above the horizontal: 10° almost flat, 25° usual, 45° steep (at most 30° in a log)." } },
    handle: { type: "number", label: { de: "Stiellänge", en: "Handle length" }, min: 0.35, max: 0.9, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Länge des Axtstiels: 0,4 m ein Beil, 0,7 m eine Spaltaxt, 0,9 m eine Fällaxt.", en: "Length of the axe handle: 0.4 m a hatchet, 0.7 m a splitting axe, 0.9 m a felling axe." } },
    logs: { type: "integer", label: { de: "Scheite", en: "Split logs" }, min: 0, max: 8, default: 4,
      describe: { de: "Zahl der gespaltenen Scheite, die um den Klotz am Boden liegen: 0 aufgeräumt, 4 üblich, 8 nach getaner Arbeit.", en: "Number of split logs lying on the ground around the block: 0 tidy, 4 usual, 8 after a morning's work." } },
    logLength: { type: "number", label: { de: "Scheitlänge", en: "Log length" }, min: 0.2, max: 0.5, step: 0.01, default: 0.33, unit: "m",
      describe: { de: "Länge der Scheite und des Stammstücks: 0,25 m für einen Ofen, 0,33 m üblich, 0,5 m für einen Kamin.", en: "Length of the split logs and of the log on the block: 0.25 m for a stove, 0.33 m usual, 0.5 m for a fireplace." } },
    barkColour: { type: "color", label: { de: "Rinde", en: "Bark" }, default: "#5a4433",
      describe: { de: "Farbe der Rinde: #5a4433 Fichte, #4a3f35 Eiche, #d8d4c8 Birke.", en: "Colour of the bark: #5a4433 spruce, #4a3f35 oak, #d8d4c8 birch." } },
    woodColour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c9a477",
      describe: { de: "Farbe des Hirnholzes und der Spaltflächen: #c9a477 frisch, #8c7a64 verwittertes Grau.", en: "Colour of the end grain and the split faces: #c9a477 fresh, #8c7a64 weathered grey." } },
  },
  presets: {
    "splitting-block": { label: { de: "Spaltklotz", en: "Splitting block" }, values: { axe: "log", logs: 5 } },
    "old-oak-round": { label: { de: "Alte Eichenscheibe", en: "Old oak round" }, values: { diameter: 0.8, height: 0.35, handle: 0.85, tilt: 18, logs: 7, barkColour: "#4a3f35", woodColour: "#8c7a64" } },
    "kindling-block": { label: { de: "Klotz für Anzündholz", en: "Kindling block" }, values: { diameter: 0.35, height: 0.6, handle: 0.4, tilt: 35, logs: 3, logLength: 0.25 } },
    "birch-block": { label: { de: "Birkenklotz", en: "Birch block" }, values: { axe: "none", logs: 2, barkColour: "#d8d4c8" } },
  },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 2000, drawCalls: 4 },
  build(p, seed) {
    const r = rng(seed);
    const rad = p.diameter / 2, h = p.height;
    // Bark furrows and end-grain rings follow each part's own axis (grain "part"); the rings centre on the pith
    const rinde = material("bark", p.barkColour, 1 / Math.max(0.5, p.diameter * 2.5), undefined, { grain: "part" });
    const holz = material("wood", p.woodColour, Math.max(1, 0.5 / p.diameter), undefined, { grain: "part" });
    const stiel = material("wood", "#b08a5a", 3, undefined, { grain: "part" });
    const eisen = material("iron", "#4a4d52", 3, undefined, { rust: 0.3 });
    const t = new Parts();

    // The block: a round of trunk, never quite round, a little wider at the foot
    const f1 = r() * 6.28, f2 = r() * 6.28;
    const girth = (a: number) => 1 + 0.03 * Math.sin(3 * a + f1) + 0.02 * Math.sin(5 * a + f2);
    const mantel = (u: number, v: number) => {
      const a = u * 2 * Math.PI, rr = rad * girth(a) * (1.04 - 0.06 * v);
      return new Vector3(Math.cos(a) * rr, v * h, Math.sin(a) * rr);
    };
    t.add(rinde, grained(grid(40, 4, mantel, (q) => new Vector3(q.x, 0, q.z).normalize()), "y"));
    // The top: end grain inside the bark rim, the same outline as the mantle (40 segments, vertices at the same angles)
    const top = new CircleGeometry(rad, 40).rotateX(-Math.PI / 2), tp = top.attributes.position;
    for (let j = 1; j < tp.count; j++) {
      const a = Math.atan2(tp.getZ(j), tp.getX(j)), g = girth(a) * 0.98;
      tp.setXYZ(j, tp.getX(j) * g, 0, tp.getZ(j) * g);
    }
    top.translate(0, h, 0);
    // The pith sits a little off centre, as in most trunks
    t.add(holz, grained(top, "y", [rad * 0.08 * (r() * 2 - 1), h, rad * 0.08 * (r() * 2 - 1)]));
    t.cylinder(rad, h);

    // A log standing on the block to be split (axe "log")
    const logR = Math.min(0.12, rad * 0.75), L = p.logLength;
    let ziel = h;
    if (p.axe === "log") {
      t.add(rinde, grained(new CylinderGeometry(logR, logR * 1.03, L, 20, 1, true).translate(0, h + L / 2, 0), "y"));
      t.add(holz, grained(new CircleGeometry(logR, 20).rotateX(-Math.PI / 2).translate(0, h + L, 0), "y", [0, h + L, 0]));
      ziel = h + L;
    }

    // The axe: built with the eye at the origin, the handle along +x, the blade pointing down -y and its edge along x
    if (p.axe !== "none") {
      const kopf = new Shape();
      const bl = 0.16, kurve = 6;
      kopf.moveTo(-0.032, 0.04);
      kopf.lineTo(0.032, 0.04);
      kopf.lineTo(0.026, -0.04);
      kopf.lineTo(0.05, -bl + 0.01);
      // the edge bulges a little, and the heel (towards the handle end) sweeps further than the toe
      for (let k = 0; k <= kurve; k++) {
        const s = k / kurve, x = 0.05 - s * 0.13;
        kopf.lineTo(x, -bl - 0.008 * Math.sin(s * Math.PI));
      }
      kopf.lineTo(-0.026, -0.045);
      kopf.lineTo(-0.032, 0.04);
      const dick = 0.036;
      const head = new ExtrudeGeometry(kopf, { depth: dick, bevelEnabled: false }).translate(0, 0, -dick / 2), hp = head.attributes.position;
      // the cheeks taper from the eye to a thin edge
      for (let j = 0; j < hp.count; j++) {
        const y = hp.getY(j), s = Math.min(1, Math.max(0, (-y - 0.035) / (bl - 0.035)));
        hp.setZ(j, hp.getZ(j) * (1 - 0.88 * s));
      }
      head.computeVertexNormals();
      // the handle: oval in section, slimmer behind the head, swelling to a knob at the end
      const len = p.handle;
      const prof: [number, number][] = [[0.0001, -0.03], [0.014, -0.03], [0.015, 0.05], [0.013, len * 0.55], [0.0145, len - 0.05], [0.019, len - 0.015], [0.016, len], [0.0001, len]];
      const griff = turned(prof, 10).scale(1, 1, 0.8).rotateZ(-Math.PI / 2);
      // Place it: tilt the handle up, sink the middle of the edge into the wood, turn it so it reads from the front
      // in a narrow log a steep axe would stick out of its side: at most 30° there
      const a = (Math.min(p.tilt, p.axe === "log" ? 30 : 45) * Math.PI) / 180;
      const blade = new Vector3(Math.sin(a), -Math.cos(a), 0), along = new Vector3(Math.cos(a), Math.sin(a), 0);
      // the edge's upper end must stay under the surface: sink its middle by its half length's rise plus 3 cm
      const tief = (0.03 + 0.065 * Math.sin(a)) / Math.cos(a);
      // the middle of the edge, shifted so the blade enters near the centre of the top
      const kante = new Vector3(0, ziel, 0).addScaledVector(blade, tief);
      kante.x -= tief * Math.sin(a) * 0.5;
      // the eye sits a blade's length back from the edge; the middle of the edge is 15 mm behind the eye's centre line
      const auge = kante.clone().addScaledVector(blade, -bl).addScaledVector(along, 0.015);
      const yaw = 0.45;
      const m = new Matrix4().makeRotationY(yaw).multiply(new Matrix4().makeTranslation(auge.x, auge.y, auge.z)).multiply(new Matrix4().makeRotationZ(a));
      t.add(eisen, head.applyMatrix4(m));
      t.add(stiel, grained(griff.applyMatrix4(m), "x"));
    }

    // Split logs lying around, each on its own random stream: halves (flat face down, bark up) and quarters (on one
    // split face, the other upright), all with the apex line on the floor along their length, roughly pointing away
    const rs = rng(seed + 1);
    const start = rs() * 6.28;
    // Footprints as capsules on the floor: a log is pushed outward until it clears the block and the logs before it
    const liegen: { ax: number; az: number; bx: number; bz: number; r: number }[] = [];
    const abstand = (px: number, pz: number, k: { ax: number; az: number; bx: number; bz: number }) => {
      const dx = k.bx - k.ax, dz = k.bz - k.az, q = Math.max(0, Math.min(1, ((px - k.ax) * dx + (pz - k.az) * dz) / (dx * dx + dz * dz)));
      return Math.hypot(px - k.ax - q * dx, pz - k.az - q * dz);
    };
    const nah = (a: typeof liegen[number], b: typeof liegen[number]) => {
      let d = Infinity;
      for (let k = 0; k <= 8; k++) {
        d = Math.min(d, abstand(a.ax + ((a.bx - a.ax) * k) / 8, a.az + ((a.bz - a.az) * k) / 8, b));
        d = Math.min(d, abstand(b.ax + ((b.bx - b.ax) * k) / 8, b.az + ((b.bz - b.az) * k) / 8, a));
      }
      return d;
    };
    for (let i = 0; i < p.logs; i++) {
      const halb = rs() < 0.4, phi = halb ? Math.PI : Math.PI / 2;
      const lr = (halb ? 0.075 : 0.1) * (0.85 + 0.3 * rs()) * (0.8 + 0.8 * (L - 0.2)), ll = L * (0.9 + 0.2 * rs());
      const w = start + (i / p.logs) * 2 * Math.PI + (rs() - 0.5) * 0.4;
      let dist = rad * 1.08 + 0.05 + 0.12 * rs() + ll / 2;
      const turn = (rs() - 0.5) * 1.1;
      // the capsule runs along the middle of the floor face, as wide as the face
      const hb = (lr * (1 - Math.cos(phi))) / 2 + 0.01, mz = (lr * (1 + Math.cos(phi))) / 2;
      const kapsel = () => {
        const c = Math.cos(-w + turn), sn = Math.sin(-w + turn), cx = Math.cos(w) * dist + sn * mz, cz = Math.sin(w) * dist + c * mz;
        return { ax: cx - (c * ll) / 2, az: cz + (sn * ll) / 2, bx: cx + (c * ll) / 2, bz: cz - (sn * ll) / 2, r: hb };
      };
      for (let k = 0; k < 40; k++) {
        const kp = kapsel();
        if (abstand(0, 0, kp) > rad * 1.08 + kp.r && liegen.every((o) => nah(kp, o) > kp.r + o.r)) break;
        dist += 0.03;
      }
      liegen.push(kapsel());
      const teile = [new CylinderGeometry(lr, lr, ll, halb ? 12 : 8, 1, true, 0, phi).rotateZ(Math.PI / 2)];
      // the floor face reaches from z = lr·cos(phi) to lr; a quarter also has an upright split face at z = 0
      const flach: BufferGeometry[] = [new PlaneGeometry(ll, lr * (1 - Math.cos(phi))).rotateX(Math.PI / 2).translate(0, 0, (lr * (1 + Math.cos(phi))) / 2)];
      if (!halb) flach.push(new PlaneGeometry(ll, lr).rotateY(Math.PI).translate(0, lr / 2, 0));
      for (const s of [-1, 1]) {
        flach.push(new CircleGeometry(lr, halb ? 12 : 8, s > 0 ? Math.PI - phi : 0, phi).rotateY((s * Math.PI) / 2).translate((s * ll) / 2, 0, 0));
      }
      // the grain runs along whichever floor axis the log lies closer to
      const achse = Math.abs(Math.cos(w - turn)) > Math.abs(Math.sin(w - turn)) ? "x" : "z";
      const mm = new Matrix4().makeRotationY(-w + turn).premultiply(new Matrix4().makeTranslation(Math.cos(w) * dist, 0, Math.sin(w) * dist));
      for (const g of teile) t.add(rinde, grained(g.applyMatrix4(mm), achse));
      const pith = new Vector3(0, 0, 0).applyMatrix4(mm);
      for (const g of flach) t.add(holz, grained(g.applyMatrix4(mm), achse, [pith.x, pith.y, pith.z]));
    }
    return t.group();
  },
});
