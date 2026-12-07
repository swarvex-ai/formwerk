import { BoxGeometry, CylinderGeometry, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const safe = defineAsset({
  id: "safe", category: "props",
  title: { de: "Tresor", en: "Safe" },
  description: {
    de: "Ein Tresor aus dickem Stahl für Bank, Büro, Hotelzimmer oder Wildwest-Saloon: ein Kasten mit abgerundeten Kanten auf einem Sockel oder auf Kugelfüßen, die schwere Tür mit Zahlenschloss oder Tastenfeld und einem Drehgriff. Die Tür öffnet sich als bewegliches Teil \"door\" und zeigt die dicke Türkante, das helle Innenfutter und Fachböden.",
    en: "A safe of thick steel for a bank, an office, a hotel room or a western saloon: a box with rounded edges on a plinth or on ball feet, the heavy door with a combination dial or a keypad and a turning handle. The door opens as the movable part \"door\" and shows its thick edge, the light lining and shelves.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.35, max: 1, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite außen: 0,35 m ein Hotelsafe, 0,6 m ein Bürotresor, 1 m ein großer Banktresor.", en: "Outer width: 0.35 m a hotel safe, 0.6 m an office safe, 1 m a large bank safe." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 1.8, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Höhe bis zur Oberkante, mit Sockel oder Füßen: 0,3 m ein Hotelsafe im Schrank, 0,9 m ein Bürotresor, 1,8 m ein Waffen- oder Banktresor.", en: "Height to the top, plinth or feet included: 0.3 m a hotel safe in a wardrobe, 0.9 m an office safe, 1.8 m a gun or bank safe." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.35, max: 0.8, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten ohne Tür: 0,35 m ein Hotelsafe, 0,55 m üblich, 0,8 m ein Banktresor.", en: "Depth from front to back without the door: 0.35 m a hotel safe, 0.55 m usual, 0.8 m a bank safe." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["plinth", "feet"],
      labels: { plinth: { de: "Sockel", en: "Plinth" }, feet: { de: "Kugelfüße", en: "Ball feet" } }, default: "plinth",
      describe: { de: "Ein zurückgesetzter Stahlsockel, 6 cm hoch, wie bei heutigen Tresoren, oder vier Kugelfüße aus Messing, 8 cm hoch, wie bei alten Geldschränken.", en: "A recessed steel plinth 6 cm tall, as on modern safes, or four brass ball feet 8 cm tall, as on old strongboxes." } },
    lock: { type: "choice", label: { de: "Schloss", en: "Lock" }, options: ["dial", "keypad"],
      labels: { dial: { de: "Zahlenschloss", en: "Combination dial" }, keypad: { de: "Tastenfeld", en: "Keypad" } }, default: "dial",
      describe: { de: "Ein rundes Zahlenschloss mit Ziffernring und Knauf oder ein elektronisches Tastenfeld mit zwölf Tasten, wie bei Hotel- und Bürosafes.", en: "A round combination dial with a ring of marks and a knob, or an electronic keypad with twelve keys, as on hotel and office safes." } },
    handle: { type: "choice", label: { de: "Griff", en: "Handle" }, options: ["wheel", "lever"],
      labels: { wheel: { de: "Drehkreuz", en: "Spoked wheel" }, lever: { de: "Hebel", en: "Lever" } }, default: "wheel",
      describe: { de: "Ein Drehkreuz mit drei Speichen und Kugelenden, das die Riegel zieht, oder ein waagerechter Hebelgriff.", en: "A spoked wheel with three spokes and ball ends that draws the bolts, or a level lever handle." } },
    shelves: { type: "integer", label: { de: "Fachböden", en: "Shelves" }, min: 0, max: 3, default: 1,
      describe: { de: "Fachböden im Innern, gleichmäßig verteilt: 1 in einem Bürotresor, 0 in einem Hotelsafe, 3 in einem hohen Tresor für Akten.", en: "Shelves inside, evenly spaced: 1 in an office safe, 0 in a hotel safe, 3 in a tall safe for files." } },
    colour: { type: "color", label: { de: "Lackfarbe", en: "Paint colour" }, default: "#4a5058",
      describe: { de: "Farbe des lackierten Stahls: Anthrazit #4a5058, Grün #2f4a3a wie bei alten Geldschränken, Schwarz #222428 im Hotel.", en: "Colour of the painted steel: anthracite #4a5058, green #2f4a3a as on old strongboxes, black #222428 in a hotel." } },
    trim: { type: "color", label: { de: "Beschläge", en: "Fittings" }, default: "#c9ccc8",
      describe: { de: "Farbe von Griff, Schloss, Scharnieren und Füßen: Chrom #c9ccc8, Messing #c8a24a bei alten Geldschränken.", en: "Colour of the handle, lock, hinges and feet: chrome #c9ccc8, brass #c8a24a on old strongboxes." } },
  },
  presets: {
    office: { label: { de: "Büro", en: "Office" }, values: { width: 0.6, height: 0.9, depth: 0.55 } },
    hotel: { label: { de: "Hotelzimmer", en: "Hotel room" }, values: { width: 0.42, height: 0.3, depth: 0.37, lock: "keypad", handle: "lever", shelves: 0, colour: "#222428" } },
    strongbox: { label: { de: "Alter Geldschrank", en: "Old strongbox" }, values: { width: 0.7, height: 1.05, depth: 0.6, base: "feet", colour: "#2f4a3a", trim: "#c8a24a" } },
    bank: { label: { de: "Banktresor", en: "Bank safe" }, values: { width: 1, height: 1.8, depth: 0.8, shelves: 3, colour: "#6a7078" } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 110 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    // Five draw calls: steel, fittings and lining on the body, steel and fittings on the door
    // The walls are a steel skin around fire-proof concrete, so they weigh about 2400 kg per cubic metre
    const stahl = material("paint", p.colour, 1, 2400), zier = material("metal", p.trim), futter = material("paint", "#d9d2bf", 1, 300);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const W = p.width, H = p.height, D = p.depth, feet = p.base === "feet";
    const y0 = feet ? 0.08 : 0.06, tw = Math.min(0.06, 0.04 + 0.02 * (H - 0.3) / 1.5), m = 0.012, lt = 0.006;
    // Base: a plinth set back 3 cm, or four turned ball feet under the corners
    if (feet) {
      const r = 0.035;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        t.add(zier, turned([[0.0001, 0], [r * 0.7, 0.004], [r, 0.03], [r * 0.85, 0.05], [r * 0.55, 0.062], [r * 0.6, y0], [0.0001, y0]], 12, sx * (W / 2 - 0.05), 0, sz * (D / 2 - 0.05)));
      }
    } else t.add(stahl, blk(W - 0.06, y0 + 0.005, D - 0.06, 0, (y0 + 0.005) / 2, -0.01));
    // Body: thick walls with rounded edges around an open front
    const bh = H - y0, yc = y0 + bh / 2;
    for (const s of [-1, 1]) t.add(stahl, rounded(tw, bh, D, 0.008, s * (W / 2 - tw / 2), yc, 0));
    for (const s of [-1, 1]) t.add(stahl, rounded(W - 2 * tw + 0.004, tw, D, 0.008, 0, yc + s * (bh / 2 - tw / 2), 0));
    t.add(stahl, blk(W - 2 * tw + 0.004, bh - 2 * tw + 0.004, tw, 0, yc, -D / 2 + tw / 2));
    // Lining: thin light boards on the inner faces, and the shelves evenly spaced
    const fd = tw * 0.7 + 0.005, iw = W - 2 * tw, ih = bh - 2 * tw, idp = D - tw - fd, iz = D / 2 - fd - idp / 2;
    for (const s of [-1, 1]) t.add(futter, blk(lt, ih, idp, s * (iw / 2 - lt / 2), yc, iz));
    for (const s of [-1, 1]) t.add(futter, blk(iw - 2 * lt, lt, idp, 0, yc + s * (ih / 2 - lt / 2), iz));
    t.add(futter, blk(iw - 2 * lt, ih - 2 * lt, lt, 0, yc, -D / 2 + tw + lt / 2));
    for (let i = 1; i <= p.shelves; i++) t.add(futter, blk(iw - 2 * lt, 0.012, idp - 0.02, 0, yc - ih / 2 + (i * ih) / (p.shelves + 1), iz - 0.01));
    // Hinges: two knuckles on the left front edge, where the door turns
    const dt = 0.05 + 0.04 * Math.min(1, (W - 0.35) / 0.65), hx = -W / 2 + m, hz = D / 2 + dt;
    const kh = Math.min(0.12, bh * 0.18);
    for (const s of [-1, 1]) t.add(zier, new CylinderGeometry(0.014, 0.014, kh, 12).translate(hx - 0.006, yc + s * (bh / 2 - m - kh * 0.9), D / 2 + dt / 2));

    // The door turns about its front left edge: a thick slab over the front, a plug that fills the opening behind it
    const d = t.moving("door", hx, yc, hz);
    const dw = W - 2 * m, dh = bh - 2 * m, cx = hx + dw / 2;
    d.add(stahl, rounded(dw, dh, dt, 0.01, cx, yc, D / 2 + dt / 2));
    d.add(stahl, blk(iw - 0.01, ih - 0.01, tw * 0.7, 0, yc, D / 2 - tw * 0.35));
    // Locking bolts stand out of the free edge of the plug into the right wall: two, or three on a tall door
    const nb = dh > 0.6 ? 3 : 2, br = Math.min(0.014, tw * 0.25);
    for (let i = 0; i < nb; i++) d.add(zier, new CylinderGeometry(br, br, 0.03, 12).rotateZ(Math.PI / 2).translate(iw / 2 + 0.007, yc + (i - (nb - 1) / 2) * (ih * 0.6) / (nb - 1), D / 2 - tw * 0.35));
    // A slim frame line of the fittings around the face, set in from the edge
    const fz = D / 2 + dt, inset = Math.min(0.05, dw * 0.08), fw = 0.006;
    for (const s of [-1, 1]) d.add(zier, blk(dw - 2 * inset, fw, 0.003, cx, yc + s * (dh / 2 - inset), fz + 0.0015));
    for (const s of [-1, 1]) d.add(zier, blk(fw, dh - 2 * inset + fw, 0.003, cx + s * (dw / 2 - inset), yc, fz + 0.0015));
    // Lock and handle side by side at a working height: the lock left of the middle, the handle right of it
    const ly = dh > 0.8 ? Math.min(y0 + m + dh * 0.62, 1.15) : yc;
    const lx = cx - dw * 0.15, gx = cx + dw * 0.2;
    if (p.lock === "dial") {
      // A dial in the body colour inside a ring of the fittings, marks around it and a knob in front
      const rd = Math.min(0.06, dw * 0.12, dh * 0.2);
      d.add(zier, turned([[rd * 1.15, 0], [rd * 1.2, 0.006], [rd * 1.05, 0.012], [rd * 0.98, 0.012], [rd * 0.98, 0.004]], 32).rotateX(Math.PI / 2).translate(lx, ly, fz));
      d.add(stahl, turned([[rd, 0.002], [rd, 0.012], [rd * 0.9, 0.018], [0.0001, 0.018]], 32).rotateX(Math.PI / 2).translate(lx, ly, fz));
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2, rr = rd * (i % 5 === 0 ? 0.7 : 0.8), len = rd * (i % 5 === 0 ? 0.25 : 0.12);
        d.add(zier, blk(0.003, len, 0.003, 0, 0, 0).translate(0, rr + len / 2, 0).rotateZ(a).translate(lx, ly, fz + 0.0165));
      }
      d.add(zier, turned([[rd * 0.42, 0], [rd * 0.42, rd * 0.3], [rd * 0.36, rd * 0.38], [0.0001, rd * 0.4]], 10).rotateX(Math.PI / 2).translate(lx, ly, fz + 0.017));
      // The index mark above the dial
      d.add(zier, blk(0.004, rd * 0.18, 0.004, lx, ly + rd * 1.32, fz + 0.002));
    } else {
      // A keypad: a raised panel with twelve keys in four rows of three
      const kw = Math.min(0.09, dw * 0.24), kh2 = Math.min(kw * 1.35, dh * 0.6), k = kw / 3.6;
      d.add(stahl, rounded(kw, kh2, 0.012, 0.004, lx, ly, fz + 0.006));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        d.add(zier, rounded(k * 0.85, k * 0.7, 0.006, 0.0015, lx + (c - 1) * k * 1.1, ly + (1.5 - r) * k * 0.85, fz + 0.014));
      }
    }
    // The handle stands out on a hub: three spokes with balls, or a lever along x
    const rw = Math.min(0.1, dw * 0.17, dh * 0.3), hz2 = fz + 0.035;
    d.add(zier, turned([[rw * 0.3, 0], [rw * 0.3, 0.01], [rw * 0.16, 0.02], [rw * 0.16, 0.035], [rw * 0.2, 0.04], [0.0001, 0.045]], 16).rotateX(Math.PI / 2).translate(gx, ly, fz));
    if (p.handle === "wheel") {
      for (let i = 0; i < 3; i++) {
        const a = Math.PI / 2 + (i * Math.PI * 2) / 3, sr = rw * 0.08;
        d.add(zier, new CylinderGeometry(sr, sr, rw, 8).translate(0, rw / 2, 0).rotateZ(a).translate(gx, ly, hz2));
        d.add(zier, new SphereGeometry(rw * 0.16, 12, 8).translate(gx - Math.sin(a) * rw, ly + Math.cos(a) * rw, hz2));
      }
    } else {
      const lr = rw * 0.1;
      d.add(zier, new CylinderGeometry(lr, lr, rw * 1.3, 10).rotateZ(Math.PI / 2).translate(gx + rw * 0.6, ly, hz2));
      d.add(zier, new SphereGeometry(lr * 1.6, 12, 8).translate(gx + rw * 1.25, ly, hz2));
    }
    return t.group();
  },
});
