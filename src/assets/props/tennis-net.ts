import { BoxGeometry, BufferGeometry, CylinderGeometry, DoubleSide, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

// A cord from a to b with radius r (open ends, four sides)
const schnur = (a: Vector3, b: Vector3, r: number): BufferGeometry => {
  const d = new Vector3().subVectors(b, a), g = new CylinderGeometry(r, r, d.length(), 4, 1, true);
  return g.rotateZ(-Math.atan2(d.x, d.y)).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

export const tennisNet = defineAsset({
  id: "tennis-net", category: "props",
  title: { de: "Tennisnetz", en: "Tennis net" },
  description: {
    de: "Ein Tennisnetz zwischen zwei Pfosten: ein Netz aus quadratischen Maschen, das zur Mitte hin durchhängt, oben ein weißes Band über dem Spannseil, wahlweise ein Mittelband zum Boden und eine Kurbel am rechten Pfosten. Für Tennisplätze, Kleinfelder und Sporthallen.",
    en: "A tennis net between two posts: a net of square mesh that dips towards the middle, a white band over the cable on top, optionally a centre strap down to the ground and a winder on the right post. For tennis courts, mini courts and sports halls.",
  },
  params: {
    span: { type: "number", label: { de: "Spannweite", en: "Span" }, min: 3, max: 12.8, step: 0.01, default: 12.8, unit: "m",
      describe: { de: "Abstand der Pfosten: 12,8 m auf einem Doppelplatz, 10,06 m mit Einzelstützen, 6 m beim Kleinfeldtennis, 3 m für einen Hinterhof.", en: "Distance between the posts: 12.8 m on a doubles court, 10.06 m with singles sticks, 6 m in mini tennis, 3 m for a back yard." } },
    height: { type: "number", label: { de: "Höhe an den Pfosten", en: "Height at the posts" }, min: 0.8, max: 1.2, step: 0.01, default: 1.07, unit: "m",
      describe: { de: "Höhe des Netzes an den Pfosten: 1,07 m nach den Regeln, 0,8 m beim Kleinfeldtennis.", en: "Height of the net at the posts: 1.07 m by the rules, 0.8 m in mini tennis." } },
    dip: { type: "number", label: { de: "Durchhang", en: "Dip" }, min: 0, max: 0.25, step: 0.005, default: 0.155, unit: "m",
      describe: { de: "Wie tief das Netz in der Mitte unter der Höhe an den Pfosten hängt: 0,155 m nach den Regeln (0,914 m in der Mitte), 0 straff gespannt, 0,25 m locker.", en: "How far the net hangs in the middle below its height at the posts: 0.155 m by the rules (0.914 m in the middle), 0 pulled tight, 0.25 m slack." } },
    mesh: { type: "number", label: { de: "Maschenweite", en: "Mesh size" }, min: 0.03, max: 0.08, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Seitenlänge einer Masche: 0,045 m üblich, 0,03 m fein, 0,08 m grob für einen Hinterhof.", en: "Side length of one mesh square: 0.045 m usual, 0.03 m fine, 0.08 m coarse for a back yard." } },
    posts: { type: "choice", label: { de: "Pfosten", en: "Posts" }, options: ["round", "square"],
      labels: { round: { de: "Rund", en: "Round" }, square: { de: "Eckig", en: "Square" } }, default: "round",
      describe: { de: "Querschnitt der Pfosten: rund oder eckig, je 7,5 cm stark.", en: "Cross-section of the posts: round or square, 7.5 cm thick either way." } },
    strap: { type: "boolean", label: { de: "Mittelband", en: "Centre strap" }, default: true,
      describe: { de: "Ein weißes Band hält das Netz in der Mitte am Boden fest; aus hängt es frei.", en: "A white strap holds the net down to the ground in the middle; off it hangs free." } },
    winder: { type: "boolean", label: { de: "Kurbel", en: "Winder" }, default: true,
      describe: { de: "Eine Kurbel außen am rechten Pfosten, mit der das Spannseil gespannt wird.", en: "A winder on the outside of the right post that tightens the cable." } },
    net: { type: "color", label: { de: "Netz", en: "Net" }, default: "#1e1f1e",
      describe: { de: "Farbe des Netzes: Schwarz #1e1f1e, Dunkelgrün #24402e, Weiß #e8e6e0.", en: "Colour of the net: black #1e1f1e, dark green #24402e, white #e8e6e0." } },
    band: { type: "color", label: { de: "Band", en: "Band" }, default: "#f2f0ea",
      describe: { de: "Farbe des oberen Bandes und des Mittelbandes: Weiß #f2f0ea, Blau #2a5aa8.", en: "Colour of the top band and the centre strap: white #f2f0ea, blue #2a5aa8." } },
    post: { type: "color", label: { de: "Pfostenfarbe", en: "Post colour" }, default: "#2e4a3a",
      describe: { de: "Farbe der Pfosten: Dunkelgrün #2e4a3a, Schwarz #222222, Weiß #e8e6e0.", en: "Colour of the posts: dark green #2e4a3a, black #222222, white #e8e6e0." } },
  },
  presets: {
    singles: { label: { de: "Einzelplatz", en: "Singles court" }, values: { span: 10.06 } },
    "mini-tennis": { label: { de: "Kleinfeld", en: "Mini tennis" }, values: { span: 6, height: 0.8, dip: 0.05, strap: false, winder: false, band: "#2a5aa8", post: "#e8e6e0" } },
    backyard: { label: { de: "Hinterhof", en: "Back yard" }, values: { span: 3, height: 0.9, dip: 0.08, mesh: 0.08, posts: "square", strap: false, winder: false, net: "#24402e", post: "#222222" } },
    indoor: { label: { de: "Halle", en: "Sports hall" }, values: { posts: "square", net: "#e8e6e0", band: "#2a5aa8", post: "#222222" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p) {
    const stahl = material("metal", p.post), netz = material("paint", p.net, 1, 200, { plain: true }), band = material("plastic", p.band);
    // From afar the mesh is thinner than a pixel: a pane tinted in the net colour keeps it readable
    const schleier = material("glass", p.net, 1, 100);
    schleier.side = DoubleSide;
    const t = new Parts();
    const S = p.span, H = p.height, rp = 0.0375, xp = S / 2, gap = rp + 0.01, unten = 0.03, hb = 0.06;
    // Top of the net: highest at the posts, lowest in the middle
    const oben = (x: number) => H - p.dip * (1 - (x / xp) ** 2);

    // The two posts, 3 cm above the net, on a flange at the ground
    for (const s of [-1, 1]) {
      const top = H + 0.03;
      if (p.posts === "round") t.add(stahl, turned([[0.001, 0], [rp + 0.015, 0], [rp + 0.015, 0.008], [rp, 0.012], [rp, top - 0.008], [rp * 0.6, top], [0.001, top]], 16, s * xp));
      else {
        t.add(stahl, new BoxGeometry(2 * rp + 0.03, 0.01, 2 * rp + 0.03).translate(s * xp, 0.005, 0));
        t.add(stahl, rounded(2 * rp, top - 0.01, 2 * rp, 0.006, s * xp, 0.01 + (top - 0.01) / 2, 0));
      }
    }
    // The winder: a gear box on the outer side of the right post with a crank
    if (p.winder) {
      const yw = Math.min(H - 0.15, 0.8);
      t.add(stahl, rounded(0.06, 0.1, 0.07, 0.008, xp + rp + 0.03, yw, 0));
      t.add(stahl, new CylinderGeometry(0.008, 0.008, 0.06, 8).rotateX(Math.PI / 2).translate(xp + rp + 0.04, yw, 0.065));
      t.add(stahl, rounded(0.012, 0.1, 0.012, 0.004, xp + rp + 0.04, yw - 0.045, 0.1));
      t.add(stahl, new CylinderGeometry(0.01, 0.01, 0.05, 8).rotateX(Math.PI / 2).translate(xp + rp + 0.04, yw - 0.09, 0.12));
    }

    // The mesh: straight verticals, rows that follow the dip; the cells grow a little towards the posts
    const x0 = -xp + gap, x1 = xp - gap, nx = Math.max(2, Math.round((x1 - x0) / p.mesh));
    const ny = Math.max(2, Math.round((H - p.dip - hb / 2 - unten) / p.mesh)), r = 0.0018;
    const pkt = (x: number, v: number) => new Vector3(x, unten + (oben(x) - hb / 2 - unten) * v, 0);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx;
      t.add(netz, schnur(pkt(x, 0), pkt(x, 1), i === 0 || i === nx ? 2 * r : r));
    }
    const segs = Math.max(4, Math.round(S / 0.4));
    for (let j = 0; j <= ny; j++) {
      const v = j / ny, rr = j === 0 ? 2 * r : r;
      for (let k = 0; k < segs; k++) t.add(netz, schnur(pkt(x0 + ((x1 - x0) * k) / segs, v), pkt(x0 + ((x1 - x0) * (k + 1)) / segs, v), rr));
    }
    t.add(schleier, grid(segs, 1, (u, v) => { const x = x0 + (x1 - x0) * u; return pkt(x, v); }, () => new Vector3(0, 0, 1)));
    // Side cords from the net's edges to the posts
    for (const s of [-1, 1]) for (const v of [0, 0.5, 1]) t.add(netz, schnur(pkt(s * (xp - gap), v), new Vector3(s * (xp - rp), pkt(s * (xp - gap), v).y, 0), r));

    // The band over the cable: a U of tape folded over the top edge, from post to post
    const b = 0.008;
    t.add(band, grid(segs, 6, (u, v) => {
      const x = -xp + rp + (S - 2 * rp) * u, y = oben(x);
      if (v <= 1 / 6) return new Vector3(x, y - hb / 2 + (hb / 2) * v * 6, b);
      if (v >= 5 / 6) return new Vector3(x, y - hb / 2 + (hb / 2) * (1 - v) * 6, -b);
      const a = ((v - 1 / 6) / (4 / 6)) * Math.PI;
      return new Vector3(x, y + b * Math.sin(a), b * Math.cos(a));
    }, () => new Vector3(0, 1, 0)));
    // The centre strap from the band to an anchor in the ground
    if (p.strap) {
      const ym = oben(0);
      t.add(band, new BoxGeometry(0.05, ym - 0.04, 0.004).translate(0, 0.02 + (ym - 0.04) / 2, b + 0.002));
      t.add(band, new BoxGeometry(0.05, ym - 0.04, 0.004).translate(0, 0.02 + (ym - 0.04) / 2, -b - 0.002));
      t.add(stahl, new BoxGeometry(0.08, 0.02, 0.06).translate(0, 0.01, 0));
    }
    return t.group();
  },
});
