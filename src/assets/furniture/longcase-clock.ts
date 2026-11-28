import { CylinderGeometry, ExtrudeGeometry, Path, Shape, TorusGeometry } from "three";
import { material, grained } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const longcaseClock = defineAsset({
  id: "longcase-clock", category: "furniture",
  title: { de: "Standuhr", en: "Longcase clock" },
  description: { de: "Eine hölzerne Standuhr mit Haube, Zifferblatt und Zeigern; die Uhrzeit steht auf dem Zifferblatt, hinter dem Fenster der Kastentür schwingt ein Pendel.", en: "A wooden longcase clock with hood, dial and hands; the time shows on the dial, and behind the window in the trunk door a pendulum swings." },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.8, max: 2.4, step: 0.01, default: 2.1, unit: "m",
      describe: { de: "Höhe bis zur Oberkante der Hauben-Kranzleiste ohne den Aufsatz: 1,8 m eine kleine Fluruhr, 2,1 m üblich, 2,4 m eine hohe Standuhr.", en: "Height to the top of the hood cornice without the crest: 1.8 m a small hall clock, 2.1 m usual, 2.4 m a tall longcase clock." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite von Sockel und Haube: 0,4 m schmal, 0,5 m üblich, 0,6 m breit.", en: "Width of base and hood: 0.4 m narrow, 0.5 m usual, 0.6 m wide." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.22, max: 0.35, step: 0.01, default: 0.27, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,22 m flach, 0,27 m üblich, 0,35 m tief.", en: "Depth from front to back: 0.22 m shallow, 0.27 m usual, 0.35 m deep." } },
    waist: { type: "number", label: { de: "Kastenbreite", en: "Trunk width" }, min: 0.6, max: 0.9, step: 0.01, default: 0.74,
      describe: { de: "Breite des Kastens als Anteil der Uhrbreite: 0,6 schmal, 0,74 üblich, 0,9 breit.", en: "Trunk width as a share of the clock width: 0.6 narrow, 0.74 usual, 0.9 wide." } },
    window: { type: "choice", label: { de: "Fenster", en: "Window" }, options: ["none", "lenticle", "long"], labels: { none: { de: "keines", en: "None" }, lenticle: { de: "Bullauge", en: "Lenticle" }, long: { de: "lang", en: "Long" } }, default: "lenticle",
      describe: { de: "Das Fenster in der Kastentür: keines, ein rundes Bullauge vor dem Pendel oder ein langes Fenster, das das ganze Pendel zeigt.", en: "The window in the trunk door: none, a round lenticle in front of the bob, or a long window showing the whole pendulum." } },
    crest: { type: "choice", label: { de: "Aufsatz", en: "Crest" }, options: ["flat", "finials", "pediment"], labels: { flat: { de: "flach", en: "Flat" }, finials: { de: "Knäufe", en: "Finials" }, pediment: { de: "Giebel", en: "Pediment" } }, default: "finials",
      describe: { de: "Der Aufsatz auf der Haube: flach, drei Knäufe oder ein Dreiecksgiebel.", en: "The crest on the hood: flat, three finials or a pediment." } },
    time: { type: "number", label: { de: "Zeit", en: "Time" }, min: 0, max: 12, step: 0.05, default: 10.15,
      describe: { de: "Die Zeit, die die Zeiger zeigen, in Stunden: 10,15 zeigt etwa zehn nach zehn, 3 stellt den Stundenzeiger auf drei.", en: "The time the hands show, in hours: 10.15 shows about ten past ten, 3 puts the hour hand at three." } },
    color: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5c3a22",
      describe: { de: "Farbe des Holzes: #5c3a22 Mahagoni, #8a6440 Eiche, #3a2a1e Nussbaum.", en: "Colour of the wood: #5c3a22 mahogany, #8a6440 oak, #3a2a1e walnut." } },
  },
  presets: {
    grandfather: { label: { de: "Großvateruhr", en: "Grandfather clock" }, values: { height: 2.2, width: 0.52, crest: "finials", window: "lenticle", color: "#5c3a22" } },
    hall: { label: { de: "Dielenuhr", en: "Hall clock" }, values: { height: 1.9, width: 0.44, depth: 0.24, waist: 0.82, crest: "pediment", window: "long", color: "#8a6440" } },
    country: { label: { de: "Bauernuhr", en: "Country clock" }, values: { height: 2.0, waist: 0.68, crest: "flat", window: "none", color: "#3a2a1e" } },
  },
  rig: { pendulum: { label: { de: "Pendel", en: "Pendulum" }, type: "rotate", axis: [0, 0, 1], min: -6, max: 6 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.color, 1, 300, { grain: "part" }), blatt = material("paint", "#efe6cf"), stahl = material("metal", "#23262c"), messing = material("metal", "#b08a3e"), t = new Parts();
    const H = p.height, W = p.width, D = p.depth;
    const baseH = 0.22 * H, hoodH = 0.28 * H, hoodY = H - hoodH;
    const Wt = W * p.waist, Dt = D - 0.05, zt = -0.025, ft = 0.02;
    const bobY = baseH + 0.16, rb = Math.min(0.075, Wt / 2 - 0.06);

    // 1. Base: foot, body, cap
    t.add(holz, grained(rounded(W + 0.03, 0.07, D + 0.03, 0.006, 0, 0.035, 0, 2), "x"));
    t.add(holz, rounded(W, baseH - 0.1, D, 0.004, 0, 0.07 + (baseH - 0.1) / 2, 0, 2));
    t.add(holz, grained(rounded(W + 0.02, 0.03, D + 0.02, 0.008, 0, baseH - 0.015, 0, 2), "x"));

    // 2. Trunk: back panel and two sides
    const trunkH = hoodY - baseH;
    t.add(holz, rounded(Wt, trunkH, ft, 0.002, 0, baseH + trunkH / 2, zt - Dt / 2 + ft / 2, 2));
    for (const s of [-1, 1]) t.add(holz, rounded(ft, trunkH, Dt - ft, 0.002, s * (Wt / 2 - ft / 2), baseH + trunkH / 2, zt + ft / 2, 2));

    // 3. Door with a window hole, flush at the front of the trunk
    const door = new Shape();
    door.moveTo(-Wt / 2 + ft, baseH);
    door.lineTo(Wt / 2 - ft, baseH);
    door.lineTo(Wt / 2 - ft, hoodY);
    door.lineTo(-Wt / 2 + ft, hoodY);
    if (p.window !== "none") {
      const hole = new Path();
      if (p.window === "lenticle") hole.absarc(0, bobY, rb + 0.025, 0, 2 * Math.PI, true);
      else {
        const hw = Wt / 2 - ft - 0.04;
        hole.moveTo(-hw, bobY - rb - 0.04);
        hole.lineTo(hw, bobY - rb - 0.04);
        hole.lineTo(hw, baseH + 0.75 * trunkH);
        hole.lineTo(-hw, baseH + 0.75 * trunkH);
        hole.lineTo(-hw, bobY - rb - 0.04);
      }
      door.holes.push(hole);
    }
    const doorGeo = new ExtrudeGeometry(door, { depth: ft, bevelEnabled: false, curveSegments: 24 });
    doorGeo.translate(0, 0, zt + Dt / 2 - ft);
    t.add(holz, doorGeo);

    // 4. Waist moulding
    t.add(holz, grained(rounded(W + 0.02, 0.03, D + 0.02, 0.008, 0, hoodY + 0.015, 0, 2), "x"));

    // 5. Hood: box, dial, bezel, marks, hands, boss, columns, cornice
    const hoodTop = H - 0.04;
    const dy = (hoodY + 0.03 + hoodTop) / 2;
    t.add(holz, rounded(W - 0.04, hoodTop - hoodY - 0.03, D - 0.03, 0.004, 0, dy, -0.015, 2));

    const R = Math.min(0.36 * W, 0.36 * hoodH);
    const dz = D / 2 - 0.027;
    t.add(blatt, new CylinderGeometry(R, R, 0.004, 40).rotateX(Math.PI / 2).translate(0, dy, dz));
    t.add(stahl, new TorusGeometry(R, 0.008, 6, 40).translate(0, dy, dz + 0.002));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 2 * Math.PI, len = i % 3 ? 0.025 : 0.045;
      t.add(stahl, rounded(0.008, len, 0.002, 0.0005, 0, R - 0.02 - len / 2, 0, 1).rotateZ(-a).translate(0, dy, dz + 0.003));
    }
    t.add(stahl, rounded(0.014, 0.55 * R, 0.002, 0.0005, 0, 0.55 * R / 2 - 0.02, 0, 1).rotateZ(-((p.time % 12) / 12) * 2 * Math.PI).translate(0, dy, dz + 0.005));
    t.add(stahl, rounded(0.009, 0.82 * R, 0.002, 0.0005, 0, 0.82 * R / 2 - 0.02, 0, 1).rotateZ(-(p.time % 1) * 2 * Math.PI).translate(0, dy, dz + 0.005));
    t.add(stahl, new CylinderGeometry(0.01, 0.01, 0.008, 12).rotateX(Math.PI / 2).translate(0, dy, dz + 0.007));

    const c = hoodTop - hoodY - 0.03;
    for (const s of [-1, 1]) t.add(holz, grained(turned([[0, 0], [0.024, 0], [0.024, 0.02], [0.016, 0.03], [0.016, c - 0.05], [0.024, c - 0.04], [0.024, c], [0, c]], 12, s * (W / 2 - 0.035), hoodY + 0.03, D / 2 - 0.035), "y"));

    t.add(holz, grained(rounded(W + 0.05, 0.04, D + 0.04, 0.008, 0, hoodTop + 0.02, 0, 2), "x"));

    // 6. Crest above the cornice
    if (p.crest === "finials") {
      for (const [e, h] of [[-1, 0.12], [0, 0.16], [1, 0.12]]) {
        t.add(holz, grained(turned([[0, 0], [0.03, 0], [0.03, 0.02], [0.012, 0.035], [0.03, 0.065], [0.012, h - 0.02], [0.006, h - 0.01], [0, h]], 14, e * (W / 2 - 0.035), H, 0), "y"));
      }
    } else if (p.crest === "pediment") {
      const hw = W / 2 + 0.02, ch = 0.22 * W;
      const giebel = new Shape();
      giebel.moveTo(-hw, 0);
      giebel.lineTo(hw, 0);
      giebel.lineTo(0, ch);
      giebel.lineTo(-hw, 0);
      const giebelGeo = new ExtrudeGeometry(giebel, { depth: D - 0.01, bevelEnabled: false, curveSegments: 24 });
      giebelGeo.translate(0, H, -(D - 0.01) / 2);
      t.add(holz, grained(giebelGeo, "x"));
    }

    // 7. Pendulum: a moving part behind the door, brass
    const pivotY = hoodY + 0.1, L = pivotY - bobY, zp = zt + Dt / 2 - ft - 0.015;
    const reach = Math.max(0.5, (Math.asin(Math.min(1, (Wt / 2 - ft - rb - 0.01) / L)) * 180) / Math.PI);
    const pend = t.moving("pendulum", 0, pivotY, zp, { min: -Math.min(6, reach), max: Math.min(6, reach) });
    pend.add(messing, new CylinderGeometry(0.004, 0.004, L, 6).translate(0, (pivotY + bobY) / 2, zp));
    pend.add(messing, new CylinderGeometry(rb, rb, 0.012, 32).rotateX(Math.PI / 2).translate(0, bobY, zp));

    return t.group();
  },
});
