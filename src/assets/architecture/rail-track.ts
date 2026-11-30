import { BoxGeometry, Shape, ShapeGeometry, Vector2, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const railTrack = defineAsset({
  id: "rail-track", category: "architecture",
  title: { de: "Gleis", en: "Rail track" },
  description: {
    de: "Ein Gleisstück entlang x, gerade oder im Bogen: zwei Schienen auf Unterlegplatten, Schwellen aus Holz oder Beton im gleichen Abstand und auf Wunsch ein Schotterbett. Stücke gleicher Spurweite schließen an den Enden aneinander an.",
    en: "A piece of railway track along x, straight or curved: two rails on tie plates, wooden or concrete sleepers at even spacing and an optional ballast bed. Pieces of the same gauge join at their ends.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2, max: 20, step: 0.1, default: 6, unit: "m",
      describe: { de: "Länge des Stücks entlang der Gleismitte: 6 m für ein Spielfeld, 12 bis 20 m für eine lange Gerade.", en: "Length of the piece along the track centre: 6 m for a game tile, 12 to 20 m for a long straight." } },
    gauge: { type: "number", label: { de: "Spurweite", en: "Gauge" }, min: 0.6, max: 1.676, step: 0.001, default: 1.435, unit: "m",
      describe: { de: "Abstand zwischen den Innenkanten der Schienen: 1,435 m Normalspur, 1 m Meterspur, 0,75 m Schmalspur, 0,6 m Feld- und Grubenbahn, 1,676 m Breitspur.", en: "Distance between the inner edges of the rails: 1.435 m standard gauge, 1 m metre gauge, 0.75 m narrow gauge, 0.6 m field and mine railways, 1.676 m broad gauge." } },
    curve: { type: "number", label: { de: "Bogen", en: "Curve" }, min: 0, max: 45, step: 1, default: 0, unit: "°",
      describe: { de: "Um wie viel Grad das Gleis über seine Länge abbiegt, zur Vorderseite hin: 0 gerade, 15° oder 30° für Bogenstücke, die sich zu einem Kreis fügen; der Radius bleibt mindestens dreimal so groß wie eine Schwelle lang ist. Für einen Bogen zur anderen Seite das Stück um 180° drehen.", en: "How many degrees the track turns over its length, towards the front: 0 straight, 15° or 30° for curve pieces that add up to a circle; the radius stays at least three sleeper lengths. For a curve to the other side, turn the piece by 180°." } },
    sleeperSpacing: { type: "number", label: { de: "Schwellenabstand", en: "Sleeper spacing" }, min: 0.5, max: 1, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Abstand der Schwellen von Mitte zu Mitte: 0,6 bis 0,65 m auf Hauptbahnen, 0,8 bis 1 m auf Feld- und Grubenbahnen; die Länge wird in gleiche Felder geteilt.", en: "Sleeper spacing centre to centre: 0.6 to 0.65 m on main lines, 0.8 to 1 m on field and mine railways; the length is split into equal bays." } },
    sleepers: { type: "choice", label: { de: "Schwellen", en: "Sleepers" }, options: ["wood", "concrete"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, concrete: { de: "Beton", en: "Concrete" } },
      describe: { de: "Holzschwellen, dunkel getränkt, oder hellgraue Betonschwellen, breiter und dicker.", en: "Wooden sleepers, dark with preservative, or light grey concrete sleepers, wider and thicker." } },
    ballast: { type: "boolean", default: true, label: { de: "Schotterbett", en: "Ballast" },
      describe: { de: "Ein Schotterbett mit geneigten Flanken, in dem die Schwellen halb liegen; ohne liegen sie direkt auf dem Boden wie bei einer Grubenbahn.", en: "A ballast bed with sloping sides that the sleepers sit half into; without it they lie on the ground, as on a mine railway." } },
    rust: { type: "number", label: { de: "Rost", en: "Rust" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Wie rostig Schienen und Platten sind: 0,3 auf einer befahrenen Strecke, 0,9 auf einem stillgelegten Gleis.", en: "How rusty the rails and plates are: 0.3 on a line in use, 0.9 on an abandoned track." } },
    color: { type: "color", label: { de: "Schwellenfarbe", en: "Sleeper colour" }, default: "#4a3a2c",
      describe: { de: "Farbe der Schwellen: Dunkelbraun für getränktes Holz, Hellgrau für Beton.", en: "Colour of the sleepers: dark brown for treated wood, light grey for concrete." } },
    ballastColour: { type: "color", label: { de: "Schotterfarbe", en: "Ballast colour" }, default: "#7a766e",
      describe: { de: "Farbe des Schotters: Grau für Granit, Rotbraun für Porphyr.", en: "Colour of the ballast: grey for granite, red-brown for porphyry." } },
  },
  presets: {
    mainline: { label: { de: "Hauptbahn", en: "Main line" }, values: { length: 12, sleepers: "concrete", sleeperSpacing: 0.6, rust: 0.3, color: "#a8a49c" } },
    "branch-curve": { label: { de: "Nebenbahn im Bogen", en: "Branch line curve" }, values: { curve: 30, rust: 0.55 } },
    "mine-track": { label: { de: "Grubenbahn", en: "Mine track" }, values: { length: 4, gauge: 0.6, sleeperSpacing: 0.8, ballast: false, rust: 0.85, color: "#5a4a38" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 20000, drawCalls: 3 },
  build(p) {
    const beton = p.sleepers === "concrete";
    const eisen = material("iron", "#5a5650", 1, undefined, { rust: p.rust });
    const schwelle = beton ? material("stone", p.color, 2) : material("wood", p.color, 1, undefined, { grain: "part" });
    const schotter = material("stone", p.ballastColour, 3);
    const t = new Parts();
    const L = p.length, G = p.gauge;
    // Rails and sleepers shrink with the gauge: a field railway has light rails and short sleepers
    const s = 0.55 + 0.45 * (G / 1.435);
    const sl = 1.4 * G + 0.6, sb = (beton ? 0.28 : 0.24) * s, sh = (beton ? 0.2 : 0.15) * s;
    const B = p.ballast ? 0.3 * s : 0, liegt = p.ballast ? B - sh * 0.5 : 0;
    // The bend: an arc of length L, its middle at the origin heading +x; the radius stays at least three sleeper lengths
    const th = Math.min((p.curve * Math.PI) / 180, L / (3 * sl)), R = th > 1e-4 ? L / th : Infinity;
    const sag = th > 1e-4 ? R * (1 - Math.cos(th / 2)) : 0;
    // A point d metres to the left (+z) of the centre line at u (0 to 1 along the track), at height y
    const punkt = (u: number, d: number, y: number) => {
      if (!isFinite(R)) return new Vector3((u - 0.5) * L, y, d);
      const f = (u - 0.5) * th;
      return new Vector3(R * Math.sin(f) - d * Math.sin(f), y, R * (1 - Math.cos(f)) + d * Math.cos(f) - sag / 2);
    };
    const winkel = (u: number) => -(u - 0.5) * th;
    const nu = Math.max(1, Math.ceil(((th * 180) / Math.PI) / 2));

    // A strip between two profile points (d, y) swept along the track: one flat face of a rail or the ballast
    const streifen = (a: [number, number], b: [number, number], aussen: [number, number]) =>
      grid(nu, 1, (u, v) => punkt(u, a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v), () => punkt(0.5, aussen[0], aussen[1]).sub(punkt(0.5, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)));
    // The ends of a profile: a flat cap at u = 0 facing back along the track and at u = 1 facing ahead. ShapeGeometry
    // faces +z; turned by -90° about y it faces -x with the profile's d along +z, the far end is mirrored
    const kappen = (m: ReturnType<typeof material>, profil: [number, number][], mitte: number) => {
      for (const u of [0, 1]) {
        const k = u === 0 ? 1 : -1, c = punkt(u, mitte, 0);
        const g = new ShapeGeometry(new Shape(profil.map(([d, y]) => new Vector2(k * (d - mitte), y)))).rotateY(-k * Math.PI / 2);
        t.add(m, g.rotateY(winkel(u)).translate(c.x, 0, c.z));
      }
    };

    // Ballast: a flat top 0.4 m wider than the sleepers, sides sloping out 1:1.5
    const bt = sl / 2 + 0.4 * s, bf = bt + B * 1.5;
    const bett: [number, number][] = [[-bf, 0], [bf, 0], [bt, B], [-bt, B]];
    if (p.ballast) {
      t.add(schotter, streifen([-bt, B], [bt, B], [0, B + 1]));
      t.add(schotter, streifen([bt, B], [bf, 0], [bf + 1, B]));
      t.add(schotter, streifen([-bf, 0], [-bt, B], [-bf - 1, B]));
      kappen(schotter, bett, 0);
    }

    // Sleepers at even spacing; the outer ones half a bay from the ends, so pieces join at the same spacing
    const n = Math.max(2, Math.round(L / p.sleeperSpacing));
    const rh = 0.172 * s, rf = 0.15 * s, rk = 0.072 * s, plate = 0.016 * s;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, c = punkt(u, 0, 0), w = winkel(u);
      const g = beton ? rounded(sb, sh, sl, 0.012) : grained(rounded(sb, sh, sl, 0.008, 0, 0, 0, 1), "z");
      t.add(schwelle, g.rotateY(w).translate(c.x, liegt + sh / 2, c.z));
      // Tie plates under each rail foot
      for (const k of [-1, 1]) {
        const q = punkt(u, k * (G / 2 + rk / 2), 0);
        t.add(eisen, new BoxGeometry(sb * 0.75, plate, rf * 1.9).rotateY(w).translate(q.x, liegt + sh + plate / 2, q.z));
      }
    }

    // Rails: a flat-bottom profile (foot, web, head) swept along the track, the head's inner edge at ±G/2
    const y0 = liegt + sh + plate;
    for (const k of [-1, 1]) {
      const m = k * (G / 2 + rk / 2);
      const prof: [number, number][] = [
        [-rf / 2, 0], [rf / 2, 0], [rf / 2, 0.012 * s], [0.012 * s, 0.03 * s], [0.008 * s, 0.04 * s], [0.008 * s, rh - 0.05 * s],
        [rk / 2, rh - 0.04 * s], [rk / 2, rh], [-rk / 2, rh], [-rk / 2, rh - 0.04 * s], [-0.008 * s, rh - 0.05 * s], [-0.008 * s, 0.04 * s],
        [-0.012 * s, 0.03 * s], [-rf / 2, 0.012 * s],
      ].map(([d, y]) => [d, y] as [number, number]);
      for (let i = 0; i < prof.length; i++) {
        const a = prof[i], b = prof[(i + 1) % prof.length];
        // Outward: the profile is counter-clockwise, so the normal of edge a → b points to its right
        const nd = b[1] - a[1], ny = -(b[0] - a[0]);
        t.add(eisen, streifen([m + a[0], y0 + a[1]], [m + b[0], y0 + b[1]], [m + (a[0] + b[0]) / 2 + nd, y0 + (a[1] + b[1]) / 2 + ny]));
      }
      kappen(eisen, prof.map(([d, y]) => [m + d, y0 + y] as [number, number]), m);
    }
    return t.group();
  },
});
