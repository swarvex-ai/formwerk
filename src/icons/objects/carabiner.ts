import { line, onCircle, polygon, reach, type Pt } from "../../core/vector";
import { area, defineIcon, gap, stroke, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const carabiner = defineIcon({
  id: "carabiner", category: "objects",
  title: { de: "Karabiner", en: "Carabiner" },
  description: {
    de: "Ein Karabiner aus einem gebogenen Bügel mit gerader Rückseite und einem geraden Schnapper gegenüber, wahlweise mit Schraubhülse oder offenem Schnapper: für Klettern, Bergsport, Sicherung, Schlüssel und Ausrüstung.",
    en: "A carabiner of a bent frame with a straight spine and a straight gate opposite, optionally with a screw sleeve or the gate pushed open: for climbing, mountaineering, belaying, keys and gear.",
  },
  params: {
    slim: { type: "number", min: 0.4, max: 0.6, step: 0.05, default: 0.5, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Karabiners im Verhältnis zu seiner Länge: 0,4 schlank wie ein Schnappkarabiner an einer Expressschlinge, 0,5 üblich, 0,6 breit.", en: "Width of the carabiner relative to its length: 0.4 slim like a snap-gate carabiner on a quickdraw, 0.5 usual, 0.6 wide." } },
    flare: { type: "number", min: 1, max: 1.5, step: 0.05, default: 1.25, label: { de: "Birnenform", en: "Pear shape" },
      describe: { de: "Wie viel weiter das obere Ende ist als das untere: 1 oval, 1,25 wie ein D-Karabiner, 1,5 birnenförmig wie ein HMS-Karabiner für die Halbmastwurfsicherung.", en: "How much wider the top end is than the bottom: 1 oval, 1.25 like a D carabiner, 1.5 pear-shaped like an HMS carabiner for belaying with a Munter hitch." } },
    tilt: { type: "number", min: 0, max: 40, step: 5, default: 20, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Neigung des Karabiners im Uhrzeigersinn in Grad: 0 aufrecht, 20 wie meist gezeigt, 40 stark schräg; je schräger, desto kleiner.", en: "Tilt of the carabiner clockwise in degrees: 0 upright, 20 as usually shown, 40 steeply slanted; the more slanted, the smaller." } },
    open: { type: "number", min: 0, max: 25, step: 5, default: 0, unit: "°", label: { de: "Schnapper offen", en: "Gate open" },
      describe: { de: "Wie weit der Schnapper nach innen gedrückt ist, in Grad: 0 geschlossen, 15 halb offen, 25 weit offen zum Einhängen eines Seils; eine Schraubhülse ist dann aufgedreht und sitzt tiefer am Schnapper.", en: "How far the gate is pushed inwards, in degrees: 0 closed, 15 half open, 25 wide open to clip in a rope; a screw sleeve is then unscrewed and sits lower on the gate." } },
    lock: { type: "choice", options: ["none", "screw"], default: "screw", label: { de: "Verschluss", en: "Lock" },
      labels: { none: { de: "Keiner", en: "None" }, screw: { de: "Schraubhülse", en: "Screw sleeve" } },
      describe: { de: "Keiner: ein einfacher Schnapper aus einem Strich (dann sehen alle Stile gleich aus). Schraubhülse: eine Hülse oben am Schnapper, bei geschlossenem Schnapper bis an die Nase gedreht, die gefüllt, getönt oder als Umriss erscheint, wie bei einem Sicherungskarabiner; ein breiter, kurzer Bügel wird dafür etwas schlanker.", en: "None: a plain gate of one stroke (then every style looks the same). Screw sleeve: a sleeve at the top of the gate, screwed up to the nose while the gate is closed, that comes out filled, tinted or outlined, as on a locking carabiner; a wide, short frame gets a little slimmer for it." } },
  },
  presets: {
    locking: { label: { de: "Schraubkarabiner", en: "Locking carabiner" }, values: { flare: 1.5, slim: 0.55, style: "filled" } },
    "snap-gate": { label: { de: "Schnappkarabiner", en: "Snap-gate carabiner" }, values: { slim: 0.4, flare: 1.1, lock: "none", open: 20 } },
    "key-ring": { label: { de: "Schlüsselkarabiner", en: "Key ring" }, values: { flare: 1, tilt: 0, lock: "none" } },
  },
  build(p, pen) {
    const w = pen.width;
    // The frame at length h (top to bottom, upright) and width slim × h, built around x = 0 with the spine on the left
    const buegel = (h: number, slim: number) => {
      const rt = (slim * h) / 2, rb = rt / p.flare;
      const ct: Pt = [0, rt], cb: Pt = [rb - rt, h - rb];
      // The gate runs along the outer tangent on the right of the two end circles
      const dx = cb[0] - ct[0], dy = cb[1] - ct[1], L = Math.hypot(dx, dy), s = (rt - rb) / L, c = Math.sqrt(1 - s * s);
      const n: Pt = [s * (dx / L) + c * (dy / L), s * (dy / L) - c * (dx / L)];
      const gt = (Math.atan2(n[0], -n[1]) * 180) / Math.PI;
      // Angles on a circle count clockwise from the top: the frame runs from the nose over the top, down the spine and
      // round the bottom to the hinge
      const oben = Array.from({ length: 17 }, (_, i) => onCircle(ct, rt, gt - ((gt + 90) * i) / 16));
      const unten = Array.from({ length: 13 }, (_, i) => onCircle(cb, rb, 270 - ((270 - gt) * i) / 12));
      const nase = oben[0], gelenk = unten[unten.length - 1];
      const lang = Math.hypot(nase[0] - gelenk[0], nase[1] - gelenk[1]), ux = (nase[0] - gelenk[0]) / lang, uy = (nase[1] - gelenk[1]) / lang;
      return { oben, unten, nase, gelenk, lang, ux, uy };
    };
    return largest(8, 21.5, pen, (h): Part[] => {
      const teile: Part[] = [];
      if (p.lock === "screw") {
        // A closed gate is locked: the sleeve is screwed up just below the nose, a box wide enough to show paper inside
        // its outline. The frame runs straight down into its top, so it meets the box square and leaves no narrow
        // wedge of paper; the frame and the gate end under the box. To open the gate, the sleeve is screwed down: it
        // starts a clear margin below the nose and turns inwards with the gate. Its inner lower corner keeps a clear
        // margin to where the frame bends round the bottom: on a wide, short frame the frame gets slimmer until it does
        // A sharp corner of the box reaches out further than half a stroke
        const sw = (w + 1.8) / 2, ab = p.open > 0 ? w + CLEAR : w, rand = w / 2 + reach(pen) + CLEAR;
        const huelse = (slim: number) => {
          const r = buegel(h, slim), fx = -r.uy * sw, fy = r.ux * sw, ls = Math.max(w + 2.2, 0.4 * r.lang);
          const kopf: Pt = [r.nase[0] - r.ux * ab, r.nase[1] - r.uy * ab], fuss: Pt = [kopf[0] - r.ux * ls, kopf[1] - r.uy * ls];
          const ecken: Pt[] = [[kopf[0] + fx, kopf[1] + fy], [kopf[0] - fx, kopf[1] - fy], [fuss[0] - fx, fuss[1] - fy], [fuss[0] + fx, fuss[1] + fy]];
          return { ...r, fuss, ecken };
        };
        let slim = p.slim, r = huelse(slim);
        while (slim > 0.3 && abstand(r.ecken[2], r.unten) < rand) r = huelse((slim -= 0.01));
        const rahmen = [...r.oben, ...r.unten];
        let winkel = p.open;
        while (winkel > 0 && turn(r.ecken, -winkel, r.gelenk).some((q) => abstand(q, rahmen) < rand + 0.3)) winkel -= 1;
        const box = polygon(...turn(r.ecken, -winkel, r.gelenk)), fuss = turn([r.fuss], -winkel, r.gelenk)[0];
        teile.push(stroke(p.open > 0 ? line(...rahmen) : line(r.fuss, ...rahmen)), stroke(line(r.gelenk, fuss)), gap(box, 0, true), area(box));
      } else {
        // The gate from the hinge up to a clear margin below the nose; an open one turns inwards about the hinge, but
        // its tip never comes closer to the frame than a clear margin
        const r = buegel(h, p.slim), lg = r.lang - w - CLEAR, spitze: Pt = [r.gelenk[0] + r.ux * lg, r.gelenk[1] + r.uy * lg];
        const rahmen = [...r.oben, ...r.unten];
        let winkel = p.open;
        while (winkel > 0 && abstand(turn([spitze], -winkel, r.gelenk)[0], rahmen) < w + CLEAR + 0.3) winkel -= 1;
        teile.push(stroke(line(...r.oben, ...r.unten)), stroke(line(...turn([r.gelenk, spitze], -winkel, r.gelenk))));
      }
      return teile.map((t) => turnPart(t, p.tilt, [0, h / 2]));
    });
  },
});

// The distance from a point to a polyline
function abstand(q: Pt, pts: readonly Pt[]): number {
  let d = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], bx = pts[i][0] - ax, by = pts[i][1] - ay, l = bx * bx + by * by;
    const t = l ? Math.max(0, Math.min(1, ((q[0] - ax) * bx + (q[1] - ay) * by) / l)) : 0;
    d = Math.min(d, Math.hypot(q[0] - ax - t * bx, q[1] - ay - t * by));
  }
  return d;
}

// A part turned clockwise by deg about c
function turnPart(t: Part, deg: number, c: Pt): Part {
  if (t.shape.kind !== "line") return t;
  return { ...t, shape: { ...t.shape, points: turn(t.shape.points, deg, c) } } as Part;
}
