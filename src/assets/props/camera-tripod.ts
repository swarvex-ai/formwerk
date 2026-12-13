import { BoxGeometry, CircleGeometry, CylinderGeometry, Matrix4, Quaternion, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// How far the camera tilts down (positive) and up (negative), in degrees
const RUNTER = 30, HOCH = 30;

export const cameraTripod = defineAsset({
  id: "camera-tripod", category: "props",
  title: { de: "Kamera auf Stativ", en: "Camera on a tripod" },
  description: {
    de: "Eine Kamera auf einem Dreibeinstativ für Fotostudio, Atelier und Ausflug: eine moderne Spiegelreflexkamera mit Objektiv auf einem Alustativ mit ausziehbaren Beinen und Schwenkkopf, oder eine alte Balgenkamera aus Holz mit Messingobjektiv auf einem Holzstativ; die Kamera neigt sich als bewegliches Teil „tilt“.",
    en: "A camera on a tripod for a photo studio, an artist's studio or an outing: a modern reflex camera with a lens on an aluminium tripod with telescopic legs and a pan head, or an old wooden bellows camera with a brass lens on a wooden tripod; the camera tilts as the movable part \"tilt\".",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 1.8, step: 0.01, default: 1.45, unit: "m",
      describe: { de: "Höhe der Objektivmitte über dem Boden: 0,5 m für Aufnahmen von unten, 1,45 m üblich auf Augenhöhe, 1,8 m über die Köpfe einer Menge hinweg.", en: "Height of the lens centre above the floor: 0.5 m for shots from below, 1.45 m usual at eye level, 1.8 m above the heads of a crowd." } },
    spread: { type: "number", label: { de: "Spreizung", en: "Leg spread" }, min: 12, max: 35, step: 1, default: 22, unit: "°",
      describe: { de: "Winkel der Beine zur Senkrechten: 12° eng auf wenig Platz, 22° üblich, 35° breit und standfest für tiefe Aufnahmen.", en: "Angle of the legs from the vertical: 12° narrow in a tight spot, 22° usual, 35° wide and steady for low shots." } },
    camera: { type: "choice", label: { de: "Kamera", en: "Camera" }, options: ["modern", "bellows"], default: "modern",
      labels: { modern: { de: "modern", en: "modern" }, bellows: { de: "Balgenkamera", en: "bellows camera" } },
      describe: { de: "Modern: eine schwarze Spiegelreflexkamera auf einem Alustativ mit Schwenkkopf und Griff; Balgenkamera: eine Holzkamera mit Faltenbalg und Messingobjektiv auf einem Holzstativ, wie um 1900.", en: "Modern: a black reflex camera on an aluminium tripod with a pan head and a handle; bellows camera: a wooden camera with a folding bellows and a brass lens on a wooden tripod, as around 1900." } },
    lens: { type: "number", label: { de: "Objektivlänge", en: "Lens length" }, min: 0.04, max: 0.4, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Länge des Objektivs vor der Kamera oder bei der Balgenkamera der Abstand von der Mattscheibe zum Objektivbrett: 0,04 m ein flaches Objektiv, 0,1 m ein übliches Zoom, 0,3 m ein Teleobjektiv oder ein langer Balg.", en: "Length of the lens in front of the camera, or for the bellows camera the distance from the focusing screen to the lens board: 0.04 m a flat lens, 0.1 m a usual zoom, 0.3 m a telephoto lens or a long bellows." } },
    colour: { type: "color", label: { de: "Stativ", en: "Tripod" }, default: "#2a2b2e",
      describe: { de: "Farbe der Beine des modernen Stativs: Schwarz #2a2b2e, Alu #a9adb2, Rot eloxiert #8e2a2a.", en: "Colour of the modern tripod's legs: black #2a2b2e, aluminium #a9adb2, red anodised #8e2a2a." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a4a2a",
      describe: { de: "Farbe von Holzstativ und Balgenkamera: Mahagoni #7a4a2a, Eiche #a8804e, Nussbaum #5a3a24.", en: "Colour of the wooden tripod and the bellows camera: mahogany #7a4a2a, oak #a8804e, walnut #5a3a24." } },
  },
  presets: {
    "studio-camera": { label: { de: "Studiokamera", en: "Studio camera" }, values: { camera: "modern", height: 1.45, lens: 0.1 } },
    telephoto: { label: { de: "Teleobjektiv", en: "Telephoto" }, values: { camera: "modern", height: 1.6, lens: 0.32, spread: 26, colour: "#a9adb2" } },
    "low-angle": { label: { de: "Bodennah", en: "Low angle" }, values: { camera: "modern", height: 0.55, spread: 35, lens: 0.06 } },
    "plate-camera": { label: { de: "Plattenkamera", en: "Plate camera" }, values: { camera: "bellows", height: 1.4, lens: 0.22, spread: 20 } },
    "field-camera": { label: { de: "Reisekamera", en: "Field camera" }, values: { camera: "bellows", height: 1.2, lens: 0.14, spread: 24, wood: "#a8804e" } },
  },
  rig: { tilt: { label: { de: "Neigung", en: "Tilt" }, type: "rotate", axis: [1, 0, 0], min: -HOCH, max: RUNTER } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    const alt = p.camera === "bellows";
    // Tubes and cases drawn solid but hollow
    const bein = alt ? material("wood", p.wood, 2, 650) : material("metal", p.colour, 1, 1200);
    const schwarz = material("plastic", "#1c1c1e", 1, 400), messing = material("metal", "#b8913a", 1, 2500);
    const H = p.height, sp = (p.spread * Math.PI) / 180;
    // The camera's plate, the tilt axis just under it, and the leg casting under the head
    const yp = H - (alt ? 0.1 : 0.045), ya = yp - 0.035, yc = ya - 0.06, rc = 0.04;

    // Three legs from the casting, one straight back and two to the front corners
    const fuss = (w: number) => {
      const l = yc / Math.cos(sp), r = rc + l * Math.sin(sp);
      return { oben: new Vector3(Math.sin(w) * rc, yc, Math.cos(w) * rc), unten: new Vector3(Math.sin(w) * r, 0, Math.cos(w) * r) };
    };
    const kopfteile = alt ? messing : schwarz;
    t.add(kopfteile, turned([[0.001, yc - 0.025], [rc + 0.008, yc - 0.025], [rc + 0.012, yc], [rc + 0.008, yc + 0.02], [0.001, yc + 0.02]], 18));
    for (let i = 0; i < 3; i++) {
      const w = Math.PI + (i * 2 * Math.PI) / 3, { oben, unten } = fuss(w);
      const an = (s: number) => oben.clone().lerp(unten, s);
      if (alt) {
        // Two slats down to the middle, a single inner slat that slides out between them, a clamp and a brass point
        const quer = new Vector3(Math.cos(w), 0, -Math.sin(w)).multiplyScalar(0.016);
        for (const s of [-1, 1]) t.add(bein, latte(oben.clone().addScaledVector(quer, s), an(0.55).addScaledVector(quer, s), 0.012, 0.026, w));
        t.add(bein, latte(an(0.35), an(0.97), 0.02, 0.024, w));
        t.add(messing, latte(an(0.53), an(0.58), 0.046, 0.03, w));
        t.add(messing, new CylinderGeometry(0.009, 0.001, an(0.97).y, 6).translate(unten.x, an(0.97).y / 2, unten.z));
        t.add(messing, rod(oben.clone().addScaledVector(quer, -1.6), oben.clone().addScaledVector(quer, 1.6), 0.005));
      } else {
        // Three tube sections, thinner downwards, with a lock at each joint and a rubber foot
        const teil = [[0, 0.38, 0.0135], [0.34, 0.7, 0.0105], [0.66, 1 - 0.012 / yc, 0.008]];
        for (const [a, b, r] of teil) t.add(bein, rod(an(a), an(b), r));
        for (const s of [0.36, 0.68]) t.add(schwarz, rod(an(s - 0.025), an(s + 0.01), s < 0.5 ? 0.018 : 0.015));
        t.add(schwarz, turned([[0.001, 0], [0.016, 0], [0.016, 0.012], [0.01, 0.03], [0.001, 0.03]], 10, unten.x, 0, unten.z));
        t.add(schwarz, rod(an(-0.01), an(0.05), 0.017));
      }
    }
    if (!alt) {
      // A centre column under the casting with its hook, and the pan base above it
      t.add(bein, new CylinderGeometry(0.012, 0.012, 0.28, 12).translate(0, yc - 0.12, 0));
      t.add(schwarz, turned([[0.001, yc - 0.27], [0.008, yc - 0.27], [0.008, yc - 0.25], [0.001, yc - 0.25]], 8));
      t.add(schwarz, turned([[0.001, yc + 0.02], [0.03, yc + 0.02], [0.03, ya - 0.012], [0.02, ya - 0.012], [0.001, ya - 0.012]], 16));
    } else {
      // A round wooden top with a brass bush on which the camera's bracket turns
      t.add(bein, turned([[0.001, yc + 0.02], [0.06, yc + 0.02], [0.06, yc + 0.04], [0.001, yc + 0.04]], 18));
      t.add(messing, turned([[0.001, yc + 0.04], [0.022, yc + 0.04], [0.022, ya - 0.012], [0.001, ya - 0.012]], 12));
    }

    const k = t.moving("tilt", 0, ya, 0, { min: -HOCH, max: RUNTER });
    if (!alt) {
      // The tilt block and the plate, a handle back to the right, then the camera body, the prism and the lens
      const dunkel = material("metal", "#3a3c40", 1, 1500), glas = material("plastic", "#1d2a3a", 1, 300, { plain: true });
      k.add(schwarz, new CylinderGeometry(0.022, 0.022, 0.05, 12).rotateZ(Math.PI / 2).translate(0, ya, 0));
      k.add(schwarz, new BoxGeometry(0.06, 0.012, 0.06).translate(0, yp - 0.006, 0));
      k.add(schwarz, rod(new Vector3(0.025, ya, 0), new Vector3(0.12, ya - 0.06, -0.2), 0.007));
      k.add(schwarz, rod(new Vector3(0.105, ya - 0.05, -0.17), new Vector3(0.135, ya - 0.07, -0.23), 0.012));
      const zb = -0.03;
      k.add(schwarz, rounded(0.14, 0.09, 0.07, 0.012, 0, yp + 0.045, zb));
      k.add(schwarz, rounded(0.035, 0.085, 0.03, 0.01, 0.055, yp + 0.045, zb + 0.045));
      k.add(schwarz, rounded(0.06, 0.035, 0.05, 0.008, 0, yp + 0.1, zb));
      const zl = zb + 0.035, L = p.lens, rl = 0.032 + 0.05 * (L - 0.04);
      k.add(dunkel, turned([[0.001, 0], [0.03, 0], [rl, Math.min(0.02, L / 3)], [rl, L - 0.012], [rl + 0.004, L - 0.012], [rl + 0.004, L], [0.001, L]], 20).rotateX(Math.PI / 2).translate(0, H, zl));
      k.add(schwarz, turned([[rl + 0.001, L * 0.4], [rl + 0.004, L * 0.4], [rl + 0.004, L * 0.4 + Math.min(0.03, L * 0.3)], [rl + 0.001, L * 0.4 + Math.min(0.03, L * 0.3)]], 20).rotateX(Math.PI / 2).translate(0, H, zl));
      k.add(glas, new CircleGeometry(rl - 0.004, 20).translate(0, H, zl + L + 0.001));
    } else {
      // A wooden bed, the rear standard with its focusing screen, the folding bellows and the front standard with the brass lens
      const holz = material("wood", p.wood, 3, 650), balg = material("plastic", "#24201e", 1, 300);
      const E = Math.max(0.08, p.lens), zr = -0.06, zf = zr + E, yl = H;
      k.add(messing, new CylinderGeometry(0.012, 0.012, 0.06, 10).rotateZ(Math.PI / 2).translate(0, ya, 0));
      k.add(messing, new BoxGeometry(0.03, 0.03, 0.03).translate(0, ya + 0.015, 0));
      k.add(holz, new BoxGeometry(0.17, 0.018, E + 0.1).translate(0, yp - 0.009, zr + E / 2));
      k.add(holz, new BoxGeometry(0.2, 0.2, 0.028).translate(0, yl, zr - 0.014));
      k.add(balg, new BoxGeometry(0.16, 0.16, 0.004).translate(0, yl, zr - 0.03));
      k.add(holz, new BoxGeometry(0.13, 0.13, 0.016).translate(0, yl, zf + 0.008));
      k.add(holz, new BoxGeometry(0.03, 0.04, 0.02).translate(0, yp + 0.02, zf + 0.008));
      const n = Math.max(3, Math.round(E / 0.018)), prof: [number, number][] = [];
      for (let i = 0; i <= 2 * n; i++) {
        const s = i / (2 * n), w = 0.085 + (0.058 - 0.085) * s;
        prof.push([(w + (i % 2 ? 0.006 : 0)) * Math.SQRT2, zr + s * E]);
      }
      k.add(balg, turned(prof, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2).translate(0, yl, 0));
      k.add(messing, turned([[0.001, 0], [0.034, 0], [0.034, 0.01], [0.026, 0.012], [0.026, 0.055], [0.03, 0.06], [0.03, 0.07], [0.001, 0.07]], 20).rotateX(Math.PI / 2).translate(0, yl, zf + 0.016));
      k.add(messing, new CylinderGeometry(0.012, 0.012, 0.016, 10).rotateZ(Math.PI / 2).translate(0.095, yp - 0.009, zr + E / 2));
    }
    return t.group();
  },
});

/** A round rod of radius r from a to b. */
function rod(a: Vector3, b: Vector3, r: number): BufferGeometry {
  const achse = b.clone().sub(a);
  const g = new CylinderGeometry(r, r, achse.length(), 8);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), achse.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

/** A slat of thickness th (outwards) and width wd (across, at the angle w of its leg round the pole) from a to b. */
function latte(a: Vector3, b: Vector3, wd: number, th: number, w: number): BufferGeometry {
  const y = b.clone().sub(a), l = y.length(), x = new Vector3(Math.cos(w), 0, -Math.sin(w));
  y.normalize(); const z = new Vector3().crossVectors(x, y).normalize(); x.crossVectors(y, z);
  const m = new Matrix4().makeBasis(x, y, z).setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return new BoxGeometry(wd, l, th).applyMatrix4(m);
}
