import { CylinderGeometry, ExtrudeGeometry, Shape, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// The barrel rises up to 15° and dips 5° about its trunnions
const HOCH = 15, TIEF = 5;

export const cannon = defineAsset({
  id: "cannon", category: "props",
  title: { de: "Kanone", en: "Cannon" },
  description: {
    de: "Eine alte Vorderlader-Kanone für Schiffsdecks, Festungen und Piratenbuchten: ein gegossenes Rohr mit Verstärkungsringen und Traubenknopf, auf Schildzapfen in einer Holzlafette, entweder eine niedrige Schiffslafette auf vier Blockrädern oder eine Feldlafette mit zwei Speichenrädern und langem Schwanz; das Rohr hebt sich als bewegliches Teil „barrel“; daneben wahlweise ein Stapel Kugeln.",
    en: "An old muzzle-loading cannon for ship decks, forts and pirate coves: a cast barrel with reinforce rings and a cascabel knob, on trunnions in a wooden carriage, either a low ship's carriage on four solid trucks or a field carriage with two spoked wheels and a long trail; the barrel lifts as the movable part \"barrel\"; optionally a pile of shot beside it.",
  },
  params: {
    length: { type: "number", label: { de: "Rohrlänge", en: "Barrel length" }, min: 1.2, max: 3, step: 0.01, default: 2, unit: "m",
      describe: { de: "Länge des Rohrs ohne Traubenknopf: 1,2 m eine kurze Karronade, 2 m eine übliche Schiffskanone, 2,8 m ein langes Rohr auf einem Linienschiff.", en: "Length of the barrel without the cascabel: 1.2 m a short carronade, 2 m a usual ship's gun, 2.8 m a long gun on a ship of the line." } },
    bore: { type: "number", label: { de: "Kaliber", en: "Bore" }, min: 0.06, max: 0.18, step: 0.005, default: 0.11, unit: "m",
      describe: { de: "Durchmesser der Bohrung; das Rohr wird mit ihm dicker und die Lafette größer: 0,06 m ein leichtes Drehbassen-Kaliber, 0,11 m ein 12-Pfünder, 0,16 m ein schwerer 32-Pfünder.", en: "Diameter of the bore; the barrel grows thicker and the carriage larger with it: 0.06 m a light swivel gun, 0.11 m a 12-pounder, 0.16 m a heavy 32-pounder." } },
    carriage: { type: "choice", label: { de: "Lafette", en: "Carriage" }, options: ["truck", "field"], default: "truck",
      labels: { truck: { de: "Schiffslafette", en: "Ship's carriage" }, field: { de: "Feldlafette", en: "Field carriage" } },
      describe: { de: "Schiffslafette: zwei gestufte Wangen auf zwei Achsen mit vier kleinen Blockrädern, niedrig für ein Deck; Feldlafette: zwei lange Wangen, die hinten als Schwanz auf dem Boden liegen, mit zwei großen Speichenrädern.", en: "Ship's carriage: two stepped cheeks on two axletrees with four small solid trucks, low for a deck; field carriage: two long cheeks whose trail rests on the ground behind, with two large spoked wheels." } },
    cast: { type: "choice", label: { de: "Guss", en: "Cast" }, options: ["iron", "bronze"], default: "iron",
      labels: { iron: { de: "Eisen", en: "Iron" }, bronze: { de: "Bronze", en: "Bronze" } },
      describe: { de: "Eisen: ein dunkles Gusseisenrohr mit etwas Rost, wie auf den meisten Schiffen; Bronze: ein goldbraunes Bronzerohr, wie bei Festungen und Paradegeschützen.", en: "Iron: a dark cast-iron barrel with some rust, as on most ships; bronze: a golden-brown bronze barrel, as in forts and on ceremonial guns." } },
    shot: { type: "integer", label: { de: "Kugeln", en: "Shot" }, min: 0, max: 10, default: 4,
      describe: { de: "Wie viele Kanonenkugeln als Pyramide neben der Lafette liegen: 0 keine, 4 eine kleine Pyramide, 10 drei Lagen.", en: "How many cannonballs lie in a pyramid beside the carriage: 0 none, 4 a small pyramid, 10 three layers." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6e4a2e",
      describe: { de: "Farbe der Lafette und der Räder: #6e4a2e geöltes Eichenholz, #8a2f24 rot gestrichen wie auf Kriegsschiffen, #4a5a3a olivgrün wie im Feld.", en: "Colour of the carriage and the wheels: #6e4a2e oiled oak, #8a2f24 painted red as on warships, #4a5a3a olive green as in the field." } },
  },
  presets: {
    deck: { label: { de: "Schiffsdeck", en: "Ship's deck" }, values: { carriage: "truck", wood: "#8a2f24", shot: 4 } },
    fort: { label: { de: "Festung", en: "Fort" }, values: { carriage: "field", cast: "bronze", length: 2.4, bore: 0.12, shot: 10 } },
    carronade: { label: { de: "Karronade", en: "Carronade" }, values: { carriage: "truck", length: 1.3, bore: 0.15, shot: 0 } },
    "field-gun": { label: { de: "Feldgeschütz", en: "Field gun" }, values: { carriage: "field", length: 1.8, bore: 0.09, wood: "#4a5a3a", shot: 0 } },
  },
  rig: { barrel: { label: { de: "Rohr", en: "Barrel" }, type: "rotate", axis: [-1, 0, 0], min: -TIEF, max: HOCH } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 3 },
  build(p) {
    const t = new Parts();
    const holz = material("wood", p.wood, 1, 750), eisen = material("iron", "#2c2d30", 1, 7000, { rust: 0.2 });
    // The barrel is cast solid but for its bore
    const guss = p.cast === "bronze" ? material("metal", "#9a7436", 1, 7800) : material("iron", "#26272a", 1, 7000, { rust: 0.08 });
    const c = p.bore, L = p.length, feld = p.carriage === "field";
    // Barrel radii: the breech three and a bit calibres across, the chase thinning to the muzzle neck, a swell at the lip
    const Rb = 1.6 * c, rz = 0.5 * c;
    const rohrR = (u: number) => (u < 0.36 * L ? Rb * (1 - 0.07 * (u / (0.36 * L))) : u < 0.52 * L ? Rb * 0.88 : Rb * 0.82 - (Rb * 0.82 - 0.95 * c) * ((u - 0.52 * L) / (0.48 * L)));

    // Carriage: the trunnion axis lies at height H above zt; two cheeks of thickness ct stand gi either side of the middle
    const gi = Rb + 0.06 * c + 0.015, ct = 0.05 + 0.35 * c, xa = gi + ct;
    const rt = 0.1 + 0.9 * c, rw = Math.min(0.75, 0.42 + 1.2 * c);
    const H = feld ? rw + 0.1 + 0.5 * Rb : 2 * rt + 0.75 * Rb;
    const zb = 0.42 * L; // the breech lies zb behind the trunnions
    // The trunnions sit forward of the middle, so the gun stands roughly centred on its trucks, or its wheels and trail
    const zt = feld ? 0.45 + 0.2 * L : 0.4 * L - 0.1;

    // The cheek's side profile [z, y], extruded across x from x0 to x0 + ct
    const wange = (pts: [number, number][], x0: number) => {
      const s = new Shape();
      pts.forEach(([z, y], k) => (k ? s.lineTo(z, y) : s.moveTo(z, y)));
      return new ExtrudeGeometry(s, { depth: ct, bevelEnabled: false, curveSegments: 6 }).rotateY(-Math.PI / 2).translate(x0 + ct, 0, 0);
    };
    // The trunnion seat: a half circle cut down into the cheek top, front to back
    const sitz = (y: number): [number, number][] => Array.from({ length: 9 }, (_, k) => {
      const w = (k / 8) * Math.PI;
      return [zt + (rz + 0.004) * Math.cos(w), y - (rz + 0.004) * Math.sin(w)];
    });
    let oben: (z: number) => number; // the cheek top at z, for the bed under the breech
    let zr: number;
    if (!feld) {
      // Ship's carriage: the front axletree under the trunnions, the rear one under the breech, at least two trucks apart
      const ah = 0.6 * rt, zf = zt + rt + 0.04;
      const za = Math.min(zt - zb + 0.1 + rt, zt - 2 * rt - 0.1);
      zr = za - rt - 0.04;
      const ybody = rt + ah / 2;
      // Three steps from the trunnion down to the rear, the last at 45 % of the cheek's height
      const z0 = zt - rz - 0.06, yr = ybody + 0.45 * (H - ybody);
      const d = (z0 - zr) / 3, stufen: [number, number][] = [];
      for (let k = 0; k < 3; k++) stufen.push([z0 - k * d, H - ((H - yr) * k) / 3], [z0 - k * d, H - ((H - yr) * (k + 1)) / 3]);
      oben = (z: number) => (z > z0 ? H : H - ((H - yr) * Math.min(3, Math.floor((z0 - z) / d) + 1)) / 3);
      // Steps run back from the trunnion, then down the rear end and forward along the bottom, arched between the axletrees
      const profil: [number, number][] = [
        [zf, ybody], [zf, H - 0.04], [zf - 0.04, H], ...sitz(H), ...stufen, [zr, yr], [zr, ybody],
        [za + rt * 0.5, ybody], [za + rt * 0.7, ybody + 0.035], [zt - rt * 0.7, ybody + 0.035], [zt - rt * 0.5, ybody],
      ];
      for (const s of [-1, 1]) t.add(holz, wange(profil, s < 0 ? -xa : gi));
      // Axletrees across under both cheeks, iron axle arms through four solid trucks with linchpins
      const tw = 0.06 + 0.4 * c, xr = xa + 0.012 + tw / 2;
      for (const z of [zt, za]) {
        t.add(holz, rounded(2 * xa + 0.02, ah, 1.2 * ah, 0.008, 0, rt, z));
        t.add(eisen, new CylinderGeometry(0.035 * (1 + c * 3), 0.035 * (1 + c * 3), 2 * (xr + tw / 2 + 0.03), 10).rotateZ(Math.PI / 2).translate(0, rt, z));
        for (const s of [-1, 1]) {
          t.add(holz, new CylinderGeometry(rt, rt, tw, 22).rotateZ(Math.PI / 2).translate(s * xr, rt, z));
          t.add(eisen, new CylinderGeometry(0.008, 0.008, 0.09, 6).translate(s * (xr + tw / 2 + 0.018), rt, z));
        }
      }
      // A transom across the front between the cheeks
      t.add(holz, rounded(2 * gi, 0.6 * (H - ybody), 0.1, 0.008, 0, ybody + 0.3 * (H - ybody), zf - 0.07));
    } else {
      // Field carriage: the cheeks run from in front of the axle down to the trail end lying on the ground
      const ya = rw, za = zt - 0.08, T = 1.1 + 0.4 * L, zf = zt + 0.18, hc = 0.2 + c;
      zr = zt - T;
      const z0 = zt - rz - 0.06, yT = 0.14;
      const neigung = (H - yT) / (z0 - zr);
      oben = (z: number) => (z > z0 ? H : yT + (z - zr) * neigung);
      const profil: [number, number][] = [
        [zf, H - hc], [zf, H - 0.04], [zf - 0.04, H], ...sitz(H), [z0, H], [zr + 0.08, yT], [zr, yT - 0.06], [zr, 0], [zr + 0.3, 0],
      ];
      // The bottom line climbs from the trail end to the front at the cheek's depth below the top
      profil.push([z0 - 0.15, H - hc - 0.05], [zt, H - hc]);
      for (const s of [-1, 1]) t.add(holz, wange(profil, s < 0 ? -xa : gi));
      // Transoms between the cheeks: at the front, in the middle and at the trail, with an iron trail plate and eye
      t.add(holz, rounded(2 * gi, 0.7 * hc, 0.1, 0.008, 0, H - 0.55 * hc, zf - 0.07));
      const zm = zr + 0.45 * (z0 - zr);
      t.add(holz, rounded(2 * gi, 0.12, 0.1, 0.008, 0, oben(zm) - 0.1, zm));
      t.add(holz, rounded(2 * gi, 0.1, 0.18, 0.008, 0, 0.07, zr + 0.14));
      t.add(eisen, rounded(2 * xa, 0.012, 0.2, 0.004, 0, 0.006, zr + 0.12));
      t.add(eisen, new TorusGeometry(0.045, 0.012, 6, 14).rotateY(Math.PI / 2).translate(0, 0.16, zr + 0.06));
      // Two spoked wheels on an iron axle: tyre, felloe, 12 spokes, a turned hub with iron bands
      const spur = xa + 0.1, fi = rw - 0.014 - Math.max(0.05, rw * 0.12);
      const ring = (a: number, b: number, w: number, x: number) => turned([[a, -w / 2], [b, -w / 2], [b, w / 2], [a, w / 2], [a, -w / 2]], 40).rotateZ(Math.PI / 2).translate(x, ya, za);
      t.add(eisen, new CylinderGeometry(0.035, 0.035, 2 * spur + 0.16, 10).rotateZ(Math.PI / 2).translate(0, ya, za));
      t.add(holz, rounded(2 * xa + 0.04, 0.1, 0.12, 0.008, 0, ya, za));
      for (const s of [-1, 1]) {
        const x = s * spur;
        t.add(eisen, ring(rw - 0.014, rw, 0.07, x));
        t.add(holz, ring(fi, rw - 0.014, 0.065, x));
        const lang = fi - 0.06 + 0.01;
        for (let k = 0; k < 12; k++) t.add(holz, turned([[0, 0], [0.024, 0], [0.02, lang * 0.3], [0.015, lang], [0, lang]], 8, 0, 0.06).rotateX((k * Math.PI * 2) / 12).translate(x, ya, za));
        t.add(holz, turned([[0, -0.1], [0.05, -0.1], [0.068, -0.05], [0.075, 0], [0.068, 0.05], [0.05, 0.1], [0, 0.1]], 16).rotateZ(Math.PI / 2).translate(x, ya, za));
        for (const o of [-0.07, 0.07]) t.add(eisen, ring(0.06, 0.078, 0.014, x + o));
      }
    }
    // Iron cap squares over the trunnions, and a breeching ring on an eye bolt at each cheek's outside
    for (const s of [-1, 1]) {
      t.add(eisen, new TorusGeometry(rz + 0.016, 0.012, 6, 12, Math.PI).rotateY(Math.PI / 2).translate(s * (gi + ct / 2), H, zt));
      // The breeching ring hangs from an eye bolt driven into the cheek
      const yb = oben(zt - 0.35) - 0.08, rb = 0.03 + 0.1 * c;
      t.add(eisen, new TorusGeometry(rb, 0.008, 6, 12).rotateY(Math.PI / 2).translate(s * (xa + 0.012), yb, zt - 0.35));
      t.add(eisen, new CylinderGeometry(0.009, 0.009, 0.026, 8).rotateZ(Math.PI / 2).translate(s * (xa + 0.008), yb + rb, zt - 0.35));
    }
    // A bed across between the cheeks under the breech and a wedge (quoin) on it that holds the barrel up
    const zq = zt - zb + 0.12 * L, unter = H - rohrR(0.12 * L) - 0.004;
    const bt = Math.min(oben(zq), unter - 0.02);
    t.add(holz, rounded(2 * gi, 0.05, 0.3, 0.006, 0, bt - 0.025, zq));
    if (unter - bt > 0.015) {
      const s = new Shape(), lq = 0.28, hq = unter - bt;
      s.moveTo(-lq / 2, 0); s.lineTo(lq / 2, 0); s.lineTo(lq / 2, hq * 0.55); s.lineTo(-lq / 2, hq); s.lineTo(-lq / 2, 0);
      const wq = 1.2 * Rb;
      t.add(holz, new ExtrudeGeometry(s, { depth: wq, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(wq / 2, bt, zq));
      t.add(holz, new CylinderGeometry(0.012, 0.012, 0.08, 8).rotateX(Math.PI / 2).translate(0, bt + hq * 0.5, zq - lq / 2 - 0.035));
    }

    // The barrel along +z: cascabel knob, breech with a base ring, reinforces stepped by rings, chase, swelled muzzle
    const ringe: [number, number][] = [];
    const stufe = (u: number, r0: number, r1: number) => ringe.push([r0, u - 0.02 * L], [r0 + 0.08 * c, u - 0.02 * L], [r0 + 0.08 * c, u], [r1, u + 0.01 * L]);
    const profil: [number, number][] = [
      [0.001, -1.05 * c], [0.3 * c, -1.02 * c], [0.45 * c, -0.88 * c], [0.45 * c, -0.66 * c], [0.24 * c, -0.48 * c], [0.24 * c, -0.32 * c],
      [0.9 * c, -0.2 * c], [Rb * 0.96, -0.06 * c], [Rb, 0], [Rb + 0.07 * c, 0], [Rb + 0.07 * c, 0.14 * c], [Rb, 0.18 * c],
    ];
    stufe(0.36 * L, rohrR(0.36 * L - 0.02 * L), Rb * 0.88);
    stufe(0.52 * L, Rb * 0.88, Rb * 0.82);
    profil.push(...ringe, [0.95 * c, L - 0.4 * c], [1.02 * c, L - 0.3 * c], [1.2 * c, L - 0.12 * c], [1.2 * c, L], [0.5 * c, L], [0.5 * c, L - 2.5 * c], [0.001, L - 2.5 * c]);
    const rohr = t.moving("barrel", 0, H, zt, { min: -TIEF, max: hoechste() });
    rohr.add(guss, turned(profil, 28).rotateX(Math.PI / 2).translate(0, H, zt - zb));
    // Trunnions with their rimbases, out through the cheeks
    for (const s of [-1, 1]) {
      const lz = xa + 0.01, rr = rohrR(zb) * 0.8;
      rohr.add(guss, new CylinderGeometry(rz, rz, lz - rr, 16).rotateZ(Math.PI / 2).translate(s * (rr + lz) / 2, H, zt));
      rohr.add(guss, new CylinderGeometry(rz * 1.35, rz * 1.35, gi - rr + 0.004, 16).rotateZ(Math.PI / 2).translate(s * (rr + gi - 0.006) / 2, H, zt));
    }

    // Shot: the largest pyramid the count allows (1, 4 or 10 balls in layers of 6, 3 and 1), the rest in a row in front
    if (p.shot > 0) {
      const rs = 0.47 * c, x0 = (feld ? xa + 0.2 : xa + 0.07 + 0.4 * c) + rs + 0.1, z0 = zr + 0.15 + rs;
      const n = p.shot >= 10 ? 3 : p.shot >= 4 ? 2 : 1, kugeln: [number, number, number][] = [];
      for (let k = 0; k < n; k++) {
        const m = n - k, y = rs + k * 2 * rs * Math.sqrt(2 / 3), dz = (k * rs) / Math.sqrt(3);
        for (let i = 0; i < m; i++) for (let j = 0; j < m - i; j++) kugeln.push([x0 + 2 * rs * (j + i * 0.5) + k * rs, y, z0 + i * rs * Math.sqrt(3) + dz]);
      }
      const voll = kugeln.length;
      for (let i = voll; i < p.shot; i++) kugeln.push([x0 + 2.1 * rs * (i - voll), rs, z0 + n * 2 * rs + 0.04]);
      for (const [x, y, z] of kugeln) t.add(eisen, new SphereGeometry(rs, 12, 8).translate(x, y, z));
    }
    return t.group();

    // The highest elevation at which the cascabel still clears the floor by 3 cm
    function hoechste() {
      let a = HOCH;
      while (a > 0) {
        const w = (a * Math.PI) / 180, tief = H - (zb + 1.05 * c) * Math.sin(w) - Rb * Math.cos(w);
        if (tief > 0.03) break;
        a -= 1;
      }
      return a;
    }
  },
});
