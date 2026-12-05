import { BoxGeometry, CylinderGeometry, IcosahedronGeometry, Quaternion, TorusGeometry, Vector3, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

/** A lumpy radius factor over directions: four seeded waves, at most ±amp, the same on every seam of the lathe. */
function lumps(r: () => number, amp: number) {
  const wellen = Array.from({ length: 4 }, () => {
    const w = new Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    return { w, ph: r() * Math.PI * 2, k: 4 + r() * 3 };
  });
  return (n: Vector3) => 1 + (amp / 4) * wellen.reduce((s, { w, ph, k }) => s + Math.sin(k * n.dot(w) + ph), 0);
}

/** Pushes every vertex of a ball around centre y out or in by f along its direction; nothing sinks below the floor. */
function dent(g: BufferGeometry, y: number, f: (n: Vector3) => number) {
  const a = g.attributes.position, v = new Vector3();
  for (let i = 0; i < a.count; i++) {
    v.set(a.getX(i), a.getY(i) - y, a.getZ(i));
    if (v.lengthSq() < 1e-10) continue;
    const s = f(v.clone().normalize());
    a.setXYZ(i, v.x * s, a.getY(i) > 1e-6 ? Math.max(0, y + v.y * s) : 0, v.z * s);
  }
  g.computeVertexNormals();
  return g;
}

/** The unit direction at elevation e above the equator and azimuth a from +z towards +x. */
const richtung = (e: number, a: number) => new Vector3(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a));

export const snowman = defineAsset({
  id: "snowman", category: "props",
  title: { de: "Schneemann", en: "Snowman" },
  description: {
    de: "Ein Schneemann aus zwei oder drei Schneekugeln mit Kohleaugen, einem Mund aus Kohlestücken, Knöpfen und einer Karottennase, Zweigen als Armen, Mütze oder Zylinder und einem Schal.",
    en: "A snowman of two or three snowballs with coal eyes, a mouth of coal lumps, buttons and a carrot nose, twigs for arms, a woolly hat or a top hat and a scarf.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.6, max: 2, step: 0.05, default: 1.3, unit: "m",
      describe: { de: "Höhe vom Boden bis oben auf den Kopf, ohne Hut: 0,6 m von Kindern gebaut, 1,3 m üblich, 2 m ein Riese.", en: "Height from the floor to the top of the head, without the hat: 0.6 m built by children, 1.3 m usual, 2 m a giant." } },
    balls: { type: "choice", label: { de: "Kugeln", en: "Balls" }, options: ["2", "3"],
      labels: { "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } }, default: "3",
      describe: { de: "Wie viele Schneekugeln übereinander liegen, jede kleiner als die darunter: zwei für Bauch und Kopf, drei wie üblich.", en: "How many snowballs sit on top of each other, each smaller than the one below: two for body and head, three as usual." } },
    lumpy: { type: "number", label: { de: "Beulen", en: "Lumpiness" }, min: 0, max: 1, step: 0.05, default: 0.4,
      describe: { de: "Wie uneben die Kugeln gerollt sind: 0 glatt und rund, 0,4 üblich, 1 grob und beulig.", en: "How unevenly the balls are rolled: 0 smooth and round, 0.4 usual, 1 rough and lumpy." } },
    nose: { type: "number", label: { de: "Nase", en: "Nose" }, min: 0.04, max: 0.25, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Länge der Karottennase: 0,04 m ein Stummel, 0,12 m üblich, 0,25 m eine lange Karotte.", en: "Length of the carrot nose: 0.04 m a stub, 0.12 m usual, 0.25 m a long carrot." } },
    arms: { type: "choice", label: { de: "Arme", en: "Arms" }, options: ["sticks", "none"],
      labels: { sticks: { de: "Zweige", en: "Twigs" }, none: { de: "Keine", en: "None" } }, default: "sticks",
      describe: { de: "Zwei Zweige als Arme, jeder mit einer Gabel, oder keine Arme.", en: "Two twigs for arms, each with a fork, or no arms." } },
    wave: { type: "number", label: { de: "Winken", en: "Wave" }, min: 0, max: 70, step: 5, default: 0, unit: "°",
      describe: { de: "Wie weit der rechte Arm gehoben ist: 0° wie der linke, schräg nach oben, 40° winkend, 70° fast senkrecht.", en: "How far the right arm is raised: 0° like the left one, slanting up, 40° waving, 70° almost upright." } },
    hat: { type: "choice", label: { de: "Hut", en: "Hat" }, options: ["beanie", "top-hat", "none"],
      labels: { beanie: { de: "Wollmütze", en: "Woolly hat" }, "top-hat": { de: "Zylinder", en: "Top hat" }, none: { de: "Keiner", en: "None" } }, default: "beanie",
      describe: { de: "Was auf dem Kopf sitzt: eine Wollmütze mit Bommel, ein Zylinder oder nichts.", en: "What sits on the head: a woolly hat with a bobble, a top hat or nothing." } },
    scarf: { type: "boolean", label: { de: "Schal", en: "Scarf" }, default: true,
      describe: { de: "Ein Schal um den Hals mit zwei Enden, die vorn über den Bauch hängen.", en: "A scarf round the neck with two ends hanging down over the front of the body." } },
    wear: { type: "color", label: { de: "Mütze und Schal", en: "Hat and scarf" }, default: "#c0392b",
      describe: { de: "Farbe von Mütze und Schal: Rot #c0392b, Blau #2f6fb8, Grün #3d7a4a, Schwarz #2b2d33.", en: "Colour of the hat and the scarf: red #c0392b, blue #2f6fb8, green #3d7a4a, black #2b2d33." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { hat: "top-hat", wear: "#2b2d33" } },
    waving: { label: { de: "Winkend", en: "Waving" }, values: { wave: 55, wear: "#2f6fb8" } },
    small: { label: { de: "Klein", en: "Small" }, values: { height: 0.7, balls: "2", nose: 0.06, hat: "none", scarf: false } },
    giant: { label: { de: "Riese", en: "Giant" }, values: { height: 2, lumpy: 0.8, nose: 0.2, wear: "#3d7a4a" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p, seed) {
    // Packed snow weighs about 400 kg/m³; the twigs and the coal share one dark material, hat and scarf another
    const schnee = material("paint", "#f2f4f7", 1, 400), karotte = material("paint", "#e8772a", 1, 600);
    const kohle = material("bark", "#3a2d24", 1, 600, { plain: true }), wolle = material("paint", p.wear, 1, 200);
    const t = new Parts();
    const r = rng(seed), n = Number(p.balls);
    // Ball radii 1 : 0.74 : 0.52 (or 1 : 0.62); the bottom one is flattened where it sits, each higher one sinks 30 % into the one below
    const anteile = n === 3 ? [1, 0.74, 0.52] : [1, 0.62];
    const mitten = [0.8];
    for (let i = 1; i < n; i++) mitten.push(mitten[i - 1] + anteile[i - 1] + anteile[i] * 0.7);
    const s = p.height / (mitten[n - 1] + anteile[n - 1]);
    const R = anteile.map((a) => a * s), C = mitten.map((m) => m * s);
    const form = R.map(() => lumps(r, 0.035 * p.lumpy));
    const punkt = (i: number, d: Vector3, aus = 0) => d.clone().multiplyScalar(R[i] * form[i](d) + aus).add(new Vector3(0, C[i], 0));
    for (let i = 0; i < n; i++) {
      const e0 = i ? -Math.PI / 2 : -Math.asin(0.8), profil: [number, number][] = i ? [] : [[0, -0.8 * R[0]]];
      for (let k = 0; k <= 14; k++) { const e = e0 + ((Math.PI / 2 - e0) * k) / 14; profil.push([R[i] * Math.cos(e), R[i] * Math.sin(e)]); }
      t.add(schnee, dent(turned(profil, 32, 0, C[i], 0), C[i], form[i]));
    }
    const h = n - 1, b = n === 3 ? 1 : 0, rh = R[h];
    // Coal eyes and a smile of five lumps on the head, buttons down the front of the body, each half sunk into the snow
    const kohlestueck = (rad: number, at: Vector3) => t.add(kohle, new IcosahedronGeometry(rad, 0).rotateY(r() * 3).rotateX(r() * 3).translate(at.x, at.y, at.z));
    for (const a of [-0.33, 0.33]) kohlestueck(0.1 * rh, punkt(h, richtung(0.32, a)));
    for (let k = 0; k < 5; k++) { const a = -0.45 + 0.225 * k; kohlestueck(0.055 * rh, punkt(h, richtung(-0.34 + 0.6 * a * a, a))); }
    for (const e of n === 3 ? [0.55, 0.15, -0.25] : [0.45, 0.05]) kohlestueck(0.075 * R[b], punkt(b, richtung(e, 0)));
    // The carrot points forward and droops a little, its base pressed into the face
    const fuss = punkt(h, richtung(-0.05, 0), -0.02 * rh), rk = Math.min(0.16 * rh, 0.03);
    t.add(karotte, new CylinderGeometry(0.003, rk, p.nose, 12).translate(0, p.nose / 2, 0).rotateX(Math.PI / 2 + 0.12).translate(fuss.x, fuss.y, fuss.z));
    // Twig arms from the sides of the body ball, slanting up 15°; the right one rises by `wave`; a fork at 70 % of each
    if (p.arms === "sticks") {
      const zweig = (von: Vector3, d: Vector3, l: number, r0: number) => {
        const g = new CylinderGeometry(r0 * 0.45, r0, l, 6).translate(0, l / 2, 0);
        g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()));
        t.add(kohle, g.translate(von.x, von.y, von.z));
      };
      for (const sx of [-1, 1]) {
        const w = ((15 + (sx > 0 ? p.wave : 0)) * Math.PI) / 180, l = 1.15 * R[b], r0 = Math.min(0.05 * R[b], 0.025);
        const d = new Vector3(sx * Math.cos(w), Math.sin(w), 0.12), von = new Vector3(sx * 0.7 * R[b], C[b] + 0.2 * R[b], 0);
        zweig(von, d, l, r0);
        const gabel = von.clone().add(d.clone().normalize().multiplyScalar(l * 0.7)), w2 = w + 0.6;
        zweig(gabel, new Vector3(sx * Math.cos(w2), Math.sin(w2), 0.05), l * 0.32, r0 * 0.6);
      }
    }
    // A scarf: a squashed ring in the crease between head and body, and two ends draped down the body ball
    if (p.scarf) {
      const d = C[h] - C[h - 1], rb = R[h - 1], yi = (d * d + rb * rb - rh * rh) / (2 * d), rn = Math.sqrt(rb * rb - yi * yi);
      const dick = 0.17 * rh;
      t.add(wolle, new TorusGeometry(rn + dick * 0.35, dick, 10, 32).rotateX(Math.PI / 2).scale(1, 0.85, 1).translate(0, C[h - 1] + yi, 0));
      const en = Math.asin(yi / rb), breite = 0.32 * rh, staerke = 0.05 * rh, seg = 0.2 * rb;
      for (const [a, teile] of [[0.5, 3], [0.82, 2]]) {
        for (let k = 0; k < teile; k++) {
          const e = en - 0.15 - ((k + 0.5) * seg) / rb, at = punkt(h - 1, richtung(e, a), staerke / 2);
          t.add(wolle, new BoxGeometry(breite, seg * 1.04, staerke).rotateX(-e).rotateY(a).translate(at.x, at.y, at.z));
        }
      }
    }
    // A woolly hat with a turned-up cuff and a bobble, or a top hat with a brim, sitting on the crown of the head
    if (p.hat === "beanie") {
      const g = (deg: number) => (deg * Math.PI) / 180, kappe: [number, number][] = [[rh * Math.cos(g(30)) * 0.98, rh * Math.sin(g(30))],
        [rh * 1.1 * Math.cos(g(30)), rh * Math.sin(g(30))], [rh * 1.1 * Math.cos(g(50)), rh * Math.sin(g(50))]];
      for (let k = 0; k <= 8; k++) { const e = g(50 + 5 * k); kappe.push([1.04 * rh * Math.cos(e), 1.04 * rh * Math.sin(e) * (1 + k / 32)]); }
      t.add(wolle, turned(kappe, 32, 0, C[h], 0));
      t.add(wolle, new IcosahedronGeometry(0.24 * rh, 1).translate(0, C[h] + 1.3 * rh + 0.15 * rh, 0));
    } else if (p.hat === "top-hat") {
      const rc = 0.62 * rh, y = C[h] + Math.sqrt(rh * rh - rc * rc) - 0.06 * rh, hc = 0.95 * rh;
      t.add(wolle, turned([[0, 0], [rc, 0], [rc * 1.06, hc], [0, hc]], 32, 0, y, 0));
      t.add(wolle, turned([[rc * 0.95, 0], [rh, 0], [rh, 0.035 * rh], [rc * 0.95, 0.035 * rh]], 32, 0, y + 0.08 * rh, 0));
    }
    return t.group();
  },
});
