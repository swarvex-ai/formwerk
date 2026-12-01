import { BufferGeometry, CubicBezierCurve3, CylinderGeometry, Quaternion, SphereGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

/** Turns a part built upright about the y axis so its axis runs along `dir`, then moves its foot to `at` */
const along = (g: BufferGeometry, dir: Vector3, at: Vector3): BufferGeometry =>
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())).translate(at.x, at.y, at.z);

/** A round rod from a to b */
const rod = (a: Vector3, b: Vector3, r: number, segments = 10): BufferGeometry =>
  along(new CylinderGeometry(r, r, a.distanceTo(b), segments).translate(0, a.distanceTo(b) / 2, 0), b.clone().sub(a), a);

export const gramophone = defineAsset({
  id: "gramophone", category: "props",
  title: { de: "Grammofon", en: "Gramophone" },
  description: {
    de: "Ein Grammofon zum Aufziehen für Salons, Läden, Dachböden und Szenen aus der Zeit um 1910: ein Holzkasten mit Kurbel an der Seite, ein Plattenteller mit Schallplatte, ein Tonarm mit Schalldose und ein großer Trichter, glatt oder aus Blütenblättern. Der Plattenteller dreht sich als bewegliches Teil „turntable“, die Kurbel als „crank“.",
    en: "A wind-up gramophone for parlours, shops, attics and scenes from around 1910: a wooden case with a crank at the side, a turntable with a record, a tone arm with a sound box and a large horn, smooth or made of petals. The turntable spins as the movable part \"turntable\", the crank as \"crank\".",
  },
  params: {
    width: { type: "number", label: { de: "Kastenbreite", en: "Case width" }, min: 0.26, max: 0.45, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Breite und Tiefe des quadratischen Holzkastens; der Plattenteller füllt ihn fast aus: 0,28 m ein kleines Gerät für 10-Zoll-Platten, 0,34 m üblich, 0,42 m ein großes Salongerät.", en: "Width and depth of the square wooden case; the turntable almost fills it: 0.28 m a small machine for 10-inch records, 0.34 m usual, 0.42 m a large parlour machine." } },
    height: { type: "number", label: { de: "Kastenhöhe", en: "Case height" }, min: 0.1, max: 0.24, step: 0.01, default: 0.15, unit: "m",
      describe: { de: "Höhe des Holzkastens mit dem Federwerk: 0,1 m ein flacher Kasten, 0,15 m üblich, 0,22 m ein hoher Kasten mit Zierleisten.", en: "Height of the wooden case that holds the spring motor: 0.1 m a flat case, 0.15 m usual, 0.22 m a tall case with mouldings." } },
    length: { type: "number", label: { de: "Trichterlänge", en: "Horn length" }, min: 0.3, max: 0.7, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Länge des Trichters vom Halter hinten bis zur Öffnung: 0,3 m ein kurzer Trichter, 0,5 m üblich, 0,7 m ein langer Trichter, der weit über den Kasten ragt.", en: "Length of the horn from its holder at the back to the mouth: 0.3 m a short horn, 0.5 m usual, 0.7 m a long horn that reaches far beyond the case." } },
    bell: { type: "number", label: { de: "Trichteröffnung", en: "Horn mouth" }, min: 0.2, max: 0.6, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Durchmesser der Trichteröffnung: 0,22 m ein kleiner Trichter, 0,42 m üblich, 0,58 m ein großer Blütentrichter.", en: "Diameter of the horn's mouth: 0.22 m a small horn, 0.42 m usual, 0.58 m a large flower horn." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 0, max: 40, step: 1, default: 20, unit: "°",
      describe: { de: "Wie weit die Trichteröffnung nach oben zeigt: 0° geradeaus nach vorn, 20° üblich, 40° steil nach oben.", en: "How far the horn's mouth points upwards: 0° straight ahead, 20° usual, 40° steeply up." } },
    horn: { type: "choice", label: { de: "Trichter", en: "Horn" }, options: ["smooth", "petals"], labels: { smooth: { de: "Glatt", en: "Smooth" }, petals: { de: "Blüte", en: "Petals" } }, default: "smooth",
      describe: { de: "Glatt: ein runder Trichter aus einem Stück Blech; Blüte: ein Trichter aus acht gewölbten Blättern mit Kanten dazwischen, wie eine offene Blüte.", en: "Smooth: a round horn from one piece of sheet metal; petals: a horn of eight curved panels with ridges between them, like an open flower." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6e4a2e",
      describe: { de: "Farbe des Kastens: Nussbaum #6e4a2e, Eiche #9a7448, Mahagoni #6a2e22.", en: "Colour of the case: walnut #6e4a2e, oak #9a7448, mahogany #6a2e22." } },
    metal: { type: "color", label: { de: "Trichterfarbe", en: "Horn colour" }, default: "#b8913a",
      describe: { de: "Farbe von Trichter, Tonarm und Kurbel: Messing #b8913a, Kupfer #b06a40, grün lackiert #3f6b4a, schwarz lackiert #24201c.", en: "Colour of the horn, tone arm and crank: brass #b8913a, copper #b06a40, painted green #3f6b4a, painted black #24201c." } },
  },
  presets: {
    brass: { label: { de: "Messingtrichter", en: "Brass horn" }, values: { horn: "smooth", metal: "#b8913a" } },
    flower: { label: { de: "Blütentrichter", en: "Flower horn" }, values: { horn: "petals", bell: 0.56, length: 0.6, tilt: 28, metal: "#3f6b4a", wood: "#6a2e22" } },
    portable: { label: { de: "Kofferformat", en: "Small" }, values: { width: 0.28, height: 0.12, length: 0.32, bell: 0.24, tilt: 10, metal: "#24201c", wood: "#9a7448" } },
  },
  rig: {
    turntable: { label: { de: "Plattenteller", en: "Turntable" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 },
    crank: { label: { de: "Kurbel", en: "Crank" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 360 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    const holz = material("wood", p.wood, 2, 650);
    // Horn and arm are thin sheet and tube: light for their size
    const blech = material("metal", p.metal, 1, 1500);
    const platte = material("paint", "#1c1a18", 1, 1300);
    const W = p.width, H = p.height, rp = W / 2 - 0.025;
    // Case: a plinth, the box and a lid moulding
    const sockel = 0.018, deckel = 0.012;
    t.add(holz, rounded(W + 0.016, sockel, W + 0.016, 0.004, 0, sockel / 2));
    t.add(holz, rounded(W, H - sockel - deckel, W, 0.003, 0, (H + sockel - deckel) / 2));
    t.add(holz, rounded(W + 0.01, deckel, W + 0.01, 0.004, 0, H - deckel / 2));
    // Turntable: a platter with a record on it and a spindle, spinning about the vertical axis
    const tt = t.moving("turntable", 0, H, 0);
    const top = H + 0.022;
    tt.add(platte, turned([[0.001, H + 0.004], [rp * 0.96, H + 0.004], [rp, H + 0.008], [rp, H + 0.018], [rp * 0.97, top], [0.001, top]], 48));
    tt.add(platte, turned([[0.001, top], [0.004, top], [0.004, top + 0.012], [0.001, top + 0.014]], 10));
    // Arm post at the back right corner: the tone arm leaves it towards the record, the horn rises from its top
    const px = W * 0.36, pz = -W * 0.36, rr = 0.012;
    const rk = 0.026, yk = top + rk + 0.006, yb = yk + 0.05;
    t.add(blech, turned([[0.001, H], [0.024, H], [0.024, H + 0.006], [rr * 1.3, H + 0.012], [rr, H + 0.02], [rr, yb], [0.001, yb]], 16, px, 0, pz));
    t.add(blech, turned([[0.001, yb - 0.012], [0.019, yb - 0.012], [0.02, yb - 0.004], [0.017, yb + 0.006], [0.001, yb + 0.006]], 16, px, 0, pz));
    t.add(blech, new SphereGeometry(rr * 1.35, 12, 8).translate(px, yk, pz));
    // Tone arm: a tube to the outer grooves of the record, ending in the round sound box with its needle
    const ende = new Vector3(rp * 0.32, yk, rp * 0.66), fuss = new Vector3(px, yk, pz);
    const richtung = ende.clone().sub(fuss).normalize();
    t.add(blech, rod(fuss, ende.clone().addScaledVector(richtung, -0.006), rr * 0.6));
    t.add(blech, along(new CylinderGeometry(rk, rk, 0.012, 24).translate(0, 0.006, 0), richtung, ende.clone().addScaledVector(richtung, -0.006)));
    t.add(blech, rod(ende.clone().setY(top + 0.001), ende.clone().setY(yk - rk * 0.6), 0.0025, 6));
    // Horn: a sweep from the post's top along a curve that rises and turns forward to the mouth, which points along
    // `dir` (forward, tilted up); its radius flares from the tube's to the mouth's
    const a = (p.tilt * Math.PI) / 180, dir = new Vector3(0, Math.sin(a), Math.cos(a));
    const L = p.length, R = p.bell / 2, r0 = 0.016;
    const P0 = new Vector3(px, yb, pz);
    const P3 = new Vector3(0, yb + Math.max(L * Math.sin(a), R * Math.cos(a) - 0.02) + 0.04, pz + L * Math.cos(a));
    const span = P0.distanceTo(P3);
    const kurve = new CubicBezierCurve3(P0, P0.clone().add(new Vector3(0, span * 0.35, 0)), P3.clone().addScaledVector(dir, -span * 0.45), P3);
    const blaetter = p.horn === "petals" ? 8 : 0;
    // Frames along the curve: the tangent, and a side vector that stays horizontal
    const rahmen = (s: number) => {
      const tg = kurve.getTangentAt(s).normalize();
      const seite = new Vector3().crossVectors(tg, new Vector3(0, 1, 0));
      if (seite.lengthSq() < 1e-6) seite.set(1, 0, 0);
      seite.normalize();
      return { mitte: kurve.getPointAt(s), seite, oben: new Vector3().crossVectors(seite, tg).normalize() };
    };
    const radius = (s: number, w: number) => {
      const r = r0 + (R - r0) * Math.pow(s, 3.2);
      // Petals bulge between the ridges, more towards the mouth
      return blaetter ? r * (1 - 0.1 * Math.pow(s, 1.5) * Math.abs(Math.cos((blaetter * w) / 2))) : r;
    };
    const wand = (innen: number) => grid(blaetter ? 72 : 48, 40, (u, v) => {
      const { mitte, seite, oben } = rahmen(v), w = u * Math.PI * 2, r = radius(v, w) - innen;
      return mitte.clone().addScaledVector(seite, r * Math.cos(w)).addScaledVector(oben, r * Math.sin(w));
    }, (q) => {
      const n = q.clone().sub(rahmen(0.5).mitte);
      return innen ? n.negate() : n;
    });
    t.add(blech, wand(0));
    t.add(blech, wand(0.0015));
    // A rolled rim around the mouth, following the petals
    const m = rahmen(1), kante = (w: number) => m.mitte.clone().addScaledVector(m.seite, radius(1, w) * Math.cos(w)).addScaledVector(m.oben, radius(1, w) * Math.sin(w));
    const tm = kurve.getTangentAt(1).normalize();
    t.add(blech, grid(blaetter ? 72 : 48, 6, (u, v) => {
      const w = u * Math.PI * 2, f = v * Math.PI * 2, c = kante(w), e = c.clone().sub(m.mitte).normalize();
      return c.addScaledVector(e, 0.004 * Math.cos(f)).addScaledVector(tm, 0.004 * Math.sin(f));
    }, (q) => q.clone().sub(kante(Math.PI))));
    // Crank on the right side: a shaft, an arm and a turned handle, turning about the shaft
    const ch = H * 0.5, arm = H * 0.3;
    const kurbel = t.moving("crank", W / 2, ch, 0);
    kurbel.add(blech, rod(new Vector3(W / 2, ch, 0), new Vector3(W / 2 + 0.03, ch, 0), 0.005, 8));
    kurbel.add(blech, rod(new Vector3(W / 2 + 0.03, ch, 0), new Vector3(W / 2 + 0.03, ch + arm, 0), 0.004, 8));
    kurbel.add(blech, along(turned([[0.001, 0], [0.008, 0.002], [0.009, 0.014], [0.007, 0.03], [0.001, 0.032]], 12), new Vector3(1, 0, 0), new Vector3(W / 2 + 0.03, ch + arm, 0)));
    return t.group();
  },
});
