import { BufferGeometry, CylinderGeometry, ExtrudeGeometry, Path, Quaternion, Shape, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

/** A part along the line a → b (geometry built along +y). */
function along(g: BufferGeometry, a: Vector3, b: Vector3) {
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return g.applyQuaternion(q).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

/** A square tube from a to b, `s` thick. */
function tube(s: number, a: Vector3, b: Vector3) {
  return along(rounded(s, a.distanceTo(b), s, 0.004), a, b);
}

export const cementMixer = defineAsset({
  id: "cement-mixer", category: "vehicles",
  title: { de: "Betonmischer", en: "Cement mixer" },
  description: {
    de: "Ein Betonmischer für die Baustelle: eine birnenförmige Trommel mit Zahnkranz in einem Bügel, der sich zwischen zwei Böcken neigt, ein Handrad zum Kippen, ein Gestell auf zwei Rädern und zwei Stützen, hinten ein Elektro- oder Benzinmotor.",
    en: "A cement mixer for the building site: a pear-shaped drum with a ring gear in a yoke that tilts between two A-frames, a hand wheel to tip it, a frame on two wheels and two legs, and an electric or petrol motor at the back.",
  },
  params: {
    diameter: { type: "number", label: { de: "Trommeldurchmesser", en: "Drum diameter" }, min: 0.5, max: 0.8, step: 0.01, default: 0.64, unit: "m",
      describe: { de: "Durchmesser der Trommel an ihrer breitesten Stelle: 0,5 m ein kleiner Heimwerkermischer (etwa 100 l), 0,64 m üblich (140 l), 0,8 m ein großer Mischer (250 l).", en: "Diameter of the drum at its widest: 0.5 m a small DIY mixer (about 100 l), 0.64 m usual (140 l), 0.8 m a large mixer (250 l)." } },
    mouth: { type: "number", label: { de: "Öffnung", en: "Mouth" }, min: 0.25, max: 0.45, step: 0.01, default: 0.36, unit: "m",
      describe: { de: "Durchmesser der Trommelöffnung: 0,25 m eng, 0,36 m üblich, 0,45 m weit; höchstens zwei Drittel der Trommel.", en: "Diameter of the drum's opening: 0.25 m narrow, 0.36 m usual, 0.45 m wide; at most two thirds of the drum." } },
    wheel: { type: "number", label: { de: "Radradius", en: "Wheel radius" }, min: 0.12, max: 0.22, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Radius der beiden Räder: 0,12 m klein, 0,16 m üblich, 0,22 m für unebenen Boden; das Gestell sitzt so hoch wie die Achse.", en: "Radius of the two wheels: 0.12 m small, 0.16 m usual, 0.22 m for rough ground; the frame sits as high as the axle." } },
    motor: { type: "choice", label: { de: "Motor", en: "Motor" }, options: ["electric", "petrol"],
      labels: { electric: { de: "Elektromotor", en: "Electric" }, petrol: { de: "Benzinmotor", en: "Petrol" } }, default: "electric",
      describe: { de: "Ein Elektromotor mit Schaltkasten oder ein Benzinmotor mit Tank, Auspuff und Seilzugstarter.", en: "An electric motor with a switch box, or a petrol engine with a tank, an exhaust and a pull starter." } },
    color: { type: "color", label: { de: "Trommel", en: "Drum" }, default: "#e07a1f",
      describe: { de: "Farbe der Trommel: Orange #e07a1f, Gelb #e8b923, Rot #b8322a.", en: "Colour of the drum: orange #e07a1f, yellow #e8b923, red #b8322a." } },
    frame: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#3b4652",
      describe: { de: "Farbe von Gestell und Motorhaube: Anthrazit #3b4652, Orange #e07a1f, Grün #3f6b45.", en: "Colour of the frame and the motor cover: charcoal #3b4652, orange #e07a1f, green #3f6b45." } },
  },
  presets: {
    diy: { label: { de: "Heimwerker", en: "DIY mixer" }, values: { diameter: 0.52, mouth: 0.28, wheel: 0.13, color: "#b8322a", frame: "#2a2b2e" } },
    contractor: { label: { de: "Baufirma", en: "Contractor" }, values: { diameter: 0.78, mouth: 0.44, wheel: 0.21, motor: "petrol", color: "#e8b923", frame: "#3b4652" } },
    green: { label: { de: "Grüner Mischer", en: "Green mixer" }, values: { color: "#3f6b45", frame: "#3f6b45", motor: "petrol" } },
  },
  rig: {
    drum: { label: { de: "Trommel", en: "Drum" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 90 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 15000, drawCalls: 5 },
  build(p) {
    // Sheet drum and thin tubes drawn solid: effective densities give a mixer's 60 to 120 kg
    const lack = material("metal", p.frame, 1, 2600), stahl = material("metal", "#4a4e54", 1, 3000);
    const gummi = material("plastic", "#26262b", 1, 900), trommelLack = material("metal", p.color, 1, 3500);
    const t = new Parts(), R = p.diameter / 2, rm = Math.min(p.mouth, (p.diameter * 2) / 3) / 2, wr = p.wheel;
    // Frame: two rails as high as the axle, wheels behind, legs in front; an A-frame on each rail carries a trunnion
    const xu = R + 0.11, yF = wr, zB = -0.5, zV = 0.42, H = Math.max(0.8, wr + 1.4 * R + 0.25), s = 0.04;
    for (const sg of [-1, 1]) {
      const x = sg * xu;
      t.add(lack, tube(s, new Vector3(x, yF, zB - 0.02), new Vector3(x, yF, zV + 0.02)));
      t.add(lack, tube(s, new Vector3(x, yF, -0.3), new Vector3(x, H - 0.03, 0)));
      t.add(lack, tube(s, new Vector3(x, yF, 0.3), new Vector3(x, H - 0.03, 0)));
      // Bearing block on top, a leg with its foot plate in front
      t.add(stahl, rounded(0.07, 0.08, 0.09, 0.008, x, H, 0));
      t.add(lack, tube(s, new Vector3(x, yF, zV), new Vector3(x, 0.012, zV)));
      t.add(stahl, rounded(0.08, 0.012, 0.1, 0.003, x, 0.006, zV));
    }
    for (const z of [zB, zV]) t.add(lack, tube(s, new Vector3(-xu - s / 2, yF, z), new Vector3(xu + s / 2, yF, z)));
    // Axle and two wheels behind the rails: tyre and pressed rim
    const xw = xu + 0.07, zA = zB + 0.06, R0 = wr - 0.035;
    t.add(stahl, new CylinderGeometry(0.014, 0.014, 2 * xw + 0.1, 10).rotateZ(Math.PI / 2).translate(0, wr, zA));
    const reifen: [number, number][] = [], felge: [number, number][] = [[0, -0.045], [0.03, -0.045], [0.03, -0.016], [R0 - 0.03, -0.01], [R0 - 0.024, -0.028], [R0 - 0.014, -0.028], [R0 - 0.014, 0.028], [R0 - 0.024, 0.028], [R0 - 0.03, 0.01], [0.03, 0.016], [0.03, 0.045], [0, 0.045]];
    for (let k = 0; k <= 12; k++) { const w = -Math.PI / 2 + (k / 12) * Math.PI * 2; reifen.push([R0 + 0.035 * Math.cos(w), 0.04 * Math.sin(w)]); }
    for (const sg of [-1, 1]) {
      t.add(gummi, turned(reifen, 24).rotateZ(Math.PI / 2).translate(sg * xw, wr, zA));
      t.add(stahl, turned(felge, 24).rotateZ(Math.PI / 2).translate(sg * xw, wr, zA));
    }
    // Motor on a plate across the rails behind the A-frames
    const zm = (zB + -0.3) / 2 + 0.02, yp = yF + s / 2 + 0.006;
    t.add(stahl, rounded(2 * xu, 0.012, 0.26, 0.003, 0, yp, zm));
    if (p.motor === "petrol") {
      // Engine block, a tank on top, the pull starter on the left and the exhaust on the right
      t.add(stahl, rounded(0.22, 0.17, 0.2, 0.015, 0, yp + 0.006 + 0.085, zm));
      t.add(lack, rounded(0.2, 0.08, 0.15, 0.03, 0, yp + 0.176 + 0.04, zm + 0.01));
      t.add(stahl, new CylinderGeometry(0.014, 0.014, 0.03, 10).translate(0, yp + 0.256 + 0.015, zm + 0.04));
      t.add(lack, new CylinderGeometry(0.07, 0.07, 0.04, 20).rotateZ(Math.PI / 2).translate(-0.13, yp + 0.1, zm));
      t.add(stahl, new CylinderGeometry(0.035, 0.035, 0.14, 14).rotateX(Math.PI / 2).translate(0.15, yp + 0.12, zm - 0.01));
      t.add(stahl, rounded(0.04, 0.03, 0.03, 0.005, 0.125, yp + 0.12, zm - 0.01));
    } else {
      // A finned motor lying across, its feet on the plate, and a switch box beside it
      const mr = 0.075;
      t.add(stahl, new CylinderGeometry(mr, mr, 0.24, 20).rotateZ(Math.PI / 2).translate(0, yp + 0.03 + mr, zm));
      for (let k = 0; k < 5; k++) t.add(stahl, new CylinderGeometry(mr + 0.008, mr + 0.008, 0.008, 20).rotateZ(Math.PI / 2).translate(-0.08 + k * 0.04, yp + 0.03 + mr, zm));
      t.add(lack, new CylinderGeometry(mr + 0.004, mr + 0.004, 0.03, 20).rotateZ(Math.PI / 2).translate(0.135, yp + 0.03 + mr, zm));
      t.add(stahl, rounded(0.18, 0.03, 0.12, 0.004, 0, yp + 0.021, zm));
      t.add(lack, rounded(0.1, 0.12, 0.07, 0.008, -0.2, yp + 0.006 + 0.06, zm));
      t.add(gummi, new CylinderGeometry(0.014, 0.014, 0.012, 12).rotateX(Math.PI / 2).translate(-0.2, yp + 0.08, zm + 0.04));
    }
    // The drum in its yoke tilts about the trunnions (x axis at height H); built in its own frame (axis +y, trunnions
    // at y = 0), then leaned 25° toward the front for mixing; the rig tips it further to pour
    const lehne = (25 * Math.PI) / 180, setz = (g: BufferGeometry) => g.rotateX(lehne).translate(0, H, 0);
    const d = t.moving("drum", 0, H, 0);
    const yB = -0.8 * R, yK = 0.1 * R, yM = yK + R, w = 0.005;
    const aussen: [number, number][] = [[0, yB], [0.35 * R, yB + 0.02 * R], [0.55 * R, yB + 0.08 * R], [0.93 * R, -0.2 * R], [R, -0.1 * R], [R, yK], [0.9 * R, yK + 0.22 * R], [rm + 0.012, yM]];
    const innen = aussen.slice(1).reverse().map(([r, y]) => [Math.max(0, r - w), y] as [number, number]);
    d.add(trommelLack, setz(turned([...aussen, [rm + 0.012, yM + 0.004], [rm, yM + 0.004], ...innen.slice(1), [0, yB + w]], 40)));
    // Rolled lip round the mouth, the ring gear round the band, three mixing blades inside
    d.add(trommelLack, setz(new TorusGeometry(rm + 0.008, 0.009, 8, 40).rotateX(Math.PI / 2).translate(0, yM + 0.004, 0)));
    const kranz = new Shape(), zaehne = Math.round(R * 160);
    for (let k = 0; k < 2 * zaehne; k++) {
      const rr = k % 2 ? R + 0.016 : R + 0.026, a = (k * Math.PI) / zaehne;
      if (k) kranz.lineTo(rr * Math.cos(a), rr * Math.sin(a)); else kranz.moveTo(rr * Math.cos(a), rr * Math.sin(a));
    }
    kranz.holes.push(new Path().absarc(0, 0, R - 0.002, 0, Math.PI * 2, true));
    d.add(stahl, setz(new ExtrudeGeometry(kranz, { depth: 0.032, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2).translate(0, -0.03 * R - 0.016, 0)));
    for (let k = 0; k < 3; k++) d.add(stahl, setz(rounded(0.15 * R, 0.4 * R, 0.012, 0.004, 0.74 * R, -0.1 * R, 0).rotateY((k * 2 * Math.PI) / 3)));
    // Yoke: two arms from the trunnions down past the gear, a cross bar under the drum, the gearbox and its shaft
    const xa = R + 0.05, yJ = yB - 0.1;
    for (const sg of [-1, 1]) {
      d.add(stahl, setz(rounded(0.04, 0.04 - yJ, 0.05, 0.005, sg * xa, yJ / 2, 0)));
      d.add(stahl, setz(new CylinderGeometry(0.022, 0.022, xu - xa + 0.06, 14).rotateZ(Math.PI / 2).translate(sg * (xa + xu) / 2, 0, 0)));
    }
    d.add(stahl, setz(rounded(2 * xa + 0.04, 0.05, 0.06, 0.006, 0, yJ, 0)));
    d.add(stahl, setz(rounded(0.16, 0.08, 0.14, 0.012, 0, yJ + 0.06, 0)));
    d.add(stahl, setz(new CylinderGeometry(0.025, 0.025, yB - yJ, 12).translate(0, (yB + yJ) / 2 + 0.002, 0)));
    // Hand wheel outside the right trunnion: rim, three spokes and a hub; it turns with the drum
    const xh = xu + 0.08, rh = 0.15;
    d.add(stahl, setz(new TorusGeometry(rh, 0.012, 8, 32).rotateY(Math.PI / 2).translate(xh, 0, 0)));
    d.add(stahl, setz(new CylinderGeometry(0.03, 0.03, 0.05, 14).rotateZ(Math.PI / 2).translate(xh, 0, 0)));
    d.add(stahl, setz(new CylinderGeometry(0.016, 0.016, xh - xu, 10).rotateZ(Math.PI / 2).translate((xh + xu) / 2, 0, 0)));
    for (let k = 0; k < 3; k++) {
      const a = (k * 2 * Math.PI) / 3;
      d.add(stahl, setz(new CylinderGeometry(0.008, 0.008, rh, 8).translate(0, rh / 2, 0).rotateX(a).translate(xh, 0, 0)));
    }
    return t.group();
  },
});
