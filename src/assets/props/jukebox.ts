import { CylinderGeometry, DoubleSide, ExtrudeGeometry, Path, ShapeGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const jukebox = defineAsset({
  id: "jukebox", category: "props",
  title: { de: "Musikbox", en: "Jukebox" },
  description: {
    de: "Eine Musikbox für Plattenläden, Bars, Imbisse und Szenen aus den Jahren 1940 bis 1960: ein hoher Schrank aus Holz oder lackiert, oben rund gewölbt oder eckig, oben ein Fenster mit Chromrahmen und Glas, hinter dem eine Schallplatte steht, um das Fenster ein leuchtendes Band, darunter eine Reihe Auswahltasten und unten ein Lautsprechergitter mit Chromstäben, auf einem dunklen Sockel.",
    en: "A jukebox for record shops, bars, diners and scenes from 1940 to 1960: a tall cabinet of wood or painted, round-arched or square at the top, at the top a window with a chrome frame and glass with a record standing behind it, a glowing band around the window, below it a row of selector keys and at the bottom a speaker grille with chrome bars, on a dark plinth.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.0, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite des Schranks: 0,62 m eine schmale Box, 0,8 m üblich, 0,98 m ein breites Prunkstück.", en: "Width of the cabinet: 0.62 m a slim box, 0.8 m usual, 0.98 m a wide showpiece." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 1.7, step: 0.01, default: 1.5, unit: "m",
      describe: { de: "Höhe mit Sockel: 1,25 m eine niedrige Box, 1,5 m üblich, 1,68 m eine hohe Box mit großem Bogen.", en: "Height with the plinth: 1.25 m a low box, 1.5 m usual, 1.68 m a tall box with a big arch." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.5, max: 0.8, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,52 m flach, 0,65 m üblich, 0,78 m eine tiefe Box mit großem Plattenwechsler.", en: "Depth from front to back: 0.52 m flat, 0.65 m usual, 0.78 m a deep box with a large record changer." } },
    top: { type: "choice", label: { de: "Oberteil", en: "Top" }, options: ["arch", "box"], default: "arch",
      labels: { arch: { de: "Bogen", en: "Arch" }, box: { de: "Eckig", en: "Square" } },
      describe: { de: "Bogen: der Schrank ist oben rund gewölbt, Fenster und Leuchtband folgen dem Bogen; eckig: ein gerader Schrank mit flacher Oberseite.", en: "Arch: the cabinet is round-arched at the top, and the window and the glowing band follow the curve; square: a straight cabinet with a flat top." } },
    keys: { type: "number", label: { de: "Auswahltasten", en: "Selector keys" }, min: 6, max: 24, step: 1, default: 12,
      describe: { de: "Tasten zur Auswahl des Titels unter dem Fenster: 6 eine kleine Box, 12 üblich, ab 13 in zwei Reihen, 24 für viele Titel.", en: "Keys to pick a song under the window: 6 a small box, 12 usual, from 13 on in two rows, 24 for many songs." } },
    bars: { type: "number", label: { de: "Gitterstäbe", en: "Grille bars" }, min: 0, max: 9, step: 1, default: 5,
      describe: { de: "Senkrechte Chromstäbe vor dem Lautsprecher unten: 0 nur der dunkle Stoff, 5 üblich, 9 ein dichtes Gitter.", en: "Upright chrome bars in front of the speaker at the bottom: 0 the dark cloth only, 5 usual, 9 a dense grille." } },
    cabinet: { type: "choice", label: { de: "Schrank", en: "Cabinet" }, options: ["wood", "painted"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, painted: { de: "Lackiert", en: "Painted" } },
      describe: { de: "Holz: ein Schrank aus Furnierholz mit Maserung; lackiert: ein glatt lackierter Schrank, wie bei den bunten Boxen der Fünfzigerjahre.", en: "Wood: a veneered cabinet with grain; painted: a smooth painted cabinet, like the bright boxes of the fifties." } },
    colour: { type: "color", label: { de: "Schrankfarbe", en: "Cabinet colour" }, default: "#7a4a2a",
      describe: { de: "Farbe des Schranks: Nussbaum #7a4a2a, Mahagoni #5a2e1e; lackiert Kirschrot #b02a2e, Mintgrün #8fd1bc, Creme #efe4c8.", en: "Colour of the cabinet: walnut #7a4a2a, mahogany #5a2e1e; painted cherry red #b02a2e, mint #8fd1bc, cream #efe4c8." } },
    glow: { type: "color", label: { de: "Leuchtband", en: "Glowing band" }, default: "#ffb84a",
      describe: { de: "Leuchtfarbe des Bands um das Fenster und des Plattenetiketts: Bernstein #ffb84a, Rot #ff5a4a, Grün #7cf0a0, Blau #6ab8ff.", en: "Glow colour of the band around the window and of the record label: amber #ffb84a, red #ff5a4a, green #7cf0a0, blue #6ab8ff." } },
  },
  presets: {
    bubbler: { label: { de: "Bogenbox", en: "Bubbler" }, values: { width: 0.86, height: 1.58, keys: 24, bars: 7, colour: "#5a2e1e", glow: "#ff5a4a" } },
    diner: { label: { de: "Imbissbox", en: "Diner" }, values: { top: "box", width: 0.74, height: 1.36, depth: 0.6, keys: 10, bars: 3, cabinet: "painted", colour: "#b02a2e", glow: "#6ab8ff" } },
    "mint-fifties": { label: { de: "Fünfzigerjahre", en: "Fifties mint" }, values: { width: 0.7, height: 1.3, depth: 0.56, keys: 16, bars: 9, cabinet: "painted", colour: "#8fd1bc", glow: "#7cf0a0" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 3000, drawCalls: 5 },
  build(p) {
    // Five draw calls: the cabinet, the chrome, the dark parts (plinth, cloth, record, keys), the glow and the glass.
    // A hollow cabinet around the record changer: about 150 kg per cubic metre
    const holz = p.cabinet === "wood" ? material("wood", p.colour, 1, 150) : material("paint", p.colour, 1, 150);
    const chrom = material("metal", "#d6d9de"), dunkel = material("plastic", "#1c1b1d"), licht = material("glow", p.glow);
    const glas = material("glass", "#dcecf0");
    glas.side = DoubleSide;
    const t = new Parts();
    const W = p.width, D = p.depth, zf = D / 2, y0 = 0.06, H = p.height - y0;
    // The arch: an ellipse over the full width that rises at most 0.3 of the height
    const rx = W / 2, ry = p.top === "arch" ? Math.min(W / 2, 0.3 * H) : 0, hs = H - ry;
    /** The cabinet outline seen from the front, inset by m, from y = lo up (in cabinet coordinates, without y0) */
    const umriss = (m: number, lo: number): Vector2[] => {
      if (p.top === "box") return [new Vector2(-rx + m, lo), new Vector2(rx - m, lo), new Vector2(rx - m, H - m), new Vector2(-rx + m, H - m)];
      const pts = [new Vector2(-rx + m, lo), new Vector2(rx - m, lo)];
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * Math.PI;
        pts.push(new Vector2((rx - m) * Math.cos(a), hs + (ry - m) * Math.sin(a)));
      }
      return pts;
    };
    const band = (outer: Vector2[], inner: Vector2[]) => {
      const s = new Shape(outer);
      s.holes.push(new Path([...inner].reverse()));
      return s;
    };

    // The dark plinth, and the cabinet on it: a rounded box, or the arched outline extruded with a small bevel
    t.add(dunkel, rounded(W - 0.04, y0, D - 0.04, 0.008, 0, y0 / 2, 0, 1));
    if (p.top === "box") t.add(holz, rounded(W, H, D, 0.025, 0, y0 + H / 2, 0));
    else {
      const b = 0.012;
      t.add(holz, new ExtrudeGeometry(new Shape(umriss(b, b)), { depth: D - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 })
        .translate(0, y0, -(D - 2 * b) / 2));
    }

    // The window in the upper part: a chrome back (the changer), a black record with a glowing label behind the glass,
    // a chrome frame 5 cm deep and the pane at its front; a glowing band around the frame on the cabinet front
    const m = Math.max(0.07, 0.11 * W), lo = 0.5 * H, fw = 0.025, fd = 0.05;
    t.add(chrom, new ShapeGeometry(new Shape(umriss(m + fw, lo + fw)), 24).translate(0, y0, zf + 0.002));
    const top = p.top === "box" ? H - m - fw : hs + (ry - m - fw);
    const rr = Math.min(0.3 * W, 0.42 * (top - lo - fw)), ry2 = y0 + lo + fw + 0.02 + rr;
    t.add(dunkel, new CylinderGeometry(rr, rr, 0.004, 40).rotateX(Math.PI / 2).translate(0, ry2, zf + 0.016));
    t.add(licht, new CylinderGeometry(0.33 * rr, 0.33 * rr, 0.002, 24).rotateX(Math.PI / 2).translate(0, ry2, zf + 0.019));
    t.add(chrom, new CylinderGeometry(0.008, 0.008, 0.02, 10).rotateX(Math.PI / 2).translate(0, ry2, zf + 0.02));
    t.add(chrom, new ExtrudeGeometry(band(umriss(m, lo), umriss(m + fw, lo + fw)), { depth: fd, bevelEnabled: false, curveSegments: 4 }).translate(0, y0, zf));
    t.add(glas, new ShapeGeometry(new Shape(umriss(m + fw, lo + fw)), 24).translate(0, y0, zf + fd - 0.004));
    t.add(licht, new ExtrudeGeometry(band(umriss(m - 0.035, lo - 0.035), umriss(m - 0.005, lo - 0.005)), { depth: 0.004, bevelEnabled: false }).translate(0, y0, zf - 0.001));

    // The selector keys under the window on a chrome plate, in one row or from 13 keys on in two
    const rows = p.keys > 12 ? 2 : 1, per = Math.ceil(p.keys / rows), pw = W - 2 * m, kh = 0.028, ph = rows * kh + (rows + 1) * 0.012;
    const py = y0 + lo - 0.05 - ph / 2;
    t.add(chrom, rounded(pw, ph, 0.012, 0.004, 0, py, zf + 0.004, 1));
    const kw = (pw - 0.04) / per;
    for (let r = 0; r < rows; r++) for (let i = 0; i < per && r * per + i < p.keys; i++) {
      const x = -pw / 2 + 0.02 + (i + 0.5) * kw;
      t.box(dunkel, kw * 0.7, kh, 0.01, x, py + ph / 2 - 0.012 - kh / 2 - r * (kh + 0.012), zf + 0.012);
    }

    // The speaker grille at the bottom: dark cloth inset into the front and upright chrome bars over it
    const gl = 0.08 * H, gh = py - ph / 2 - 0.06 - (y0 + gl), gw = W - 2 * m;
    t.add(dunkel, rounded(gw, gh, 0.006, 0.003, 0, y0 + gl + gh / 2, zf + 0.001, 1));
    for (let i = 0; i < p.bars; i++) {
      const x = -gw / 2 + ((i + 1) / (p.bars + 1)) * gw;
      t.add(chrom, new CylinderGeometry(0.007, 0.007, gh - 0.02, 10).translate(x, y0 + gl + gh / 2, zf + 0.012));
    }
    return t.group();
  },
});
