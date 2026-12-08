import { BoxGeometry, ExtrudeGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const atm = defineAsset({
  id: "atm", category: "props",
  title: { de: "Geldautomat", en: "ATM" },
  description: {
    de: "Ein Geldautomat für Bankfilialen, Einkaufsstraßen, Bahnhöfe und Läden: ein Gehäuse mit leuchtendem Schild in der Farbe der Bank, darunter ein schräger Bildschirm mit Tasten an beiden Seiten, ein Band mit Kartenschlitz, Belegdrucker und Geldausgabe und ein schräges Tastenfeld, wahlweise unter einem Sichtschutz. Frei stehend im Foyer oder eingebaut in eine Wand.",
    en: "A cash machine for bank branches, high streets, stations and shops: a cabinet with a glowing sign in the bank's colour, below it a tilted screen with buttons on both sides, a band with the card slot, receipt printer and cash dispenser, and a sloping keypad, optionally under a privacy hood. Free-standing in a lobby or built into a wall.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.45, max: 0.8, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite des Gehäuses: 0,45 m ein kleiner Automat im Laden, 0,6 m üblich, 0,8 m ein breiter Automat mit Einzahlung.", en: "Width of the cabinet: 0.45 m a small machine in a shop, 0.6 m usual, 0.8 m a wide machine that also takes deposits." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.4, max: 2, step: 0.01, default: 1.65, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Schilds: 1,4 m ein niedriger Automat im Laden, 1,65 m üblich, 2 m ein hoher Automat mit großem Schild. Das Tastenfeld liegt dabei zwischen 0,8 m und 1,1 m hoch.", en: "Height to the top of the sign: 1.4 m a low machine in a shop, 1.65 m usual, 2 m a tall machine with a large sign. The keypad sits between 0.8 m and 1.1 m high with it." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.55, max: 0.9, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Tiefe des frei stehenden Gehäuses von vorn nach hinten: 0,55 m schlank, 0,7 m üblich, 0,9 m ein schwerer Automat mit großem Geldfach. In der Wand ragt der Automat immer 0,36 m vor.", en: "Depth of the free-standing cabinet from front to back: 0.55 m slim, 0.7 m usual, 0.9 m a heavy machine with a large cash store. In a wall the machine always stands out 0.36 m." } },
    style: { type: "choice", label: { de: "Aufstellung", en: "Setting" }, options: ["lobby", "wall"],
      labels: { lobby: { de: "Frei stehend", en: "Free-standing" }, wall: { de: "In der Wand", en: "In a wall" } }, default: "lobby",
      describe: { de: "Frei stehend: ein ganzes Gehäuse auf einem Sockel, wie im Foyer einer Bank oder im Laden. In der Wand: nur die Front ragt aus einer Wandverkleidung, 0,3 m breiter als der Automat, wie an einer Einkaufsstraße.", en: "Free-standing: a whole cabinet on a plinth, as in a bank lobby or a shop. In a wall: only the front stands out of a wall panel 0.3 m wider than the machine, as on a high street." } },
    tilt: { type: "number", label: { de: "Bildschirmneigung", en: "Screen tilt" }, min: 0, max: 25, step: 1, default: 15, unit: "°",
      describe: { de: "Wie weit der Bildschirm nach hinten geneigt ist: 0° senkrecht, 15° üblich, 25° stark geneigt, damit man ihn von oben gut sieht.", en: "How far the screen leans back: 0° upright, 15° usual, 25° steeply tilted so it reads well from above." } },
    hood: { type: "boolean", label: { de: "Sichtschutz", en: "Privacy hood" }, default: true,
      describe: { de: "An: ein dunkler Rahmen mit Seitenwänden und Dach über dem Tastenfeld, der die Eingabe der Geheimzahl verdeckt. Aus: ein offenes Tastenfeld.", en: "On: a dark frame with side walls and a roof over the keypad that hides the PIN entry. Off: an open keypad." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Cabinet colour" }, default: "#d6d8da",
      describe: { de: "Farbe des lackierten Gehäuses und der Wandverkleidung: Hellgrau #d6d8da, Anthrazit #3a3d42, Weiß #ecebe6.", en: "Colour of the painted cabinet and the wall panel: light grey #d6d8da, anthracite #3a3d42, white #ecebe6." } },
    accent: { type: "color", label: { de: "Schildfarbe", en: "Sign colour" }, default: "#1f5fa8",
      describe: { de: "Leuchtfarbe des Schilds oben, meist die Farbe der Bank: Blau #1f5fa8, Rot #c8102e, Grün #2e8b57.", en: "Glow colour of the sign at the top, usually the bank's colour: blue #1f5fa8, red #c8102e, green #2e8b57." } },
    screen: { type: "color", label: { de: "Bildschirmfarbe", en: "Screen colour" }, default: "#7cc4ff",
      describe: { de: "Leuchtfarbe des Bildschirms und des Lichts am Kartenschlitz: Hellblau #7cc4ff, Weiß #e8f0f4, Grün #7cff9a.", en: "Glow colour of the screen and the light at the card slot: light blue #7cc4ff, white #e8f0f4, green #7cff9a." } },
  },
  presets: {
    "bank-lobby": { label: { de: "Bankfoyer", en: "Bank lobby" }, values: { width: 0.6, height: 1.65, depth: 0.7 } },
    "high-street": { label: { de: "Einkaufsstraße", en: "High street" }, values: { style: "wall", height: 1.8, colour: "#3a3d42", accent: "#c8102e", screen: "#e8f0f4" } },
    "corner-shop": { label: { de: "Laden an der Ecke", en: "Corner shop" }, values: { width: 0.48, height: 1.45, depth: 0.56, tilt: 22, hood: false, colour: "#2a2c30", accent: "#2e8b57", screen: "#7cff9a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 4000, drawCalls: 5 },
  build(p) {
    // Five draw calls: painted cabinet, brushed fittings, dark plastic, the glowing screen and the glowing sign.
    // Mostly a steel shell around the cash store: about 600 kg per cubic metre
    const lack = material("paint", p.colour, 1, 600), zier = material("metal", "#b9bcbf"), dunkel = material("plastic", "#1e2023");
    const bild = material("glow", p.screen), schild = material("glow", p.accent);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const wall = p.style === "wall", W = p.width, H = p.height;
    // In a wall the machine stands out 0.36 m in front of a 0.1 m panel; free-standing it is the whole depth
    const D = wall ? 0.46 : p.depth, zf = D / 2, zb = wall ? -D / 2 + 0.1 : -D / 2;
    const y0 = wall ? 0 : 0.08;
    // Heights people reach: the keypad edge rises with the machine, the screen sits above the slot band
    const ky = 0.8 + 0.3 * (H - 1.4) / 0.6, a = (15 * Math.PI) / 180, kd = 0.17, kh = kd * Math.tan(a);
    const zk = zf - kd, yk = ky + kh, yb = yk + 0.11, ta = (p.tilt * Math.PI) / 180, sl = 0.3;
    // The sign fills the room above the screen, at least 0.12 m
    const sh = Math.max(0.12, H - (yb + sl + 0.05)), ys = H - sh;
    const zs = zk - sl * Math.sin(ta), yt = yb + sl * Math.cos(ta);

    // The plinth: a dark box set back 4 cm, only free-standing
    if (!wall) t.add(dunkel, blk(W - 0.08, y0 + 0.005, D - 0.08, 0, (y0 + 0.005) / 2, 0));
    // The wall panel: wider and taller than the machine, behind it
    if (wall) t.add(lack, rounded(W + 0.3, H + 0.15, 0.1, 0.01, 0, (H + 0.15) / 2, -D / 2 + 0.05));

    // The cabinet as one side profile (z, y) extruded across x: the lower front, the keypad slope, the slot band,
    // the tilted screen face and the upright face up to the sign. The 4 mm bevel puts the faces 4 mm outside.
    const bv = 0.004, prof: [number, number][] = [[zb + bv, y0], [zf - bv, y0], [zf - bv, ky], [zk, yk], [zk, yb], [zs, yt], [zs, ys], [zb + bv, ys]];
    t.add(lack, new ExtrudeGeometry(new Shape(prof.map(([z, y]) => new Vector2(-z, y))),
      { depth: W - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 1 })
      .rotateY(Math.PI / 2).translate(-(W - 2 * bv) / 2, 0, 0));

    // The sign: a box across the top that reaches 5 cm over the screen face, with a glowing band near its top
    const sd = zs + 0.05 - zb, gh = Math.min(sh - 0.045, 0.14);
    t.add(lack, rounded(W, sh, sd, 0.01, 0, ys + sh / 2, zb + sd / 2));
    t.add(schild, blk(W - 0.06, gh, 0.004, 0, H - 0.0225 - gh / 2, zs + 0.05 + 0.002));

    // A point on a sloped face: u along the slope from its lower edge, lifted along the face's normal
    const auf = (z0: number, y_0: number, ang: number, u: number, lift: number): [number, number] =>
      [y_0 + u * Math.cos(ang) + lift * Math.sin(ang), z0 - u * Math.sin(ang) + lift * Math.cos(ang)];

    // The screen: a dark bezel on the tilted face with the glowing screen in it, four buttons on each side
    const bw = Math.min(W - 0.08, 0.5), bh = sl - 0.04, sw = bw - 0.16, shh = bh - 0.06;
    {
      const [y, z] = auf(zk, yb, ta, sl / 2, 0.006);
      t.add(dunkel, rounded(bw, bh, 0.012, 0.004).rotateX(-ta).translate(0, y, z));
      const [y2, z2] = auf(zk, yb, ta, sl / 2, 0.0125);
      t.add(bild, new BoxGeometry(sw, shh, 0.002).rotateX(-ta).translate(0, y2, z2));
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const [y3, z3] = auf(zk, yb, ta, sl / 2 + (i - 1.5) * shh / 4.2, 0.014);
        t.add(zier, new BoxGeometry(0.03, 0.018, 0.006).rotateX(-ta).translate(s * (sw / 2 + 0.04), y3, z3));
      }
    }

    // The slot band: the card slot with its light at the right and the receipt slot at the left in the upper row,
    // the cash dispenser in the middle below them
    const zb2 = zk + 0.001, yu = yk + 0.08, yd = yk + 0.03, cx = W * 0.27;
    t.add(zier, rounded(0.09, 0.035, 0.016, 0.004, cx, yu, zb2 + 0.008));
    t.add(dunkel, blk(0.06, 0.004, 0.004, cx, yu, zb2 + 0.0165));
    t.add(bild, blk(0.07, 0.004, 0.006, cx, yu - 0.022, zb2 + 0.004));
    t.add(dunkel, rounded(0.1, 0.022, 0.012, 0.003, -cx, yu, zb2 + 0.006));
    t.add(zier, blk(0.07, 0.003, 0.004, -cx, yu, zb2 + 0.0125));
    t.add(zier, rounded(0.2, 0.04, 0.02, 0.006, 0, yd, zb2 + 0.01));
    t.add(dunkel, blk(0.17, 0.008, 0.004, 0, yd, zb2 + 0.0205));

    // The keypad on the slope: a dark plate with twelve keys in four rows of three and four function keys at the right
    const plate = auf(zf - bv, ky, Math.PI / 2 - a, kd * 0.5 / Math.cos(a), 0.004);
    t.add(dunkel, rounded(0.2, 0.008, 0.13, 0.003).rotateX(a).translate(0, plate[0], plate[1]));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const u = (kd * 0.5 + (r - 1.5) * 0.026) / Math.cos(a), [y, z] = auf(zf - bv, ky, Math.PI / 2 - a, u, 0.011);
      t.add(zier, new BoxGeometry(c === 3 ? 0.034 : 0.028, 0.008, 0.02).rotateX(a).translate(-0.045 + c * 0.034 + (c === 3 ? 0.012 : 0), y, z));
    }

    // The privacy hood: two dark side wings beside the keypad and a short visor across their front
    if (p.hood) {
      const hw = Math.min(W - 0.04, 0.34), hz = zf + 0.03, hy0 = ky - 0.01, hf = ky + 0.07, hb = yk + 0.06;
      for (const s of [-1, 1]) {
        const wing = new Shape([new Vector2(-zk, hy0), new Vector2(-hz, hy0), new Vector2(-hz, hf), new Vector2(-zk, hb)]);
        t.add(dunkel, new ExtrudeGeometry(wing, { depth: 0.012, bevelEnabled: false }).rotateY(Math.PI / 2).translate(s * hw / 2 - 0.006, 0, 0));
      }
      const vl = 0.08, va = Math.atan2(hb - hf, hz - zk);
      t.add(dunkel, blk(hw + 0.012, 0.01, vl, 0, 0, 0).rotateX(va).translate(0, hf + Math.sin(va) * vl / 2 - 0.005, hz - Math.cos(va) * vl / 2));
    }
    return t.group();
  },
});
