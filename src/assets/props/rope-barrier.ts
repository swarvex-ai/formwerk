import { BoxGeometry, CatmullRomCurve3, CylinderGeometry, Quaternion, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const ropeBarrier = defineAsset({
  id: "rope-barrier", category: "props",
  title: { de: "Absperrung", en: "Rope barrier" },
  description: {
    de: "Eine Absperrung mit Pfosten, wie in Museen, Kinos, Banken und am Flughafen: zwei bis sechs Pfosten aus Metall auf schweren runden Füßen, dazwischen eine durchhängende Samtkordel mit Messinghaken oder ein straffes Gurtband.",
    en: "A barrier of posts as in museums, cinemas, banks and airports: two to six metal posts on heavy round feet, with a sagging velvet rope on brass hooks or a tight belt between them.",
  },
  params: {
    posts: { type: "integer", label: { de: "Pfosten", en: "Posts" }, min: 2, max: 6, default: 3,
      describe: { de: "Zahl der Pfosten in einer Reihe: 2 für ein einzelnes Stück Kordel vor einem Bild, 3 üblich, 6 für eine lange Absperrung.", en: "Number of posts in a row: 2 for a single rope in front of a painting, 3 usual, 6 for a long barrier." } },
    spacing: { type: "number", label: { de: "Abstand", en: "Spacing" }, min: 0.8, max: 2.5, step: 0.01, default: 1.5, unit: "m",
      describe: { de: "Abstand von Pfosten zu Pfosten: 1 m eng, 1,5 m üblich, 2,4 m ein langes Gurtband am Flughafen.", en: "Distance from post to post: 1 m close, 1.5 m usual, 2.4 m a long belt at an airport." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.8, max: 1.1, step: 0.01, default: 0.95, unit: "m",
      describe: { de: "Höhe der Pfosten bis zur Spitze: 0,85 m niedrig, 0,95 m üblich, 1,05 m hoch.", en: "Height of the posts to the top: 0.85 m low, 0.95 m usual, 1.05 m tall." } },
    sag: { type: "number", label: { de: "Durchhang", en: "Sag" }, min: 0.05, max: 0.4, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Wie tief die Kordel in der Mitte durchhängt: 0,08 m fast straff, 0,2 m üblich, 0,35 m ein weiter Bogen. Ein Gurtband ist immer straff.", en: "How far the rope sags in the middle: 0.08 m almost tight, 0.2 m usual, 0.35 m a wide swag. A belt is always tight." } },
    line: { type: "choice", label: { de: "Verbindung", en: "Line" }, options: ["rope", "belt"], default: "rope",
      labels: { rope: { de: "Kordel", en: "Rope" }, belt: { de: "Gurtband", en: "Belt" } },
      describe: { de: "Kordel: eine dicke Samtkordel mit Messingkappen, die an Ringen unter der Spitze hängt. Gurtband: ein 5 cm breites Band, straff aus einer Kassette unter der Spitze gezogen.", en: "Rope: a thick velvet rope with brass end caps, hanging from rings under the top. Belt: a 5 cm wide strap pulled tight from a cassette under the top." } },
    top: { type: "choice", label: { de: "Spitze", en: "Top" }, options: ["ball", "urn", "flat"], default: "ball",
      labels: { ball: { de: "Kugel", en: "Ball" }, urn: { de: "Urne", en: "Urn" }, flat: { de: "Flach", en: "Flat" } },
      describe: { de: "Form oben auf dem Pfosten: eine Kugel, eine kleine gedrechselte Urne wie im Theater, oder eine flache Kappe wie am Flughafen.", en: "Shape on top of the post: a ball, a small turned urn as in a theatre, or a flat cap as at an airport." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["dome", "flat"], default: "dome",
      labels: { dome: { de: "Gewölbt", en: "Dome" }, flat: { de: "Flach", en: "Flat" } },
      describe: { de: "Gewölbt: ein runder, nach oben gewölbter Fuß von 0,32 m. Flach: eine dünne runde Platte von 0,34 m.", en: "Dome: a round foot of 0.32 m that rises to the post. Flat: a thin round plate of 0.34 m." } },
    metal: { type: "color", label: { de: "Metall", en: "Metal" }, default: "#b08a3a",
      describe: { de: "Farbe der Pfosten: Messing #b08a3a, Chrom #c8c8cc, Schwarz #2a2a2c.", en: "Colour of the posts: brass #b08a3a, chrome #c8c8cc, black #2a2a2c." } },
    colour: { type: "color", label: { de: "Kordel", en: "Rope" }, default: "#7a1a24",
      describe: { de: "Farbe der Kordel oder des Gurtbands: Weinrot #7a1a24, Königsblau #1e3a7a, Schwarz #1e1e22, Grün #1e4a30.", en: "Colour of the rope or the belt: wine red #7a1a24, royal blue #1e3a7a, black #1e1e22, green #1e4a30." } },
  },
  presets: {
    museum: { label: { de: "Museum", en: "Museum" }, values: { posts: 2, spacing: 1.8 } },
    cinema: { label: { de: "Kino", en: "Cinema" }, values: { posts: 4, top: "urn", colour: "#1e3a7a", sag: 0.25 } },
    airport: { label: { de: "Flughafen", en: "Airport" }, values: { posts: 3, spacing: 2.2, line: "belt", top: "flat", base: "flat", metal: "#c8c8cc", colour: "#1e1e22" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 2 },
  build(p) {
    // Draw calls: the metal of posts, caps and clips, and the rope or belt. The posts are drawn solid but are tubes on a
    // weighted foot, hence the low density (about 7 kg a post)
    const t = new Parts(), H = p.height, belt = p.line === "belt";
    const metall = material("metal", p.metal, 1, 1400);
    const kordel = material("paint", p.colour, 1, 300, { plain: true });
    const R = 0.025, hy = H - (p.top === "flat" ? 0.06 : 0.11);
    const xs = Array.from({ length: p.posts }, (_, i) => (i - (p.posts - 1) / 2) * p.spacing);

    // One turned stanchion: foot, shaft, a ring (rope) or cassette collar (belt) at hy, a neck ring and the top
    const fuss: [number, number][] = p.base === "dome"
      ? [[0, 0], [0.16, 0], [0.16, 0.012], [0.135, 0.03], [0.09, 0.048], [0.045, 0.058], [R + 0.006, 0.066], [R, 0.075]]
      : [[0, 0], [0.17, 0], [0.17, 0.016], [0.06, 0.02], [R + 0.008, 0.03], [R, 0.04]];
    const ring: [number, number][] = belt
      ? [[R, hy - 0.05], [0.04, hy - 0.045], [0.04, hy + 0.045], [R, hy + 0.05]]
      : [[R, hy - 0.016], [0.036, hy - 0.012], [0.036, hy + 0.012], [R, hy + 0.016]];
    const kopf: [number, number][] = p.top === "ball"
      ? [[R, H - 0.085], [0.034, H - 0.08], [0.034, H - 0.07], [0.012, H - 0.064],
        ...Array.from({ length: 9 }, (_, k): [number, number] => { const a = -Math.PI / 2 + (Math.PI * k) / 8; return [0.034 * Math.cos(a) + 1e-4, H - 0.034 + 0.034 * Math.sin(a)]; })]
      : p.top === "urn"
        ? [[R, H - 0.1], [0.034, H - 0.095], [0.034, H - 0.085], [0.014, H - 0.08], [0.03, H - 0.06], [0.036, H - 0.045],
          [0.03, H - 0.03], [0.016, H - 0.022], [0.02, H - 0.016], [0.012, H - 0.006], [0, H]]
        : [[R, H - 0.02], [0.04, H - 0.018], [0.04, H], [0, H]];
    for (const x of xs) t.add(metall, turned([...fuss, ...ring, ...kopf], 24, x, 0, 0));

    // Between each pair of posts: a rope that hangs from end caps at the rings, or a belt from cassette to cassette
    for (let i = 0; i + 1 < xs.length; i++) {
      const a = xs[i] + 0.036, b = xs[i + 1] - 0.036, mid = (a + b) / 2, half = (b - a) / 2;
      if (belt) {
        t.add(kordel, new BoxGeometry(b - a, 0.05, 0.004).translate(mid, hy, 0));
        // The clip that holds the belt's end in the next post's cassette
        t.add(metall, new BoxGeometry(0.02, 0.056, 0.012).translate(b - 0.008, hy, 0));
        continue;
      }
      // A hook down from the ring, a cap along the rope, then the rope as a parabola, lowest by `sag` in the middle
      const capL = 0.055, y0 = hy - 0.035;
      const ends: [number, number][] = [[a + 0.003, 1], [b - 0.003, -1]];
      const curve = (u: number) => { const x = a + 0.003 + capL * 0.7 + u * (b - a - 0.006 - capL * 1.4); return new Vector3(x, y0 - capL * 0.5 - p.sag * (1 - ((x - mid) / half) ** 2), 0); };
      t.add(kordel, new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 17 }, (_, k) => curve(k / 16))), 40, 0.016, 8, false));
      for (const [x, s] of ends) {
        t.add(metall, new CylinderGeometry(0.004, 0.004, 0.03, 6).translate(x, hy - 0.02, 0));
        // The cap points from the hook along the start of the rope
        const end = curve(s > 0 ? 0 : 1), start = new Vector3(x, y0, 0), dir = end.clone().sub(start);
        const len = dir.length() + 0.01, cap = new CylinderGeometry(0.019, 0.015, len, 12);
        cap.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, -1, 0), dir.normalize()));
        t.add(metall, cap.translate(...start.clone().add(end).multiplyScalar(0.5).toArray() as [number, number, number]));
      }
    }
    return t.group();
  },
});
