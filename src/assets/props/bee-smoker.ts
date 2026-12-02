import { BoxGeometry, BufferGeometry, CylinderGeometry, Quaternion, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

/** Turns a part built upright about the y axis so its axis runs along `dir`, then moves its foot to `at` */
const along = (g: BufferGeometry, dir: Vector3, at: Vector3): BufferGeometry =>
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())).translate(at.x, at.y, at.z);

/** A wedge of width w and length l that fans backwards about a hinge along x at (y, z), from angle a0 to a1 off upright */
const wedge = (w: number, l0: number, l1: number, a0: number, a1: number, y: number, z: number): BufferGeometry => {
  const g = new BoxGeometry(w, 1, 1), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const s = l0 + (pos.getY(i) + 0.5) * (l1 - l0), a = a0 + (0.5 - pos.getZ(i)) * (a1 - a0);
    pos.setXYZ(i, pos.getX(i), y + s * Math.cos(a), z - s * Math.sin(a));
  }
  g.computeVertexNormals();
  return g;
};

export const beeSmoker = defineAsset({
  id: "bee-smoker", category: "props",
  title: { de: "Imkersmoker", en: "Bee smoker" },
  description: {
    de: "Ein Smoker, mit dem Imker die Bienen beruhigen, für Bienenstände, Gärten und Höfe: eine Blechdose für das glimmende Brennmaterial mit Hitzeschutzgitter, ein Klappdeckel mit schräger Tülle und hinten ein Blasebalg aus zwei Brettern und gefaltetem Leder.",
    en: "A smoker that beekeepers use to calm their bees, for apiaries, gardens and farms: a metal can for the smouldering fuel with a heat shield, a hinged lid with a slanted nozzle, and at the back a bellows of two boards and folded leather.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.14, max: 0.28, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Höhe der Dose ohne Deckel: 0,14 m ein kleiner Smoker für ein paar Völker, 0,2 m üblich, 0,26 m ein großer Smoker, der lange brennt.", en: "Height of the can without the lid: 0.14 m a small smoker for a few hives, 0.2 m usual, 0.26 m a large smoker that burns for a long time." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.04, max: 0.065, step: 0.005, default: 0.05, unit: "m",
      describe: { de: "Radius der Dose: 0,04 m schlank, 0,05 m üblich (10 cm Durchmesser), 0,065 m ein dicker Smoker.", en: "Radius of the can: 0.04 m slim, 0.05 m usual (10 cm across), 0.065 m a stout smoker." } },
    bellows: { type: "number", label: { de: "Blasebalg", en: "Bellows" }, min: 0.1, max: 0.22, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Höhe der Blasebalgbretter: 0,1 m ein kleiner Balg, 0,16 m üblich, 0,22 m ein großer Balg; höchstens so hoch wie die Dose.", en: "Height of the bellows boards: 0.1 m a small bellows, 0.16 m usual, 0.22 m a large bellows; at most as tall as the can." } },
    open: { type: "number", label: { de: "Balg offen", en: "Bellows open" }, min: 8, max: 30, step: 1, default: 20, unit: "°",
      describe: { de: "Wie weit das hintere Brett vom vorderen absteht: 8° fast zusammengedrückt, 20° in Ruhe, 30° ganz aufgezogen.", en: "How far the back board stands off the front board: 8° almost squeezed shut, 20° at rest, 30° fully drawn open." } },
    tilt: { type: "number", label: { de: "Tülle", en: "Nozzle" }, min: 20, max: 70, step: 5, default: 45, unit: "°",
      describe: { de: "Wie weit sich die Tülle oben auf dem Deckel nach vorn neigt: 20° fast senkrecht, 45° üblich, 70° fast waagerecht.", en: "How far the nozzle on top of the lid leans forward: 20° almost upright, 45° usual, 70° almost level." } },
    lid: { type: "choice", label: { de: "Deckel", en: "Lid" }, options: ["cone", "dome"], labels: { cone: { de: "Kegel", en: "Cone" }, dome: { de: "Kuppel", en: "Dome" } }, default: "cone",
      describe: { de: "Ein spitzer Kegel, der zur Tülle zuläuft, oder eine flache, runde Kuppel wie bei alten Smokern.", en: "A pointed cone that runs up to the nozzle, or a low round dome as on old smokers." } },
    shield: { type: "boolean", label: { de: "Hitzeschutz", en: "Heat shield" }, default: true,
      describe: { de: "Ein Gitter aus Stäben und zwei Ringen um die Dose, damit man sich nicht die Finger verbrennt; ohne es liegt die Dose frei.", en: "A cage of bars and two rings round the can so you do not burn your fingers; without it the can is bare." } },
    colour: { type: "color", label: { de: "Blech", en: "Metal" }, default: "#b8bcc0",
      describe: { de: "Farbe von Dose, Deckel und Gitter: Edelstahl #b8bcc0, verzinktes Blech #9ea4a8, Kupfer #b0703a, verrußtes altes Blech #5a5652.", en: "Colour of the can, lid and cage: stainless steel #b8bcc0, galvanised metal #9ea4a8, copper #b0703a, sooty old metal #5a5652." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#a07850",
      describe: { de: "Farbe der Blasebalgbretter: helles Holz #a07850, dunkles Holz #6e4a2e, rot gestrichen #9a3a2a.", en: "Colour of the bellows boards: light wood #a07850, dark wood #6e4a2e, painted red #9a3a2a." } },
    leather: { type: "color", label: { de: "Leder", en: "Leather" }, default: "#6a4028",
      describe: { de: "Farbe des gefalteten Balgs: braunes Leder #6a4028, schwarzes Kunstleder #2a2624, rotes Leder #7a2e24.", en: "Colour of the folded bellows: brown leather #6a4028, black imitation leather #2a2624, red leather #7a2e24." } },
  },
  presets: {
    standard: { label: { de: "Edelstahlsmoker", en: "Stainless smoker" }, values: { lid: "cone", shield: true } },
    large: { label: { de: "Großer Smoker", en: "Large smoker" }, values: { height: 0.26, radius: 0.06, bellows: 0.21, tilt: 40, leather: "#2a2624", wood: "#6e4a2e" } },
    "old-tin": { label: { de: "Alter Blechsmoker", en: "Old tin smoker" }, values: { height: 0.17, radius: 0.045, bellows: 0.13, open: 14, tilt: 60, lid: "dome", shield: false, colour: "#5a5652", leather: "#7a2e24" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 100 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    // Drawn solid, the can is thin sheet metal: about 0.6 kg for the usual size
    const blech = material("metal", p.colour, 2, 400), holz = material("wood", p.wood, 3), leder = material("paint", p.leather, 1, 900);
    const t = new Parts(), seg = 32;
    const h = p.height, r = p.radius, k = 0.006;

    // Can: a round heel, a straight wall and a rolled rim on top; the closed lid hides the inside
    const dose: [number, number][] = [[0, 0.002], [r - k, 0]];
    for (let i = 1; i <= 3; i++) { const a = (i / 3) * Math.PI / 2; dose.push([r - k + k * Math.sin(a), k - k * Math.cos(a)]); }
    dose.push([r, h - 0.006], [r + 0.002, h - 0.003], [r + 0.002, h], [r - 0.002, h], [r - 0.002, h - 0.02], [0, h - 0.02]);
    t.add(blech, turned(dose, seg));

    // Heat shield: upright bars between a ring at the bottom and one at two thirds, 12 mm off the wall, held by short stays
    if (p.shield) {
      const rc = r + 0.012, y0 = 0.02, y1 = Math.max(y0 + 0.08, 0.7 * h), n = Math.round((2 * Math.PI * rc) / 0.02);
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * 2 * Math.PI;
        t.add(blech, new CylinderGeometry(0.0018, 0.0018, y1 - y0, 6).translate(rc * Math.sin(a), (y0 + y1) / 2, rc * Math.cos(a)));
      }
      for (const y of [y0, y1]) {
        t.add(blech, new TorusGeometry(rc, 0.0026, 6, 40).rotateX(Math.PI / 2).translate(0, y, 0));
        for (const a of [Math.PI / 2, -Math.PI / 2]) t.add(blech, new CylinderGeometry(0.0016, 0.0016, 0.012, 6).rotateZ(Math.PI / 2).translate((r + 0.006) * Math.sin(a), y, 0));
      }
    }

    // Bellows at the back: a front board held to the can by two straps, a back board hinged at its foot, folded leather between
    const hb = Math.min(p.bellows, h - 0.01), wb = 1.9 * r, th = 0.01, yb = 0.012, zf = -(r + 0.02), zh = zf - th, a = (p.open * Math.PI) / 180;
    t.add(holz, rounded(wb, hb, th, 0.003, 0, yb + hb / 2, zf - th / 2));
    t.add(holz, rounded(wb, hb, th, 0.003, 0, hb / 2, -th / 2).rotateX(-a).translate(0, yb, zh));
    for (const f of [0.22, 0.82]) t.add(blech, rounded(0.016, 0.003, zf + r + 0.004, 0.001, 0, yb + f * hb, (zf - r + 0.002) / 2));
    // Leather: six folds that fan from the front board to the back one, every other one drawn in
    const n = 6;
    for (let i = 0; i < n; i++) {
      const inner = i % 2 === 1, w = wb - (inner ? 0.016 : 0.004), l = hb - (inner ? 0.012 : 0.004);
      t.add(leder, wedge(w, 0.004, l, (i / n) * a, ((i + 1) / n) * a, yb, zh));
    }
    // A hinge pin along the foot of the boards
    t.add(blech, new CylinderGeometry(0.003, 0.003, wb + 0.006, 8).rotateZ(Math.PI / 2).translate(0, yb, zh));

    // Lid hinge at the back of the rim; the lid's parts are built where they sit when closed
    t.add(blech, new CylinderGeometry(0.003, 0.003, 0.026, 8).rotateZ(Math.PI / 2).translate(0, h + 0.002, -r - 0.006));
    const lid = t.moving("lid", 0, h + 0.002, -r - 0.006);
    // A skirt over the rim, then a cone or a dome up to the nozzle
    const rs = r + 0.005, rn = Math.max(0.016, 0.38 * r), top = p.lid === "cone" ? h + 0.006 + 0.75 * r : h + 0.006 + 0.45 * r;
    const deckel: [number, number][] = [[r + 0.0025, h - 0.014], [rs, h - 0.014], [rs, h + 0.006]];
    if (p.lid === "cone") deckel.push([rn, top]);
    else for (let i = 1; i <= 6; i++) { const u = (i / 6) * Math.PI / 2; deckel.push([rn + (rs - rn) * Math.cos(u), h + 0.006 + (top - h - 0.006) * Math.sin(u)]); }
    deckel.push([0, top]);
    lid.add(blech, turned(deckel, seg));
    // Nozzle: a short tapering tube that leans forward, with a rolled lip and a dark bore
    const tilt = (p.tilt * Math.PI) / 180, dir = new Vector3(0, Math.cos(tilt), Math.sin(tilt)), ln = Math.max(0.03, 0.75 * r), rt = 0.7 * rn;
    lid.add(blech, along(turned([[0, -0.012], [rn, -0.012], [rn, 0], [rt, ln], [rt + 0.002, ln + 0.002], [rt - 0.002, ln + 0.002], [rt - 0.003, ln - 0.008], [0, ln - 0.008]], 20), dir, new Vector3(0, top, 0)));
    // A tab at the front to lift the lid with a gloved thumb
    lid.add(blech, rounded(0.018, 0.002, 0.014, 0.0009, 0, h + 0.006, rs + 0.005));

    return t.group();
  },
});
