import { BoxGeometry, CylinderGeometry, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

const TAU = Math.PI * 2;
// A superellipse coordinate: square-ish sections with rounded corners
const sup = (c: number) => Math.sign(c) * Math.sqrt(Math.abs(c));
const cap = (d: number, r: number) => (d < r ? Math.sqrt(Math.max(0, 1 - ((r - d) / r) ** 2)) : 1);

// A padded band along the path P(t), t from 0 to 1: `side` points across its width, w(t) and th(t) are width and
// thickness; it tapers to nothing at both ends, so no open end shows
const band = (P: (t: number) => Vector3, side: Vector3, w: (t: number) => number, th: (t: number) => number, nv = 24) => {
  const frame = (t: number) => {
    const T = P(Math.min(1, t + 0.01)).sub(P(Math.max(0, t - 0.01))).normalize();
    const S = side.clone().sub(T.clone().multiplyScalar(side.dot(T))).normalize();
    return { S, N: new Vector3().crossVectors(T, S) };
  };
  const at = (u: number, t: number) => {
    const { S, N } = frame(t), a = TAU * u, e = Math.sqrt(Math.min(1, t / 0.04, (1 - t) / 0.04));
    return P(t).add(S.multiplyScalar((w(t) / 2) * e * sup(Math.cos(a)))).add(N.multiplyScalar((th(t) / 2) * e * sup(Math.sin(a))));
  };
  return grid(12, nv, at, (q) => q.clone().sub(P(0.5)));
};

export const backpack = defineAsset({
  id: "backpack", category: "props",
  title: { de: "Rucksack", en: "Backpack" },
  description: {
    de: "Ein Rucksack aus Stoff, der aufrecht steht, die Trageriemen hinten: ein Wanderrucksack mit Deckel, der sich aufklappen lässt, Kompressionsriemen und Schnallen vorn, oder ein Tagesrucksack mit runder Kuppe und Reißverschluss. Auf Wunsch mit Vordertasche, Hüftgurt und einer Schlafrolle unter dem Boden. Für Wanderer, Lager, Schulen und Bahnhöfe.",
    en: "A fabric backpack standing upright with the shoulder straps at the back: a hiking pack with a lid that opens, compression straps and buckles on the front, or a daypack with a round top and a zip. If wanted with a front pocket, a hip belt and a bedroll under the bottom. For hikers, camps, schools and stations.",
  },
  params: {
    style: { type: "choice", label: { de: "Art", en: "Style" }, options: ["hiking", "daypack"],
      labels: { hiking: { de: "Wanderrucksack", en: "Hiking pack" }, daypack: { de: "Tagesrucksack", en: "Daypack" } }, default: "hiking",
      describe: { de: "Wanderrucksack: flach oben mit einem Deckel, der vorn überhängt, und zwei Riemen mit Schnallen vorn; Tagesrucksack: oben rund, mit einem Reißverschluss im Bogen über die Kuppe.", en: "Hiking pack: flat on top with a lid that hangs over the front and two straps with buckles on the front; daypack: round on top, with a zip in an arch over the dome." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.35, max: 0.85, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Höhe des Packsacks ohne Deckel: 0,42 m ein Schulrucksack, 0,5 m ein Tagesrucksack, 0,62 m ein Wanderrucksack, 0,8 m ein großer Trekkingrucksack.", en: "Height of the pack without the lid: 0.42 m a school bag, 0.5 m a daypack, 0.62 m a hiking pack, 0.8 m a large trekking pack." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.24, max: 0.4, step: 0.01, default: 0.32, unit: "m",
      describe: { de: "Breite von Seite zu Seite: 0,26 m schmal, 0,32 m üblich, 0,38 m ein breiter Rucksack. Oben ist er etwas schmaler.", en: "Width from side to side: 0.26 m slim, 0.32 m usual, 0.38 m a wide pack. It narrows a little towards the top." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.14, max: 0.32, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Tiefe vom Rücken bis vorn: 0,16 m ein flacher Schulrucksack, 0,22 m üblich, 0,3 m prall gepackt. Vorn wölbt er sich in der Mitte etwas vor.", en: "Depth from the back to the front: 0.16 m a flat school bag, 0.22 m usual, 0.3 m packed full. The front bulges a little in the middle." } },
    pocket: { type: "boolean", label: { de: "Vordertasche", en: "Front pocket" }, default: true,
      describe: { de: "Eine flache Tasche unten vorn mit Reißverschluss.", en: "A flat pocket low on the front with a zip." } },
    hipbelt: { type: "boolean", label: { de: "Hüftgurt", en: "Hip belt" }, default: true,
      describe: { de: "Zwei gepolsterte Flügel des Hüftgurts unten am Rücken, offen, mit den Schnallenhälften an den Enden.", en: "The two padded wings of the hip belt low on the back, unbuckled, with the buckle halves at their ends." } },
    bedroll: { type: "boolean", label: { de: "Schlafrolle", en: "Bedroll" }, default: false,
      describe: { de: "Eine Rolle (Schlafsack oder Matte, 0,15 m dick) mit zwei Riemen unter dem Boden; der Rucksack steht dann auf ihr.", en: "A roll (sleeping bag or mat, 0.15 m thick) strapped under the bottom with two straps; the pack then stands on it." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8452e",
      describe: { de: "Farbe des Stoffs: Rot #b8452e, Blau #2f5a8a, Oliv #5a6a3a, Senfgelb #d0a030.", en: "Colour of the fabric: red #b8452e, blue #2f5a8a, olive #5a6a3a, mustard #d0a030." } },
    trim: { type: "color", label: { de: "Besatz", en: "Trim" }, default: "#2e3238",
      describe: { de: "Farbe der Riemen, des Rückenpolsters, des Hüftgurts und der Reißverschlüsse: Anthrazit #2e3238, Schwarz #1c1c1e, Graugrün #3c4430.", en: "Colour of the straps, the back pad, the hip belt and the zips: charcoal #2e3238, black #1c1c1e, grey-green #3c4430." } },
    fittings: { type: "color", label: { de: "Schnallen", en: "Buckles" }, default: "#1c1c1c",
      describe: { de: "Farbe der Schnallen und Zipper aus Kunststoff: Schwarz #1c1c1c, Grau #8a8e92, Orange #e07a26.", en: "Colour of the plastic buckles and zip pullers: black #1c1c1c, grey #8a8e92, orange #e07a26." } },
  },
  presets: {
    trekking: { label: { de: "Trekking", en: "Trekking" }, values: { height: 0.78, width: 0.34, depth: 0.26, bedroll: true, colour: "#2f5a8a", fittings: "#e07a26" } },
    daypack: { label: { de: "Tagesrucksack", en: "Daypack" }, values: { style: "daypack", height: 0.48, width: 0.3, depth: 0.19, hipbelt: false, colour: "#2f5a8a" } },
    school: { label: { de: "Schulrucksack", en: "School bag" }, values: { style: "daypack", height: 0.42, width: 0.3, depth: 0.16, hipbelt: false, colour: "#d0a030", trim: "#1c1c1e" } },
    army: { label: { de: "Armee", en: "Army" }, values: { height: 0.66, width: 0.36, depth: 0.24, colour: "#5a6a3a", trim: "#3c4430" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 120 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const t = new Parts(), W = p.width, D = p.depth, H = p.height, hiking = p.style === "hiking";
    // Packed: about 8 kg in a 45-litre pack
    const stoff = material("paint", p.colour, 1, 190), besatz = material("paint", p.trim, 1, 300), kunst = material("plastic", p.fittings);
    // The bedroll lies under the bottom along x; the pack stands on it
    const Rr = 0.075, yb = p.bedroll ? 2 * Rr - 0.012 : 0, yt = yb + H;
    // Bottom and top round off over rb and rt; the daypack's top is a dome
    const rb = 0.04, rt = hiking ? 0.035 : Math.min(0.13, W * 0.4);
    const level = (v: number) => yb + H * (0.5 - 0.5 * Math.cos(Math.PI * v));
    const shrink = (y: number) => cap(y - yb, rb) * cap(yt - y, rt);
    const halfX = (y: number) => (W / 2) * (1 - 0.07 * (y - yb) / H);
    // The front bulges in the middle, the back is flat
    const front = (y: number) => (D / 2) * (1 + 0.16 * Math.sin(Math.PI * (y - yb) / H));
    const body = (a: number, y: number) => {
      const k = shrink(y), s = Math.sin(a);
      return new Vector3(halfX(y) * k * sup(Math.cos(a)), y, (s > 0 ? front(y) : D / 2) * k * sup(s));
    };
    // The front surface at x and y
    const frontZ = (x: number, y: number) => {
      const k = shrink(y), r = Math.min(1, Math.abs(x) / (halfX(y) * k || 1));
      return front(y) * k * Math.pow(1 - r ** 4, 0.25);
    };
    t.add(stoff, grid(40, 40, (u, v) => body(TAU * u, level(v)), (q) => new Vector3(q.x, 0, q.z)));

    // Back pad, and the shoulder straps from its top, bowing out and running down to its lower corners
    const padTop = yt - (hiking ? 0.05 : rt + 0.02), padBot = yb + 0.06, zp = -D / 2 - 0.006;
    t.add(besatz, rounded(W * 0.62, padTop - padBot, 0.026, 0.01, 0, (padTop + padBot) / 2, zp));
    const zs = zp - 0.013;
    for (const s of [-1, 1]) {
      const P = (q: number) => new Vector3(s * (0.045 + (W * 0.3 - 0.045) * q), padTop - 0.01 - (padTop - padBot - 0.04) * q, zs + 0.004 - 0.06 * Math.sin(Math.PI * q * 0.85));
      t.add(besatz, band(P, new Vector3(1, 0, 0), (q) => 0.065 - 0.035 * Math.max(0, (q - 0.65) / 0.35), (q) => 0.022 - 0.016 * Math.max(0, (q - 0.65) / 0.35)));
    }
    if (p.hipbelt) {
      // Two wings from the pad's lower sides, out and round behind; the buckle halves at their ends
      const yh = padBot + 0.05;
      for (const s of [-1, 1]) {
        const p0 = new Vector3(s * W * 0.24, yh, zs), p1 = new Vector3(s * (W / 2 + 0.05), yh, zs), p2 = new Vector3(s * (W / 2 + 0.01), yh, zs - 0.13);
        const P = (q: number) => p0.clone().multiplyScalar((1 - q) ** 2).add(p1.clone().multiplyScalar(2 * q * (1 - q))).add(p2.clone().multiplyScalar(q * q));
        t.add(besatz, band(P, new Vector3(0, 1, 0), (q) => 0.1 - 0.04 * q, (q) => 0.024 - 0.012 * q));
        t.add(kunst, rounded(0.016, 0.04, 0.04, 0.004, s * (W / 2 + 0.012), yh, zs - 0.15));
      }
    }

    if (p.pocket) {
      // A flat pocket low on the front, its back sunk into the bulge, a zip across its top
      const ph = H * 0.32, py = yb + 0.03 + ph / 2, pd = 0.06, zb = frontZ(0, py) - 0.025;
      t.add(stoff, rounded(W * 0.66, ph, pd, 0.022, 0, py, zb + pd / 2));
      t.add(besatz, new BoxGeometry(W * 0.56, 0.008, 0.004).translate(0, py + ph / 2 - 0.03, zb + pd + 0.001));
      t.add(kunst, new BoxGeometry(0.012, 0.03, 0.006).translate(W * 0.2, py + ph / 2 - 0.045, zb + pd + 0.003));
    }

    if (hiking) {
      // Two compression straps up the front to buckles just under the lid's front flap
      const y0 = yb + 0.03 + H * 0.32 - 0.02, y1 = yt - 0.105;
      for (const s of [-1, 1]) {
        const x = s * W * 0.22;
        t.add(besatz, grid(1, 16, (u, v) => {
          const xx = x + (u - 0.5) * 0.025, y = y0 + (y1 - y0) * v;
          return new Vector3(xx, y, frontZ(xx, y) + 0.002);
        }, () => new Vector3(0, 0, 1)));
        t.add(kunst, rounded(0.034, 0.04, 0.01, 0.003, x, y1 + 0.018, frontZ(x, y1 + 0.018) + 0.005));
      }
      // The lid: a pillow over the top and a flap hanging over the front, hinged at the back of the top
      const lid = t.moving("lid", 0, yt, -D / 2), lh = 0.07;
      lid.add(stoff, rounded(W * 1.04, lh, D * 1.08, 0.03, 0, yt + lh / 2 - 0.015, 0.01));
      lid.add(stoff, rounded(W * 0.86, 0.08, 0.025, 0.01, 0, yt - 0.03, frontZ(0, yt - 0.03) + 0.004));
    } else {
      // Daypack: a zip in an arch from the front corners over the dome, a puller on it and a grab loop at the back
      const v0 = 0.3, on = (a: number, v: number, off: number) => {
        const q = body(a, level(v)), da = body(a + 0.01, level(v)).sub(body(a - 0.01, level(v)));
        const dv = body(a, level(v + 0.01)).sub(body(a, level(v - 0.01)));
        const n = new Vector3().crossVectors(da, dv).normalize();
        return q.add(n.multiplyScalar(n.x * q.x + n.z * q.z < 0 ? -off : off));
      };
      for (const a0 of [Math.PI / 2 - 0.55, Math.PI / 2 + 0.55])
        t.add(besatz, grid(1, 30, (u, v) => on(a0 + (u - 0.5) * 0.05, v0 + (0.97 - v0) * v, 0.004), (q) => new Vector3(q.x, 0.3, q.z)));
      const pull = on(Math.PI / 2 - 0.55, 0.72, 0.008);
      t.add(kunst, new BoxGeometry(0.012, 0.03, 0.006).translate(pull.x, pull.y, pull.z));
      const yl = yt - rt * 0.45, zl = -(D / 2) * shrink(yl) - 0.003;
      t.add(besatz, new TorusGeometry(0.025, 0.006, 6, 12, Math.PI).translate(0, yl, zl));
    }

    if (p.bedroll) {
      // The roll under the bottom with two straps round it, running up to the pack
      const len = W + 0.08;
      t.add(stoff, new CylinderGeometry(Rr, Rr, len, 24).rotateZ(Math.PI / 2).translate(0, Rr, 0));
      for (const s of [-1, 1]) {
        t.add(besatz, new CylinderGeometry(Rr + 0.004, Rr + 0.004, 0.025, 24, 1, true).rotateZ(Math.PI / 2).translate(s * W * 0.3, Rr, 0));
        t.add(besatz, new BoxGeometry(0.025, 0.05, 0.006).translate(s * W * 0.3, 2 * Rr + 0.01, -Rr * 0.3));
      }
    }
    return t.group();
  },
});
