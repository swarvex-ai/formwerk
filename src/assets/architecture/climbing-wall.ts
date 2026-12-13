import { BoxGeometry, BufferGeometry, CircleGeometry, ConeGeometry, IcosahedronGeometry, Matrix4, Vector3 } from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";

export const climbingWall = defineAsset({
  id: "climbing-wall", category: "architecture",
  title: { de: "Kletterwand", en: "Climbing wall" },
  description: {
    de: "Eine frei stehende Boulderwand: eine Sperrholzplatte, die über einer senkrechten Fußleiste nach vorn überhängt, getragen von einem Holzgerüst dahinter, mit verschraubten Griffen in bis zu drei Farben, Einschlagmuttern im Raster und auf Wunsch großen Volumen. Für Kletterhallen, Turnhallen und Gärten.",
    en: "A freestanding bouldering wall: a plywood panel that overhangs forward above an upright kicker board, carried by a timber frame behind it, with bolted holds in up to three colours, T-nuts in a grid and, if wanted, large volumes. For climbing gyms, sports halls and gardens.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 2, max: 4.5, step: 0.1, default: 2.5, unit: "m",
      describe: { de: "Höhe der Oberkante über dem Boden: 2,4 m eine Wand im Keller, 2,5 m üblich zu Hause, 4 m in einer Boulderhalle.", en: "Height of the top edge above the floor: 2.4 m a wall in a cellar, 2.5 m usual at home, 4 m in a bouldering gym." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1.2, max: 4.8, step: 0.1, default: 2.4, unit: "m",
      describe: { de: "Breite der Platte: 1,2 m eine Sperrholzplatte, 2,4 m zwei, 3,6 m drei nebeneinander.", en: "Width of the panel: 1.2 m one plywood sheet, 2.4 m two, 3.6 m three side by side." } },
    angle: { type: "number", label: { de: "Überhang", en: "Overhang" }, min: 0, max: 45, step: 1, default: 30, unit: "°",
      describe: { de: "Neigung der Platte über die Senkrechte nach vorn: 0° senkrecht, 30° üblich zu Hause, 40° bis 45° eine steile Trainingswand.", en: "Lean of the panel forward past the vertical: 0° upright, 30° usual at home, 40° to 45° a steep training wall." } },
    kicker: { type: "number", label: { de: "Fußleiste", en: "Kicker" }, min: 0, max: 0.5, step: 0.05, default: 0.3, unit: "m",
      describe: { de: "Höhe der senkrechten Leiste unten, auf der die Füße beim Start stehen: 0 m ohne, 0,3 m üblich, 0,45 m hoch.", en: "Height of the upright board at the bottom where the feet start: 0 m none, 0.3 m usual, 0.45 m tall." } },
    holds: { type: "integer", label: { de: "Griffe", en: "Holds" }, min: 0, max: 80, default: 40,
      describe: { de: "Anzahl der Griffe auf Platte und Fußleiste: 20 eine leere Wand, 40 üblich, 80 eine dicht bestückte Wand.", en: "Number of holds on the panel and the kicker: 20 a sparse wall, 40 usual, 80 a densely set wall." } },
    size: { type: "number", label: { de: "Griffgröße", en: "Hold size" }, min: 0.04, max: 0.15, step: 0.01, default: 0.08, unit: "m",
      describe: { de: "Mittlere Breite eines Griffs; die Griffe streuen um sie: 0,05 m kleine Leisten, 0,08 m üblich, 0,13 m große Henkel für Kinder.", en: "Average width of a hold; the holds vary around it: 0.05 m small crimps, 0.08 m usual, 0.13 m big jugs for children." } },
    volumes: { type: "integer", label: { de: "Volumen", en: "Volumes" }, min: 0, max: 4, default: 1,
      describe: { de: "Anzahl der großen dreieckigen Aufbauten auf der Platte: 0 keine, 1 bis 2 üblich, 4 viele.", en: "Number of large triangular volumes on the panel: 0 none, 1 to 2 usual, 4 many." } },
    bolts: { type: "boolean", label: { de: "Einschlagmuttern", en: "T-nuts" }, default: true,
      describe: { de: "Dunkle Einschlagmuttern im Raster von 20 cm, an denen die Griffe verschraubt werden.", en: "Dark T-nuts in a 20 cm grid, where the holds are bolted on." } },
    finish: { type: "choice", label: { de: "Oberfläche", en: "Finish" }, options: ["plywood", "painted"],
      labels: { plywood: { de: "Sperrholz", en: "Plywood" }, painted: { de: "gestrichen", en: "Painted" } }, default: "plywood",
      describe: { de: "Rohes Sperrholz wie zu Hause oder eine gestrichene Platte wie in der Halle.", en: "Bare plywood as at home, or a painted panel as in a gym." } },
    panel: { type: "color", label: { de: "Platte", en: "Panel" }, default: "#d6b886",
      describe: { de: "Farbe der Platte: Birkensperrholz #d6b886, Grau #8d9196, Blau #3f74b0.", en: "Colour of the panel: birch plywood #d6b886, grey #8d9196, blue #3f74b0." } },
    colours: { type: "integer", label: { de: "Griff-Farben", en: "Hold colours" }, min: 1, max: 3, default: 3,
      describe: { de: "Wie viele der drei Griff-Farben vorkommen: 1 eine einfarbige Wand, 3 bunt gemischt.", en: "How many of the three hold colours appear: 1 a single-colour wall, 3 a colourful mix." } },
    hold1: { type: "color", label: { de: "Griff-Farbe 1", en: "Hold colour 1" }, default: "#e8c234",
      describe: { de: "Erste Griff-Farbe: Gelb #e8c234, Schwarz #2a2a2c, Weiß #e6e3dc.", en: "First hold colour: yellow #e8c234, black #2a2a2c, white #e6e3dc." } },
    hold2: { type: "color", label: { de: "Griff-Farbe 2", en: "Hold colour 2" }, default: "#2f6fb8",
      describe: { de: "Zweite Griff-Farbe: Blau #2f6fb8, Grün #3d9a4e, Lila #7a4aa8.", en: "Second hold colour: blue #2f6fb8, green #3d9a4e, purple #7a4aa8." } },
    hold3: { type: "color", label: { de: "Griff-Farbe 3", en: "Hold colour 3" }, default: "#d0432f",
      describe: { de: "Dritte Griff-Farbe: Rot #d0432f, Orange #e07a2a, Rosa #d86a9a.", en: "Third hold colour: red #d0432f, orange #e07a2a, pink #d86a9a." } },
  },
  presets: {
    "spray-wall": { label: { de: "Trainingswand", en: "Spray wall" }, values: { height: 3, width: 3.6, angle: 40, holds: 80, size: 0.06, volumes: 0 } },
    "kids-wall": { label: { de: "Kinderwand", en: "Kids' wall" }, values: { height: 2.2, width: 3, angle: 0, kicker: 0, holds: 30, size: 0.13, volumes: 0, finish: "painted", panel: "#3f74b0", hold1: "#e6e3dc", hold3: "#e07a2a" } },
    "gym-panel": { label: { de: "Hallenwand", en: "Gym panel" }, values: { height: 4, width: 3.6, angle: 20, holds: 50, size: 0.1, volumes: 3, finish: "painted", panel: "#8d9196", colours: 2, hold1: "#2a2a2c", hold2: "#3d9a4e" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 16000, drawCalls: 6 },
  build(p, seed) {
    const t = new Parts();
    const H = p.height, W = p.width, K = p.kicker, a = (p.angle * Math.PI) / 180;
    const ply = p.finish === "painted" ? material("paint", p.panel, 1, 600) : material("wood", p.panel, 0.5, 600, { grain: "x" });
    const timber = material("wood", "#b8925f", 1, 500, { grain: "part" });
    const tones = [p.hold1, p.hold2, p.hold3].slice(0, p.colours).map((c) => material("plastic", c, 1, 1100));
    const nut = material("metal", "#3b3c3f");
    // The panel: 18 mm plywood, its front face rising from the top of the kicker (z = 0) along d, facing n
    const th = 0.018, L = (H - K) / Math.cos(a);
    const d = new Vector3(0, Math.cos(a), Math.sin(a)), n = new Vector3(0, -Math.sin(a), Math.cos(a));
    // A point on the front face: x across, s up the panel from its foot (s < 0 lies on the kicker)
    const at = (x: number, s: number) => (s >= 0 ? new Vector3(x, K + s * d.y, s * d.z) : new Vector3(x, K + s, 0));
    const along = (g: BoxGeometry, x: number, s: number, back: number) => {
      const c = at(x, s).addScaledVector(n, -back);
      return g.rotateX(a).translate(c.x, c.y, c.z);
    };
    t.add(ply, along(new BoxGeometry(W, L, th), 0, L / 2, th / 2));
    if (K > 0) t.box(ply, W, K, th, 0, K / 2, -th / 2);

    // Frame lines of 45 × 95 mm timber at both edges and at most 1.2 m apart
    const tw = 0.045, td = 0.095, lines = Math.max(1, Math.ceil((W - tw) / 1.2));
    const D = Math.max(0.8, 0.4 * H), top = L * Math.sin(a) - (th + td) * Math.cos(a);
    const kz = -th - td / 2;
    for (let i = 0; i <= lines; i++) {
      const x = -W / 2 + tw / 2 + ((W - tw) * i) / lines;
      // Rafter behind the panel, kicker stud behind the kicker, a post at the back, the joist on top and a floor rail
      t.add(timber, grained(along(new BoxGeometry(tw, L, td), x, L / 2, th + td / 2), "y"));
      if (K > 0) t.box(timber, tw, K, td, x, K / 2, kz);
      t.box(timber, tw, H - td, td, x, (H - td) / 2, -D);
      const jz0 = -D - td / 2, jz1 = Math.max(top, kz);
      t.add(timber, grained(new BoxGeometry(tw, td, jz1 - jz0).translate(x, H - td / 2, (jz0 + jz1) / 2), "z"));
      const rz0 = -D - td / 2, rz1 = -th;
      t.add(timber, grained(new BoxGeometry(tw, td, rz1 - rz0).translate(x, td / 2, (rz0 + rz1) / 2), "z"));
      // A knee brace at 45° between post and joist
      const kb = Math.min(0.5, 0.35 * D), kl = kb * Math.SQRT2;
      t.add(timber, new BoxGeometry(tw, kl, td).rotateX(Math.PI / 4).translate(x, H - td - kb / 2, -D + td / 2 + kb / 2));
    }
    // Header and back floor rail across the posts
    t.add(timber, grained(new BoxGeometry(W, td, tw).translate(0, H - td * 1.5, -D - td / 2 - tw / 2), "x"));
    t.add(timber, grained(new BoxGeometry(W, td, tw).translate(0, td / 2, -D - td / 2 - tw / 2), "x"));

    // Orients a part built about the origin (z out of the face) onto the front face at x, s, turned by spin
    const place = (g: BufferGeometry, x: number, s: number, spin: number) => {
      const c = at(x, s), up = s >= 0 ? d : new Vector3(0, 1, 0), out = s >= 0 ? n : new Vector3(0, 0, 1);
      g.rotateZ(spin);
      g.applyMatrix4(new Matrix4().makeBasis(new Vector3(1, 0, 0), up, out).setPosition(c));
      return g;
    };
    // T-nuts: discs 1 mm in front of the face in a 20 cm grid, kept 10 cm from the edges
    if (p.bolts) {
      for (let x = -W / 2 + 0.1 + ((W - 0.2) % 0.2) / 2; x <= W / 2 - 0.1 + 1e-6; x += 0.2)
        for (let s = -K + 0.1; s <= L - 0.1 + 1e-6; s += 0.2) {
          if (Math.abs(s) < 0.06) continue;
          t.add(nut, place(new CircleGeometry(0.011, 6).deleteAttribute("uv").translate(0, 0, 0.001), x, s, 0));
        }
    }
    // Volumes: three-sided pyramids from their own stream, so adding them leaves the holds where they were
    const vr = rng(seed + 1), vols: [number, number, number][] = [];
    for (let i = 0; i < p.volumes; i++) {
      const r = Math.min(0.2 + 0.15 * vr(), W / 4, L / 4), h = r * (0.5 + 0.3 * vr());
      const x = (vr() - 0.5) * (W - 2 * r - 0.1), s = r + 0.05 + vr() * Math.max(0, L - 2 * r - 0.1), spin = vr() * Math.PI * 2;
      if (vols.some(([x2, s2, r2]) => Math.hypot(x - x2, s - s2) < r + r2 + 0.05)) continue;
      vols.push([x, s, r]);
      t.add(tones[Math.floor(vr() * tones.length)], place(new ConeGeometry(r, h, 3).deleteAttribute("uv").rotateX(Math.PI / 2).translate(0, 0, h / 2 - 0.002), x, s, spin));
    }
    // Holds: a fixed stream of candidates; each lands where it clears the edges, the volumes and the holds before it
    const r = rng(seed), set: [number, number, number][] = [];
    for (let k = 0; k < 600 && set.length < p.holds; k++) {
      const w = p.size * (0.6 + 0.8 * r()), hgt = w * (0.45 + 0.4 * r()), dep = w * (0.3 + 0.3 * r());
      const x = (r() - 0.5) * (W - w - 0.1), s = -K + 0.05 + r() * (L + K - 0.1), spin = (r() - 0.5) * 1.2;
      const tone = Math.floor(r() * tones.length), l1 = r() * 6.28, l2 = r() * 6.28, jug = r();
      const half = Math.max(w, hgt) / 2;
      if (s < 0 ? -s < half + 0.02 || K + s < half + 0.01 : s < half + 0.02 || L - s < half + 0.02) continue;
      if (vols.some(([x2, s2, r2]) => Math.hypot(x - x2, s - s2) < r2 + half)) continue;
      if (set.some(([x2, s2, h2]) => Math.hypot(x - x2, s - s2) < half + h2 + 0.03)) continue;
      set.push([x, s, half]);
      // A lumpy dome: flat at the back, two lobes around its rim, a jug lip that leans its top outward
      const g = mergeVertices(new IcosahedronGeometry(1, 1).deleteAttribute("normal").deleteAttribute("uv"));
      const q = g.attributes.position;
      for (let v = 0; v < q.count; v++) {
        const X = q.getX(v), Y = q.getY(v), Z = q.getZ(v), ang = Math.atan2(Y, X);
        const lobe = 1 + 0.18 * Math.cos(2 * ang + l1) + 0.1 * Math.cos(3 * ang + l2);
        const z = Z > 0 ? Z * dep * (0.85 + 0.3 * jug * Math.max(0, Y)) : Z * 0.004;
        q.setXYZ(v, X * lobe * w / 2, Y * lobe * hgt / 2, Math.max(-0.003, z));
      }
      g.computeVertexNormals();
      t.add(tones[tone], place(g, x, s, spin));
    }
    return t.group();
  },
});
