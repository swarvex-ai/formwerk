import { BoxGeometry, BufferGeometry, CylinderGeometry, ExtrudeGeometry, Quaternion, Shape, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

/** A part along the line a → b (geometry built along +y). */
function along(g: BufferGeometry, a: Vector3, b: Vector3) {
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return g.applyQuaternion(q).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

/** A chain sprocket with `teeth` teeth of outer radius r, 4 mm thick, its axle along x at x, y. */
function sprocket(r: number, teeth: number, x: number, y: number) {
  const form = new Shape();
  for (let k = 0; k < 2 * teeth; k++) {
    const rr = k % 2 ? r - 0.005 : r, w = (k * Math.PI) / teeth;
    if (k) form.lineTo(rr * Math.cos(w), rr * Math.sin(w));
    else form.moveTo(rr * Math.cos(w), rr * Math.sin(w));
  }
  return new ExtrudeGeometry(form, { depth: 0.004, bevelEnabled: false }).translate(0, 0, -0.002).rotateY(Math.PI / 2).translate(x, y, 0);
}

export const unicycle = defineAsset({
  id: "unicycle", category: "vehicles",
  title: { de: "Einrad", en: "Unicycle" },
  description: {
    de: "Ein Einrad für Zirkus, Schulhof und Gelände: ein Rad mit Speichen, Kurbeln und Pedalen an der Nabe, eine gerade Gabel und ein Sattel auf der Sattelstütze; als Giraffe mit hohem Rahmen und Kette.",
    en: "A unicycle for the circus, the schoolyard and off-road: a spoked wheel with cranks and pedals on the hub, a straight fork and a saddle on its seat post; as a giraffe with a tall frame and a chain.",
  },
  params: {
    diameter: { type: "number", label: { de: "Raddurchmesser", en: "Wheel diameter" }, min: 0.3, max: 0.75, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Durchmesser des Rads mit Reifen: 0,3 m (12 Zoll) für Kinder, 0,5 m (20 Zoll) üblich, 0,75 m (29 Zoll) für weite Strecken.", en: "Diameter of the wheel with its tyre: 0.3 m (12 inch) for children, 0.5 m (20 inch) usual, 0.75 m (29 inch) for long distances." } },
    tyre: { type: "number", label: { de: "Reifenbreite", en: "Tyre width" }, min: 0.04, max: 0.1, step: 0.005, default: 0.055, unit: "m",
      describe: { de: "Breite des Reifens: 0,04 m schmal, 0,055 m üblich, 0,1 m ein dicker Geländereifen.", en: "Width of the tyre: 0.04 m narrow, 0.055 m usual, 0.1 m a fat off-road tyre." } },
    crank: { type: "number", label: { de: "Kurbellänge", en: "Crank length" }, min: 0.09, max: 0.17, step: 0.005, default: 0.125, unit: "m",
      describe: { de: "Länge der Kurbeln von der Achse bis zum Pedal: 0,1 m kurz, 0,125 m üblich, 0,17 m im Gelände; an einem kleinen Rad kürzer, damit das Pedal über dem Boden bleibt.", en: "Length of the cranks from the axle to the pedal: 0.1 m short, 0.125 m usual, 0.17 m off-road; shorter on a small wheel so the pedal stays above the floor." } },
    post: { type: "number", label: { de: "Sattelstütze", en: "Seat post" }, min: 0.05, max: 0.4, step: 0.01, default: 0.18, unit: "m",
      describe: { de: "Wie weit die Sattelstütze aus dem Rahmen ragt: 0,05 m für kleine Fahrer, 0,18 m üblich, 0,4 m für große.", en: "How far the seat post sticks out of the frame: 0.05 m for short riders, 0.18 m usual, 0.4 m for tall ones." } },
    frame: { type: "choice", label: { de: "Rahmen", en: "Frame" }, options: ["standard", "giraffe"],
      labels: { standard: { de: "Normal", en: "Standard" }, giraffe: { de: "Giraffe", en: "Giraffe" } }, default: "standard",
      describe: { de: "Normal mit den Kurbeln an der Nabe, oder eine Giraffe: ein hoher Rahmen, die Kurbeln oben und eine Kette hinunter zum Rad.", en: "Standard with the cranks on the hub, or a giraffe: a tall frame, the cranks up top and a chain down to the wheel." } },
    color: { type: "color", label: { de: "Rahmenfarbe", en: "Frame colour" }, default: "#c0392b",
      describe: { de: "Farbe von Gabel und Rahmen: Rot #c0392b, Blau #2f5d9a, Schwarz #2a2b2e.", en: "Colour of the fork and frame: red #c0392b, blue #2f5d9a, black #2a2b2e." } },
    seat: { type: "color", label: { de: "Sattel", en: "Saddle" }, default: "#26262b",
      describe: { de: "Farbe des Sattels: Schwarz #26262b, Weiß #ece6da, Rot #8e2430.", en: "Colour of the saddle: black #26262b, white #ece6da, red #8e2430." } },
  },
  presets: {
    kids: { label: { de: "Kindereinrad", en: "Kids unicycle" }, values: { diameter: 0.36, crank: 0.1, post: 0.08, color: "#2f5d9a" } },
    giraffe: { label: { de: "Zirkusgiraffe", en: "Circus giraffe" }, values: { frame: "giraffe", post: 0.12, color: "#d9b04a", seat: "#8e2430" } },
    muni: { label: { de: "Geländeeinrad", en: "Mountain unicycle" }, values: { diameter: 0.68, tyre: 0.09, crank: 0.15, post: 0.15, color: "#2a2b2e" } },
  },
  rig: {
    wheel: { label: { de: "Rad", en: "Wheel" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 360 },
    cranks: { label: { de: "Kurbeln", en: "Cranks" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 360 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 10000, drawCalls: 8 },
  build(p) {
    // Thin tubes and a hollow rim drawn solid: effective densities give a unicycle's 5 to 9 kg
    const lack = material("metal", p.color, 1, 1200), chrom = material("metal", "#c9cdd2", 1, 1200);
    const gummi = material("plastic", "#26262b", 1, 900), sattel = material("plastic", p.seat, 1, 400), dunkel = material("plastic", "#3a3a40", 1, 600);
    const t = new Parts(), R = p.diameter / 2, W = p.tyre, giraffe = p.frame === "giraffe";
    // Fork legs clear the tyre; the hub fits between them, the cranks (or the sprocket) sit just outside
    const fx = Math.max(0.06, W / 2 + 0.018), hub = fx - 0.012;
    const rad = t.moving("wheel", 0, R, 0);
    // Tyre: an oval tube, the rim inside it, spokes from both hub flanges to the rim, alternating sides
    const th = W * 0.85, rc = R - th / 2, reifen: [number, number][] = [];
    for (let k = 0; k <= 16; k++) { const w = -Math.PI / 2 + (k / 16) * Math.PI * 2; reifen.push([rc + (th / 2) * Math.cos(w), (W / 2) * Math.sin(w)]); }
    rad.add(gummi, turned(reifen, 40).rotateZ(Math.PI / 2).translate(0, R, 0));
    const ri = rc - th / 2 - 0.014, rb = W * 0.36;
    rad.add(chrom, turned([[ri, -rb], [rc - th / 2 + 0.003, -rb], [rc - th / 2 + 0.003, rb], [ri, rb], [ri, -rb]], 40).rotateZ(Math.PI / 2).translate(0, R, 0));
    rad.add(chrom, turned([[0, -hub], [0.02, -hub], [0.02, -hub + 0.006], [0.014, -hub + 0.01], [0.014, hub - 0.01], [0.02, hub - 0.006], [0.02, hub], [0, hub]], 16).rotateZ(Math.PI / 2).translate(0, R, 0));
    const N = 24;
    for (let k = 0; k < N; k++) {
      const w = (k / N) * Math.PI * 2, s = k % 2 ? 1 : -1;
      const a = new Vector3(s * (hub - 0.003), R + 0.018 * Math.cos(w), 0.018 * Math.sin(w));
      const b = new Vector3(0, R + (ri + 0.002) * Math.cos(w + 0.1), (ri + 0.002) * Math.sin(w + 0.1));
      rad.add(chrom, along(new CylinderGeometry(0.0016, 0.0016, a.distanceTo(b), 4, 1, true), a, b));
    }
    // Cranks with pedals: right one down, left one up; on a small wheel the crank is shorter so the pedal clears the floor
    const kurbeln = (teile: Parts, y: number, xc: number, L: number) => {
      teile.add(chrom, new CylinderGeometry(0.009, 0.009, 2 * xc + 0.012, 10).rotateZ(Math.PI / 2).translate(0, y, 0));
      for (const s of [-1, 1]) {
        const ye = y - s * L;
        teile.add(chrom, rounded(0.012, L + 0.03, 0.024, 0.004, s * xc, y - (s * L) / 2, 0));
        teile.add(chrom, new CylinderGeometry(0.006, 0.006, 0.07, 8).rotateZ(Math.PI / 2).translate(s * (xc + 0.04), ye, 0));
        teile.add(dunkel, rounded(0.09, 0.022, 0.07, 0.006, s * (xc + 0.065), ye, 0));
      }
    };
    // Fork: bearing holders on the axle, straight legs up to the crown above the tyre
    const yTop = giraffe ? 2 * R + 0.55 : 2 * R + 0.03;
    for (const s of [-1, 1]) {
      t.add(lack, new CylinderGeometry(0.021, 0.021, 0.022, 14).rotateZ(Math.PI / 2).translate(s * fx, R, 0));
      t.add(lack, new CylinderGeometry(0.012, 0.013, yTop - R, 10).translate(s * fx, (R + yTop) / 2, 0));
    }
    if (giraffe) {
      // Giraffe: the cranks turn in an upper bearing; a chain runs from their sprocket down to one on the hub
      const xs = fx + 0.016, rs = 0.045;
      rad.add(chrom, new CylinderGeometry(0.009, 0.009, xs + 0.006, 10).rotateZ(Math.PI / 2).translate(xs / 2, R, 0));
      rad.add(chrom, sprocket(rs, 18, xs, R));
      const oben = t.moving("cranks", 0, yTop - 0.02, 0);
      oben.add(chrom, sprocket(rs, 18, xs, yTop - 0.02));
      kurbeln(oben, yTop - 0.02, fx + 0.032, Math.min(p.crank, 0.15));
      for (const s of [-1, 1]) t.add(lack, new CylinderGeometry(0.021, 0.021, 0.022, 14).rotateZ(Math.PI / 2).translate(s * fx, yTop - 0.02, 0));
      // Chain: two runs of links between the sprockets, front and back
      const n = Math.floor((yTop - 0.02 - R) / 0.0127);
      for (const z of [-rs + 0.002, rs - 0.002]) {
        for (let k = 0; k < n; k++) {
          const y = R + (k + 0.5) * ((yTop - 0.02 - R) / n);
          t.add(chrom, new BoxGeometry(k % 2 ? 0.008 : 0.005, 0.014, 0.007).translate(xs, y, z));
        }
      }
      // A brace across the legs halfway up keeps the tall frame stiff
      t.add(lack, new CylinderGeometry(0.009, 0.009, 2 * fx, 8).rotateZ(Math.PI / 2).translate(0, (R + yTop) / 2 + 0.1, 0));
    } else kurbeln(rad, R, fx + 0.024, Math.min(p.crank, R - 0.055));
    // Crown across the legs, the frame's seat tube, the chrome seat post with its clamp
    t.add(lack, rounded(2 * fx + 0.032, 0.04, 0.045, 0.008, 0, yTop + 0.02, 0));
    const y1 = yTop + 0.04, y2 = y1 + 0.11, y3 = y2 + p.post;
    t.add(lack, new CylinderGeometry(0.017, 0.017, y2 - y1, 14).translate(0, (y1 + y2) / 2, 0));
    t.add(chrom, new CylinderGeometry(0.02, 0.02, 0.022, 14).translate(0, y2 - 0.009, 0));
    t.add(chrom, new CylinderGeometry(0.0135, 0.0135, y3 - y2 + 0.02, 12).translate(0, (y2 + y3) / 2 - 0.01, 0));
    // Saddle: a padded teardrop, wide at the back, its narrow nose to the front (+z), on a base with bumpers front and back
    const form = new Shape();
    for (let k = 0; k < 32; k++) {
      const w = (k / 32) * Math.PI * 2, z = 0.02 + 0.13 * Math.sin(w), hw = 0.072 - 0.034 * ((z + 0.11) / 0.26);
      const c = Math.cos(w), x = hw * Math.sign(c) * Math.abs(c) ** 0.6;
      if (k) form.lineTo(x, -z);
      else form.moveTo(x, -z);
    }
    const ys = y3 + 0.014;
    t.add(dunkel, rounded(0.08, 0.016, 0.22, 0.005, 0, y3 + 0.006, 0.02));
    t.add(sattel, new ExtrudeGeometry(form, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.012, bevelSegments: 3, curveSegments: 1 })
      .rotateX(-Math.PI / 2).translate(0, ys + 0.016, 0));
    t.add(dunkel, rounded(0.05, 0.05, 0.03, 0.01, 0, ys + 0.03, 0.15));
    t.add(dunkel, rounded(0.11, 0.035, 0.025, 0.01, 0, ys + 0.02, -0.115));
    return t.group();
  },
});
