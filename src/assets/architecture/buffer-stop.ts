import { BoxGeometry, ExtrudeGeometry, Shape, Vector2 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const bufferStop = defineAsset({
  id: "buffer-stop", category: "architecture",
  title: { de: "Prellbock", en: "Buffer stop" },
  description: {
    de: "Das Ende eines Gleises: ein kurzes gerades Gleisstück entlang x, an seinem hinteren Ende (+x) ein Prellbock mit einem roten Querbalken nach −x, auf Wunsch mit Puffern, getragen von einem Gestell aus Schienen oder einem Stapel Schwellen. Passt an ein Gleisstück gleicher Spurweite.",
    en: "The end of a track: a short straight piece of track along x with a buffer stop at its far end (+x), a red headstock facing −x, optionally with buffers, carried by a frame of rails or a stack of sleepers. Joins a rail track piece of the same gauge.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2, max: 8, step: 0.1, default: 3, unit: "m",
      describe: { de: "Länge des Gleisstücks samt Prellbock entlang x: 2 m für ein kurzes Ende, 3 m üblich, 6 bis 8 m mit Auslauf davor.", en: "Length of the piece of track with the buffer stop along x: 2 m for a short end, 3 m usual, 6 to 8 m with some run-out in front." } },
    gauge: { type: "number", label: { de: "Spurweite", en: "Gauge" }, min: 0.6, max: 1.676, step: 0.001, default: 1.435, unit: "m",
      describe: { de: "Abstand zwischen den Innenkanten der Schienen, wie beim Gleis: 1,435 m Normalspur, 1 m Meterspur, 0,6 m Feld- und Grubenbahn.", en: "Distance between the inner edges of the rails, as on the rail track: 1.435 m standard gauge, 1 m metre gauge, 0.6 m field and mine railways." } },
    bufferHeight: { type: "number", label: { de: "Pufferhöhe", en: "Buffer height" }, min: 0.4, max: 1.1, step: 0.01, default: 1.05, unit: "m",
      describe: { de: "Höhe der Puffermitte über der Schienenoberkante: etwa 1,05 m bei der Normalspur, 0,7 m bei der Meterspur, 0,45 m bei einer Grubenbahn.", en: "Height of the buffer centres above the top of the rails: about 1.05 m on standard gauge, 0.7 m on metre gauge, 0.45 m on a mine railway." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["frame", "block"], default: "frame",
      labels: { frame: { de: "Schienengestell", en: "Rail frame" }, block: { de: "Schwellenstapel", en: "Sleeper stack" } },
      describe: { de: "Ein Gestell aus Schienen mit zwei Streben nach hinten, oder ein Block aus quer gestapelten Schwellen hinter dem Balken.", en: "A frame of rails with two struts slanting back, or a block of sleepers stacked crosswise behind the headstock." } },
    buffers: { type: "choice", label: { de: "Puffer", en: "Buffers" }, options: ["two", "centre", "none"], default: "two",
      labels: { two: { de: "zwei", en: "two" }, centre: { de: "einer in der Mitte", en: "one in the middle" }, none: { de: "keine", en: "none" } },
      describe: { de: "Zwei Puffer im Abstand von 1,75 m bei der Normalspur (er schrumpft mit der Spurweite), ein Mittelpuffer wie bei Feldbahnen, oder nur der blanke Balken.", en: "Two buffers 1.75 m apart on standard gauge (closer on narrower gauges), one centre buffer as on field railways, or only the bare headstock." } },
    sleepers: { type: "choice", label: { de: "Schwellen", en: "Sleepers" }, options: ["wood", "concrete"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, concrete: { de: "Beton", en: "Concrete" } },
      describe: { de: "Holzschwellen oder Betonschwellen wie beim Gleis; der Schwellenstapel ist aus derselben Art.", en: "Wooden or concrete sleepers as on the rail track; the sleeper stack is made of the same kind." } },
    ballast: { type: "boolean", default: true, label: { de: "Schotterbett", en: "Ballast" },
      describe: { de: "Ein Schotterbett wie beim Gleis, damit die Schienen auf gleicher Höhe anschließen; ohne liegen die Schwellen auf dem Boden.", en: "A ballast bed as on the rail track, so the rails join at the same height; without it the sleepers lie on the ground." } },
    rust: { type: "number", label: { de: "Rost", en: "Rust" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Wie rostig Schienen, Gestell und Puffer sind: 0,3 auf einem Bahnhof in Betrieb, 0,9 an einem stillgelegten Abstellgleis.", en: "How rusty the rails, frame and buffers are: 0.3 at a station in use, 0.9 on an abandoned siding." } },
    color: { type: "color", label: { de: "Balkenfarbe", en: "Headstock colour" }, default: "#b0302a",
      describe: { de: "Anstrich des Querbalkens: Rot ist üblich, Gelb oder Weiß an Werksgleisen.", en: "Paint of the headstock: red is usual, yellow or white on industrial sidings." } },
    sleeperColour: { type: "color", label: { de: "Schwellenfarbe", en: "Sleeper colour" }, default: "#4a3a2c",
      describe: { de: "Farbe der Schwellen: Dunkelbraun für getränktes Holz, Hellgrau für Beton.", en: "Colour of the sleepers: dark brown for treated wood, light grey for concrete." } },
    ballastColour: { type: "color", label: { de: "Schotterfarbe", en: "Ballast colour" }, default: "#7a766e",
      describe: { de: "Farbe des Schotters: Grau für Granit, Rotbraun für Porphyr.", en: "Colour of the ballast: grey for granite, red-brown for porphyry." } },
  },
  presets: {
    station: { label: { de: "Bahnhof", en: "Station" }, values: { sleepers: "concrete", rust: 0.3, sleeperColour: "#a8a49c" } },
    "sleeper-stack": { label: { de: "Schwellenstapel", en: "Sleeper stack" }, values: { style: "block", buffers: "none", rust: 0.7, color: "#c8a030" } },
    "mine-stop": { label: { de: "Grubenbahn", en: "Mine track" }, values: { length: 2, gauge: 0.6, bufferHeight: 0.45, buffers: "centre", ballast: false, rust: 0.85, sleeperColour: "#5a4a38" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    const beton = p.sleepers === "concrete";
    const eisen = material("iron", "#5a5650", 1, undefined, { rust: p.rust });
    const schwelle = beton ? material("stone", p.sleeperColour, 2) : material("wood", p.sleeperColour, 1, undefined, { grain: "part" });
    const schotter = material("stone", p.ballastColour, 3);
    const farbe = material("metal", p.color);
    const t = new Parts();
    const L = p.length, G = p.gauge;
    // The same sizes as the rail track, so the rails join at the same height and spacing
    const s = 0.55 + 0.45 * (G / 1.435);
    const sl = 1.4 * G + 0.6, sb = (beton ? 0.28 : 0.24) * s, sh = (beton ? 0.2 : 0.15) * s;
    const B = p.ballast ? 0.3 * s : 0, liegt = p.ballast ? B - sh * 0.5 : 0;
    const rh = 0.172 * s, rf = 0.15 * s, rk = 0.072 * s, plate = 0.016 * s;
    const y0 = liegt + sh + plate, oben = y0 + rh;
    // A profile of (d, y) points (d to the left, +z) drawn along x over the whole length
    const strang = (profil: [number, number][]) =>
      new ExtrudeGeometry(new Shape(profil.map(([d, y]) => new Vector2(-d, y))), { depth: L, bevelEnabled: false })
        .rotateY(Math.PI / 2).translate(-L / 2, 0, 0);

    // Ballast: a flat top 0.4 m wider than the sleepers, sides sloping out 1:1.5
    if (p.ballast) {
      const bt = sl / 2 + 0.4 * s, bf = bt + B * 1.5;
      t.add(schotter, strang([[-bf, 0], [bf, 0], [bt, B], [-bt, B]]));
    }

    // Sleepers half a bay from the ends at the rail track's default spacing, tie plates under each rail
    const n = Math.max(2, Math.round(L / 0.65));
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * L;
      const g = beton ? rounded(sb, sh, sl, 0.012) : grained(rounded(sb, sh, sl, 0.008, 0, 0, 0, 1), "z");
      t.add(schwelle, g.translate(x, liegt + sh / 2, 0));
      for (const k of [-1, 1]) t.add(eisen, new BoxGeometry(sb * 0.75, plate, rf * 1.9).translate(x, liegt + sh + plate / 2, k * (G / 2 + rk / 2)));
    }

    // Rails: the rail track's flat-bottom profile, the head's inner edge at ±G/2
    const prof: [number, number][] = [
      [-rf / 2, 0], [rf / 2, 0], [rf / 2, 0.012 * s], [0.012 * s, 0.03 * s], [0.008 * s, 0.04 * s], [0.008 * s, rh - 0.05 * s],
      [rk / 2, rh - 0.04 * s], [rk / 2, rh], [-rk / 2, rh], [-rk / 2, rh - 0.04 * s], [-0.008 * s, rh - 0.05 * s], [-0.008 * s, 0.04 * s],
      [-0.012 * s, 0.03 * s], [-rf / 2, 0.012 * s],
    ];
    for (const k of [-1, 1]) {
      const m = k * (G / 2 + rk / 2);
      t.add(eisen, strang(prof.map(([d, y]) => [m + d, y0 + y] as [number, number])));
    }

    // Headstock: a painted beam facing −x, its centre at buffer height; the frame or stack behind it reaches back
    // about as far as the beam is high, at most 60 % of the length
    const hb = 0.32 * s, db = 0.3 * s, yb = oben + p.bufferHeight;
    const bs = p.buffers === "two" ? 1.75 * (G / 1.435) : 0;
    const wb = Math.max(sl * 0.85, bs + 0.55 * s);
    const tiefe = Math.min(0.9 * p.bufferHeight, 0.6 * L - db);
    const hinten = L / 2 - 0.05, xf = hinten - tiefe - db;
    t.add(farbe, rounded(db, hb, wb, 0.015, xf + db / 2, yb, 0));

    if (p.style === "frame") {
      // Per rail: an upright behind the beam standing on the rail, and a strut from its top back down to the rail
      const pw = 0.09 * s, top = yb + hb / 2;
      for (const k of [-1, 1]) {
        const z = k * (G / 2 + rk / 2), xp = xf + db + pw / 2;
        t.add(eisen, rounded(pw, top - oben, pw, 0.01, xp, (top + oben) / 2, z));
        const ax = xp, ay = top - pw / 2, bx = hinten - pw / 2, by = oben + pw / 2;
        const lang = Math.hypot(bx - ax, by - ay);
        t.add(eisen, rounded(lang + pw, pw, pw, 0.01).rotateZ(Math.atan2(by - ay, bx - ax)).translate((ax + bx) / 2, (ay + by) / 2, z));
      }
      // A cross tie between the strut feet
      t.add(eisen, rounded(pw, pw, G + rk, 0.01, hinten - pw / 2, oben + pw / 2, 0));
    } else {
      // Sleepers stacked crosswise from the sleeper tops to the beam top, the rails run into the stack; each layer
      // lies on the one below, the first row leans on the beam, narrow joints between the rows
      const unten = liegt + sh, top = yb + hb / 2;
      const lagen = Math.max(1, Math.round((top - unten) / sh)), lh = (top - unten) / lagen;
      const reihen = Math.max(1, Math.round((hinten - (xf + db)) / sb)), rb = (hinten - (xf + db)) / reihen;
      for (let j = 0; j < lagen; j++) for (let i = 0; i < reihen; i++) {
        const g = beton ? rounded(rb * 0.97, lh, sl, 0.012) : grained(rounded(rb * 0.97, lh, sl, 0.008, 0, 0, 0, 1), "z");
        t.add(schwelle, g.translate(xf + db + (i + 0.485) * rb, unten + (j + 0.5) * lh, 0));
      }
    }

    // Buffers: a base plate, a casing, a plunger and a round head, turned along −x out of the beam
    const zs = p.buffers === "two" ? [-bs / 2, bs / 2] : p.buffers === "centre" ? [0] : [];
    const pr: [number, number][] = [[0, 0], [0.13, 0], [0.13, 0.025], [0.085, 0.025], [0.085, 0.24], [0.06, 0.24], [0.06, 0.36],
      [0.17, 0.36], [0.18, 0.39], [0.16, 0.41], [0, 0.42]].map(([r, y]) => [r * s, y * s] as [number, number]);
    for (const z of zs) t.add(eisen, turned(pr, 16).rotateZ(Math.PI / 2).translate(xf, yb, z));
    return t.group();
  },
});
