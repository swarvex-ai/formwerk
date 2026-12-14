import { type BufferGeometry, CylinderGeometry, ExtrudeGeometry, Quaternion, Shape, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P = [number, number];

/** A round tube of radius r from a to b. */
function rohr(a: Vector3, b: Vector3, r: number, seg = 8): BufferGeometry {
  const d = b.clone().sub(a);
  return new CylinderGeometry(r, r, d.length(), seg).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()))
    .translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

// A wheel part turned about its axle (x), the profile's y running outwards from the inner face at x0 towards side s
const rad = (profil: P[], seg: number, s: number, x0: number) => turned(profil, seg).rotateZ((-s * Math.PI) / 2).translate(x0, 0, 0);

export const iceResurfacer = defineAsset({
  id: "ice-resurfacer", category: "vehicles",
  title: { de: "Eisbearbeitungsmaschine", en: "Ice resurfacer" },
  description: {
    de: "Eine Eisbearbeitungsmaschine für die Eishalle: ein flacher Wagen auf vier Rädern mit Gummileiste rundum, vorn der Fahrersitz mit Lenkrad, dahinter der hohe Schneetank, hinten der Hobelkasten mit Tuch, der sich zum Fahren anhebt. Offen oder mit Dach, elektrisch oder mit Gasflasche.",
    en: "An ice resurfacer for the rink: a low body on four wheels with a rubber bumper all round, the driver's seat and steering wheel at the front, the tall snow tank behind it and the conditioner with its towel at the back, which lifts for driving. Open or with a canopy, electric or with a propane bottle.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 3.4, max: 4.6, step: 0.05, default: 4.2, unit: "m",
      describe: { de: "Länge von der Stoßleiste vorn bis zum Hobelkasten hinten: 3,4 m eine kleine Maschine für Trainingsflächen, 4,2 m üblich in der Eishalle, 4,6 m eine große.", en: "Length from the front bumper to the conditioner at the back: 3.4 m a small machine for practice rinks, 4.2 m usual in an arena, 4.6 m a large one." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1.6, max: 2.2, step: 0.05, default: 2.05, unit: "m",
      describe: { de: "Breite des Wagens, der Hobelkasten ist fast so breit: 1,6 m eine kleine Maschine, 2,05 m üblich, 2,2 m eine breite.", en: "Width of the body; the conditioner is almost as wide: 1.6 m a small machine, 2.05 m usual, 2.2 m a wide one." } },
    tankHeight: { type: "number", label: { de: "Tankhöhe", en: "Tank height" }, min: 0.5, max: 1, step: 0.05, default: 0.8, unit: "m",
      describe: { de: "Wie hoch der Schneetank über dem Wagen aufragt: 0,5 m ein flacher Tank, 0,8 m üblich (die Maschine ist dann knapp 2 m hoch), 1 m ein großer.", en: "How far the snow tank rises above the body: 0.5 m a low tank, 0.8 m usual (the machine is then almost 2 m tall), 1 m a large one." } },
    cab: { type: "choice", label: { de: "Fahrerplatz", en: "Driver's seat" }, options: ["open", "canopy"],
      labels: { open: { de: "Offen", en: "Open" }, canopy: { de: "Mit Dach", en: "Canopy" } }, default: "open",
      describe: { de: "Ein offener Sitz oder ein Dach auf vier Stützen über dem Fahrer.", en: "An open seat, or a roof on four posts above the driver." } },
    fuel: { type: "choice", label: { de: "Antrieb", en: "Power" }, options: ["electric", "propane"],
      labels: { electric: { de: "Elektrisch", en: "Electric" }, propane: { de: "Gas", en: "Propane" } }, default: "electric",
      describe: { de: "Elektrisch mit Akkus im Wagen, oder mit Gasantrieb und einer stehenden Gasflasche neben dem Fahrer.", en: "Electric with batteries inside the body, or propane-powered with an upright gas bottle beside the driver." } },
    bodyColour: { type: "color", label: { de: "Wagen", en: "Body" }, default: "#eef0ec",
      describe: { de: "Farbe des Wagens: meist Weiß #eef0ec, auch Blau #1f5fa8 oder Rot #c23a32.", en: "Colour of the body: usually white #eef0ec, also blue #1f5fa8 or red #c23a32." } },
    tankColour: { type: "color", label: { de: "Tank", en: "Tank" }, default: "#1f5fa8",
      describe: { de: "Farbe von Schneetank und Dach, oft die Vereinsfarbe: Blau #1f5fa8, Rot #c23a32, Grün #2f8a4c.", en: "Colour of the snow tank and the roof, often the club colour: blue #1f5fa8, red #c23a32, green #2f8a4c." } },
  },
  presets: {
    arena: { label: { de: "Eishalle", en: "Arena" }, values: { cab: "open", fuel: "electric", tankColour: "#1f5fa8" } },
    compact: { label: { de: "Kleine Maschine", en: "Compact" }, values: { length: 3.4, width: 1.6, tankHeight: 0.55, tankColour: "#2f8a4c" } },
    outdoor: { label: { de: "Freiluftbahn", en: "Outdoor rink" }, values: { cab: "canopy", fuel: "propane", tankColour: "#c23a32", bodyColour: "#eef0ec" } },
    "big-arena": { label: { de: "Große Halle", en: "Big arena" }, values: { length: 4.6, width: 2.2, tankHeight: 1, cab: "canopy", bodyColour: "#1f5fa8", tankColour: "#eef0ec" } },
  },
  rig: {
    conditioner: { label: { de: "Hobelkasten", en: "Conditioner" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 12 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 10000, drawCalls: 7 },
  build(p) {
    // Body and tank are hollow shells drawn solid: effective densities give a machine of about 4 t with its water on board
    const wagen = material("paint", p.bodyColour, 1, 330), tank = material("paint", p.tankColour, 1, 90);
    const gummi = material("plastic", "#1d1e20", 1, 700), stahl = material("metal", "#9aa0a6", 1, 1500);
    const licht = material("glow", "#fff4d6"), tuch = material("plastic", "#d6dde2", 1, 300);
    const t = new Parts(), L = p.length, W = p.width, R = 0.33, V = (x: number, y: number, z: number) => new Vector3(x, y, z);
    // The body: a box on the wheels from just behind the rear wheels to the front bumper, its skirt hiding the wheels
    const zf = L / 2 - 0.75, zr = -L / 2 + 1.2, zh = zr - R - 0.25, y0 = R * 0.95, hb = 0.82, y1 = y0 + hb;
    const lb = L / 2 - zh;
    t.add(wagen, rounded(W, hb, lb, 0.08, 0, y0 + hb / 2, zh + lb / 2));
    // The rubber bumper all round, a band near the bottom of the skirt
    t.add(gummi, rounded(W + 0.05, 0.12, lb + 0.05, 0.05, 0, y0 + 0.12, zh + lb / 2));
    // Wheels: a tyre with rounded shoulders and a grey rim, set in under the skirt
    const tw = 0.26, xw = W / 2 - tw - 0.03;
    for (const s of [-1, 1]) for (const z of [zf, zr]) {
      const rm = R * 0.62;
      t.add(gummi, rad([[rm, 0], [R - 0.03, 0], [R - 0.008, 0.015], [R, 0.05], [R, tw - 0.05], [R - 0.008, tw - 0.015], [R - 0.03, tw], [rm, tw], [rm, 0]], 28, s, s * xw).translate(0, R, z));
      t.add(stahl, rad([[0, 0.02], [rm + 0.003, 0.02], [rm + 0.003, tw - 0.02], [0, tw - 0.02]], 20, s, s * xw).translate(0, R, z));
    }

    // The snow tank on the body behind the driver: its front leans back, its top runs level to the rear
    const zt1 = L / 2 - 1.25, zt0 = zh + 0.05, Ht = p.tankHeight, wt = W - 0.12;
    const seite = new Shape();
    seite.moveTo(zt0, y1 - 0.02);
    seite.lineTo(zt1, y1 - 0.02);
    seite.lineTo(zt1 - 0.28 * Ht, y1 + Ht);
    seite.lineTo(zt0 + 0.06, y1 + Ht);
    seite.lineTo(zt0, y1 + Ht - 0.1);
    seite.closePath();
    const tg = new ExtrudeGeometry(seite, { depth: wt - 0.06, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, steps: 1 });
    t.add(tank, tg.rotateY(-Math.PI / 2).translate(wt / 2 - 0.03, 0, 0));
    // A lid rim along the top of the tank and the vertical auger housing up the back
    t.add(stahl, rounded(wt - 0.1, 0.04, zt1 - 0.28 * Ht - zt0 - 0.2, 0.015, 0, y1 + Ht + 0.04, (zt1 - 0.28 * Ht + zt0) / 2 + 0.05));
    t.add(tank, rounded(0.4, y1 + Ht - 0.15 - (y0 + 0.1), 0.24, 0.06, 0, (y1 + Ht - 0.15 + y0 + 0.1) / 2, zh + 0.06));

    // The driver's deck in front of the tank: a console across the front, a seat on the left (+x), the wheel before it
    const xs = W / 2 - 0.5, zs = zt1 + 0.42;
    t.add(wagen, rounded(W - 0.1, 0.36, 0.32, 0.05, 0, y1 + 0.17, L / 2 - 0.22));
    t.add(gummi, rounded(0.46, 0.1, 0.44, 0.04, xs, y1 + 0.2, zs));
    t.add(stahl, rounded(0.3, 0.16, 0.3, 0.02, xs, y1 + 0.08, zs));
    t.add(gummi, rounded(0.46, 0.5, 0.1, 0.04).translate(0, 0.25, 0).rotateX(-0.2).translate(xs, y1 + 0.22, zs - 0.24));
    const fuss = V(xs, y1 + 0.3, L / 2 - 0.3), kopf = V(xs, y1 + 0.62, zs + 0.32), achse = kopf.clone().sub(fuss).normalize();
    t.add(stahl, rohr(fuss, kopf, 0.02));
    const lage = new Quaternion().setFromUnitVectors(V(0, 0, 1), achse), mitte = kopf.clone().addScaledVector(achse, 0.02);
    t.add(gummi, new TorusGeometry(0.2, 0.017, 8, 28).applyQuaternion(lage).translate(mitte.x, mitte.y, mitte.z));
    for (const a of [0, Math.PI, -Math.PI / 2]) t.add(gummi, rohr(V(0, 0, 0), V(0.19 * Math.cos(a), 0.19 * Math.sin(a), 0), 0.012).applyQuaternion(lage).translate(mitte.x, mitte.y, mitte.z));
    // Two headlights in the front of the body
    for (const s of [-1, 1]) t.add(licht, new CylinderGeometry(0.07, 0.07, 0.03, 16).rotateX(Math.PI / 2).translate(s * (W / 2 - 0.3), y0 + 0.5, L / 2 + 0.005));

    if (p.fuel === "propane") {
      // An upright propane bottle on the deck to the driver's right, held by a strap
      const xb = -(W / 2 - 0.3), zb = zt1 + 0.3;
      t.add(stahl, turned([[0, 0], [0.17, 0], [0.18, 0.06], [0.18, 0.62], [0.14, 0.72], [0.05, 0.74], [0.05, 0.8], [0, 0.8]], 18, xb, y1 - 0.01, zb));
      t.add(gummi, turned([[0.185, 0], [0.185, 0.05], [0.18, 0.05]], 18, xb, y1 + 0.4, zb));
    }
    if (p.cab === "canopy") {
      // A roof on four posts over the deck: the rear posts stand in front of the tank's foot
      const yd = y1 + 1.25, zv = L / 2 - 0.1, zp = zt1 + 0.06;
      for (const s of [-1, 1]) for (const z of [zv, zp]) t.add(stahl, rohr(V(s * (W / 2 - 0.08), y1 - 0.01, z), V(s * (W / 2 - 0.08), yd, z), 0.03));
      t.add(tank, rounded(W, 0.07, zv - zp + 0.2, 0.03, 0, yd + 0.03, (zv + zp) / 2));
    }

    // The conditioner behind the body, hinged at the top of the body's rear: blade box, end plates, lift rams, towel
    const c = t.moving("conditioner", 0, y0 + 0.1, zh), wc = W - 0.08, dc = 0.55, yc0 = 0.03, yc1 = y0 + 0.1;
    c.add(stahl, rounded(wc, yc1 - yc0, dc, 0.04, 0, (yc0 + yc1) / 2, zh - dc / 2 + 0.02));
    for (const s of [-1, 1]) c.add(stahl, rounded(0.03, yc1 - yc0 + 0.02, dc + 0.04, 0.01, s * (wc / 2 + 0.01), (yc0 + yc1) / 2, zh - dc / 2 + 0.02));
    c.add(stahl, rounded(wc - 0.04, 0.03, 0.05, 0.01, 0, yc0, zh - dc + 0.06));
    for (const s of [-1, 1]) c.add(stahl, rohr(V(s * 0.45, yc1 - 0.02, zh - dc + 0.1), V(s * 0.45, y0 + 0.6, zh - 0.02), 0.035));
    c.add(tuch, rounded(wc - 0.1, 0.008, 0.45, 0.003, 0, 0.0115, zh - dc - 0.17));
    return t.group();
  },
});
