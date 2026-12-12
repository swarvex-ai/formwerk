import { BoxGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const highStriker = defineAsset({
  id: "high-striker", category: "props",
  title: { de: "Hau den Lukas", en: "High striker" },
  description: {
    de: "Ein Hau den Lukas für Jahrmärkte, Volksfeste und Kirmesplätze: ein hoher Mast mit einer bunt gestreiften Skala auf einem Holzpodest. Wer mit dem Hammer auf das Polster am Hebel schlägt, schickt den Läufer am Draht nach oben; ein kräftiger Schlag läutet die Glocke an der Spitze. Der Läufer gleitet am Draht (bewegliches Teil „puck“), daneben liegt der Holzhammer.",
    en: "A high striker for fairgrounds, funfairs and village fêtes: a tall mast with a brightly striped scale on a wooden platform. Hitting the pad on the lever with the mallet sends the puck up the wire; a strong blow rings the bell at the top. The puck slides on the wire (movable part \"puck\"), and the wooden mallet lies beside it.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 3, max: 6, step: 0.01, default: 4.2, unit: "m",
      describe: { de: "Höhe bis zur Spitze über der Glocke: 3 m ein kleiner Turm für Kinder, 4,2 m üblich, 6 m ein Riesenturm.", en: "Height to the top above the bell: 3 m a small tower for children, 4.2 m usual, 6 m a giant tower." } },
    scaleWidth: { type: "number", label: { de: "Skalenbreite", en: "Scale width" }, min: 0.24, max: 0.5, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Breite der gestreiften Skala vor dem Mast: 0,24 m schmal, 0,34 m üblich, 0,5 m eine breite Tafel.", en: "Width of the striped scale in front of the mast: 0.24 m narrow, 0.34 m usual, 0.5 m a wide board." } },
    bands: { type: "integer", label: { de: "Streifen", en: "Bands" }, min: 4, max: 12, default: 8,
      describe: { de: "Anzahl der Stufen auf der Skala, jede zweite in der Zierfarbe: 4 grobe Stufen, 8 üblich, 12 fein abgestuft.", en: "Number of steps on the scale, every other one in the accent colour: 4 coarse steps, 8 usual, 12 finely graded." } },
    bellSize: { type: "number", label: { de: "Glockengröße", en: "Bell size" }, min: 0.1, max: 0.22, step: 0.01, default: 0.15, unit: "m",
      describe: { de: "Radius der Glocke am unteren Rand: 0,1 m eine kleine Glocke, 0,15 m üblich, 0,22 m eine große Glocke.", en: "Radius of the bell at its rim: 0.1 m a small bell, 0.15 m usual, 0.22 m a big bell." } },
    mallet: { type: "boolean", label: { de: "Hammer", en: "Mallet" }, default: true,
      describe: { de: "Ein großer Holzhammer liegt rechts neben dem Podest.", en: "A big wooden mallet lies on the floor to the right of the platform." } },
    colour: { type: "color", label: { de: "Skalenfarbe", en: "Scale colour" }, default: "#f2ead8",
      describe: { de: "Grundfarbe der Skala und des Schilds oben: #f2ead8 cremeweiß, #fff1a0 hellgelb, #e8eef4 hellblau.", en: "Base colour of the scale and the sign at the top: #f2ead8 cream, #fff1a0 pale yellow, #e8eef4 pale blue." } },
    accent: { type: "color", label: { de: "Zierfarbe", en: "Accent" }, default: "#c8302a",
      describe: { de: "Farbe jedes zweiten Streifens, des Läufers, des Polsters und des Schildrands: #c8302a rot, #1f4f9a blau, #2e8a46 grün.", en: "Colour of every other band, the puck, the pad and the sign rim: #c8302a red, #1f4f9a blue, #2e8a46 green." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#9a6a3a",
      describe: { de: "Farbe von Podest, Mast, Streben, Hebel und Hammer: #9a6a3a mittelbraun, #6e4a2c dunkel, #b8915e hell.", en: "Colour of the platform, mast, braces, lever and mallet: #9a6a3a mid brown, #6e4a2c dark, #b8915e light." } },
  },
  presets: {
    fairground: { label: { de: "Jahrmarkt", en: "Fairground" }, values: { height: 4.2, bands: 8 } },
    "giant-tower": { label: { de: "Riesenturm", en: "Giant tower" }, values: { height: 6, scaleWidth: 0.42, bands: 12, bellSize: 0.2, accent: "#1f4f9a", wood: "#6e4a2c" } },
    "kids-striker": { label: { de: "Kinderturm", en: "Kids' striker" }, values: { height: 3, scaleWidth: 0.26, bands: 5, bellSize: 0.11, colour: "#fff1a0", accent: "#2e8a46", wood: "#b8915e" } },
  },
  rig: { puck: { label: { de: "Läufer", en: "Puck" }, type: "slide", axis: [0, 1, 0], min: 0, max: 5.2 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    // Five draw calls: wood, scale paint, accent paint and brass, plus the puck in the accent on its own
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" });
    const farbe = material("paint", p.colour), zier = material("paint", p.accent), messing = material("metal", "#d0a540");
    const t = new Parts();
    const H = p.height, bw = p.scaleWidth, rb = p.bellSize, hb = rb * 1.05;
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // A square brace from a to b, its fibres along its length
    const strebe = (a: Vector3, b: Vector3, s: number) => {
      const d = b.clone().sub(a), g = grained(new BoxGeometry(s, d.length(), s), "y");
      g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
      const m = a.clone().add(b).multiplyScalar(0.5);
      return g.translate(m.x, m.y, m.z);
    };

    // The platform: two runners across on the floor and five boards on them, 12 cm high
    const PW = 0.9, PD = 1.0, yp = 0.12;
    for (const s of [-1, 1]) t.add(holz, grained(blk(PW, 0.08, 0.1, 0, 0.04, s * 0.38), "x"));
    for (let k = 0; k < 5; k++) t.add(holz, grained(rounded(PW, 0.04, PD / 5 - 0.008, 0.006, 0, 0.1, -PD / 2 + (PD / 5) * (k + 0.5)), "x"));

    // The mast at the back of the platform, the scale board on its front, a crest at the top
    const zm = -0.28, ms = 0.14, ytop = H - 0.24, zb = zm + ms / 2 + 0.015, zf = zb + 0.015;
    t.add(holz, grained(rounded(ms, ytop - yp, ms, 0.01, 0, (yp + ytop) / 2, zm), "y"));
    // Braces from the sides and the back of the platform hold the mast upright
    const yh = Math.min(0.32 * H, 1.5);
    for (const s of [-1, 1]) t.add(holz, strebe(new Vector3(s * 0.4, yp + 0.03, zm), new Vector3(s * (ms / 2 + 0.03), yh, zm), 0.06));
    t.add(holz, strebe(new Vector3(0, yp + 0.03, -PD / 2 + 0.05), new Vector3(0, yh * 0.85, zm - ms / 2 - 0.03), 0.06));

    // The scale: a board with n steps, every other one in the accent colour, a thin accent edge up both sides
    const y0 = 0.32, bt = ytop - hb - 0.1, y1 = bt - 0.06, n = p.bands, sh = (y1 - y0) / n;
    t.add(farbe, rounded(bw, y1 - y0, 0.03, 0.006, 0, (y0 + y1) / 2, zb));
    for (let k = 0; k < n; k += 2) t.add(zier, blk(bw + 0.004, sh, 0.034, 0, y0 + sh * (k + 0.5), zb));
    for (const s of [-1, 1]) t.add(zier, blk(0.02, y1 - y0, 0.006, s * (bw / 2 - 0.018), (y0 + y1) / 2, zf + 0.004));
    // The crest: a sign board above the mast, in the scale colour with an accent rim
    const cw = Math.max(bw, 2 * rb) + 0.08;
    t.add(zier, rounded(cw, 0.2, 0.05, 0.02, 0, ytop + 0.1, zm + 0.02));
    t.add(farbe, rounded(cw - 0.06, 0.14, 0.012, 0.01, 0, ytop + 0.1, zm + 0.05));

    // The guide wire in front of the scale, from the platform up into the bell, held at both ends by brass arms
    const zw = zf + 0.08, wy0 = yp, wy1 = bt + hb * 0.7;
    t.add(messing, new CylinderGeometry(0.006, 0.006, wy1 - wy0, 8).translate(0, (wy0 + wy1) / 2, zw));
    t.add(messing, blk(0.03, 0.03, zw - zf + 0.02, 0, 0.22, (zf + zw) / 2));
    // The bell hangs mouth down over the wire from an arm out of the mast
    t.add(messing, blk(0.05, 0.04, zw - zm + 0.03, 0, bt + hb + 0.02, (zm + zw) / 2));
    t.add(messing, turned([
      [0, hb * 0.82], [rb * 0.5, hb * 0.78], [rb * 0.72, hb * 0.55], [rb * 0.82, hb * 0.25], [rb * 0.9, 0],
      [rb, 0], [rb, hb * 0.06], [rb * 0.9, hb * 0.3], [rb * 0.8, hb * 0.62], [rb * 0.62, hb * 0.9], [rb * 0.3, hb], [0, hb],
    ], 28, 0, bt, zw));

    // The lever: a beam on a brass fulcrum, its back end under the puck, the accent pad on its front end
    const ly = yp + 0.06, lt = 0.06, lz0 = zw - 0.06, lz1 = 0.44;
    t.add(messing, blk(0.12, 0.06, 0.08, 0, yp + 0.03, 0.1));
    t.add(holz, grained(rounded(0.1, lt, lz1 - lz0, 0.01, 0, ly + lt / 2, (lz0 + lz1) / 2), "z"));
    t.add(zier, rounded(0.2, 0.05, 0.16, 0.02, 0, ly + lt + 0.025, lz1 - 0.08));

    // The puck rests on the lever's back end and slides up the wire until it strikes the bell
    const ph = 0.1, pb = ly + lt;
    const puck = t.moving("puck", 0, pb, zw, { max: Math.round((bt - 0.01 - pb - ph) * 100) / 100 });
    puck.add(zier, rounded(0.1, ph, 0.08, 0.015, 0, pb + ph / 2, zw));

    // The mallet lies on the floor to the right: its head across, the handle running forward
    if (p.mallet) {
      const hr = 0.08, xm = PW / 2 + 0.1 + hr, zh = -0.2, len = 0.85, hz = zh + len;
      t.add(holz, grained(new CylinderGeometry(hr, hr, 0.26, 16).rotateZ(Math.PI / 2).translate(xm, hr, zh), "x"));
      const a = new Vector3(xm, hr, zh), b = new Vector3(xm, 0.026, hz), d = b.clone().sub(a);
      const stiel = grained(new CylinderGeometry(0.024, 0.026, d.length(), 10), "z").applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()));
      const m = a.clone().add(b).multiplyScalar(0.5);
      t.add(holz, stiel.translate(m.x, m.y, m.z));
    }
    return t.group();
  },
});
