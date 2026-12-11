import { TorusGeometry, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const saddleRack = defineAsset({
  id: "saddle-rack", category: "props",
  title: { de: "Sattelbock", en: "Saddle rack" },
  description: {
    de: "Ein Sattelbock aus Holz für Stall und Sattelkammer: ein Firstbalken mit zwei schrägen Brettern wie ein kleines Dach, an jedem Ende zwei seitlich gespreizte Beine mit Querbrett, unten eine Längsstrebe. Darauf liegt ein Sattel, Englisch mit flachem Sitz und runden Sattelblättern oder Western mit Horn und eckigen Fendern, wahlweise auf einer Satteldecke, mit Steigbügeln an den Riemen und einem Sattelgurt über dem Sitz.",
    en: "A wooden saddle rack for the stable and the tack room: a ridge beam with two sloping boards like a small roof, at each end two legs spread sideways with a cross board, a long rail below. On it lies a saddle, English with a flat seat and round flaps or Western with a horn and square skirts, optionally on a saddle pad, with stirrups on their leathers and a girth over the seat.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.7, max: 1, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Höhe des Firsts über dem Boden: 0,72 m ein niedriger Bock für Ponysättel, 0,85 m üblich, 1 m ein hoher Bock, unter dem die Steigbügel frei hängen.", en: "Height of the ridge above the floor: 0.72 m a low rack for pony saddles, 0.85 m usual, 1 m a tall rack with the stirrups hanging free below." } },
    saddle: { type: "number", label: { de: "Sattellänge", en: "Saddle length" }, min: 0.45, max: 0.65, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Länge des Sattels von hinten bis vorn, der Bock wächst mit: 0,45 m ein Ponysattel, 0,55 m ein Reitsattel, 0,65 m ein großer Westernsattel.", en: "Length of the saddle from back to front; the rack grows with it: 0.45 m a pony saddle, 0.55 m a riding saddle, 0.65 m a large Western saddle." } },
    splay: { type: "number", label: { de: "Spreizung", en: "Splay" }, min: 8, max: 22, step: 1, default: 14, unit: "°",
      describe: { de: "Wie weit sich jedes Bein seitlich aus der Senkrechten neigt: 8° steil und schmal, 14° üblich, 22° breit und standfest.", en: "How far each leg leans out sideways from vertical: 8° steep and narrow, 14° usual, 22° wide and steady." } },
    style: { type: "choice", label: { de: "Sattel", en: "Saddle" }, options: ["english", "western"], labels: { english: { de: "Englisch", en: "English" }, western: { de: "Western", en: "Western" } }, default: "english",
      describe: { de: "Art des Sattels: Englisch flach mit runden Sattelblättern, Western mit tiefem Sitz, hohem Hinterzwiesel, Horn vorn und eckigen Fendern.", en: "Kind of saddle: English flat with round flaps, Western with a deep seat, a high cantle, a horn at the front and square skirts." } },
    stirrups: { type: "choice", label: { de: "Steigbügel", en: "Stirrups" }, options: ["down", "run-up", "none"], labels: { down: { de: "hängend", en: "hanging" }, "run-up": { de: "hochgezogen", en: "run up" }, none: { de: "keine", en: "none" } }, default: "run-up",
      describe: { de: "Wie die Steigbügel hängen: hängend an den ganzen Riemen, hochgezogen bis unter den Sitz, wie man einen Sattel aufbewahrt, oder ganz abgenommen.", en: "How the stirrups hang: hanging on the full leathers, run up to just under the seat as a saddle is stored, or taken off." } },
    pad: { type: "boolean", label: { de: "Satteldecke", en: "Saddle pad" }, default: true,
      describe: { de: "Eine Satteldecke aus Stoff unter dem Sattel, vorn und hinten etwas länger: an im Alltag, aus bei einem frisch geputzten Sattel.", en: "A cloth saddle pad under the saddle, a little longer at the front and back: on in daily use, off for a freshly cleaned saddle." } },
    girth: { type: "boolean", label: { de: "Sattelgurt", en: "Girth" }, default: true,
      describe: { de: "Ein Sattelgurt quer über dem Sitz, der an beiden Seiten mit Schnallen herabhängt: an, wie er nach dem Reiten abgelegt wird, aus ohne Gurt.", en: "A girth laid across the seat, hanging down both sides with its buckles: on, as it is laid down after a ride, off without a girth." } },
    leather: { type: "color", label: { de: "Leder", en: "Leather" }, default: "#5e3218",
      describe: { de: "Farbe von Sattel, Riemen und Gurt: Dunkelbraun #5e3218, Hellbraun #8a5a32, Schwarz #222020.", en: "Colour of the saddle, leathers and girth: dark brown #5e3218, tan #8a5a32, black #222020." } },
    cloth: { type: "color", label: { de: "Decke", en: "Pad" }, default: "#2f4a6a",
      describe: { de: "Farbe der Satteldecke: Marineblau #2f4a6a, Weiß #d8d4c8, Weinrot #7a2a2a.", en: "Colour of the saddle pad: navy #2f4a6a, white #d8d4c8, burgundy #7a2a2a." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#a07a50",
      describe: { de: "Farbe des Bocks: Kiefer #a07a50, Eiche #7a5a3a, dunkel gebeizt #4a3424.", en: "Colour of the rack: pine #a07a50, oak #7a5a3a, dark stain #4a3424." } },
  },
  presets: {
    "english-saddle": { label: { de: "Englischer Sattel", en: "English saddle" }, values: { style: "english", stirrups: "run-up" } },
    "western-saddle": { label: { de: "Westernsattel", en: "Western saddle" }, values: { style: "western", saddle: 0.62, stirrups: "down", leather: "#8a5a32", cloth: "#7a2a2a", height: 0.95 } },
    "pony-saddle": { label: { de: "Ponysattel", en: "Pony saddle" }, values: { saddle: 0.45, height: 0.72, cloth: "#d8d4c8", girth: false } },
    "tack-room": { label: { de: "Sattelkammer", en: "Tack room" }, values: { pad: false, stirrups: "none", leather: "#222020", wood: "#4a3424", splay: 10 } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 1, 600, { grain: "part" }), leder = material("paint", p.leather, 1, 700);
    const stoff = material("paint", p.cloth, 1, 300), metall = material("metal", "#b8b8b4", 1, 2500);
    const t = new Parts(), W = p.style === "western", S = p.saddle, H = p.height, L = S + 0.2;
    const a = (35 * Math.PI) / 180, ta = Math.tan(a), bt = 0.02, bw = 0.11, xb = bw * Math.cos(a);

    // Roof: two boards sloping 35° down to both sides, their upper inner edges meeting at the ridge on top
    for (const s of [-1, 1]) {
      const g = rounded(bw, bt, L, 0.004, 0, 0, 0, 1).rotateZ(-s * a);
      g.translate(s * (Math.cos(a) * bw / 2 - Math.sin(a) * bt / 2), H - Math.sin(a) * bw / 2 - Math.cos(a) * bt / 2, 0);
      t.add(holz, grained(g, "z"));
    }
    // The ridge beam under the boards, its upper corners against their undersides
    const rb = 0.05, rh = 0.07, ytop = H - bt / Math.cos(a) - ta * rb / 2;
    t.add(holz, grained(rounded(rb, rh, L, 0.004, 0, ytop - rh / 2, 0, 1), "z"));

    // Legs: two at each end, spread sideways by the splay, from under the beam to the floor (built like the sawhorse)
    const lean = (p.splay * Math.PI) / 180, leg = 0.045, half = leg / 2, zl = L / 2 - 0.035;
    const len = (ytop - rh) / Math.cos(lean) + 0.001, xTop = rb / 2 - half, xFoot = xTop + len * Math.sin(lean);
    for (const s of [-1, 1]) for (const k of [-1, 1]) {
      const g = rounded(leg, len, leg, 0.004, 0, len / 2, 0, 1).rotateZ(s * lean);
      g.computeBoundingBox();
      g.translate(s * xFoot, -g.boundingBox!.min.y, k * zl);
      t.add(holz, grained(g, "y"));
    }
    // A cross board on the outside of each leg pair, and a long rail between the cross boards
    const yq = 0.3 * H, xq = xFoot - (yq - half * Math.sin(lean)) * Math.tan(lean), wq = 2 * (xq + half / Math.cos(lean)) + 0.04;
    for (const k of [-1, 1]) t.add(holz, grained(rounded(wq, 0.1, 0.02, 0.003, 0, yq, k * (zl + half + 0.01)), "x"));
    t.add(holz, grained(rounded(0.04, 0.06, 2 * zl + 2 * half, 0.004, 0, yq, 0, 1), "z"));

    // A shell lying on the roof: u runs around its cross-section (outer side from the left hem over the top to the
    // right hem, across the hem, the inner side back, across the left hem), v from the back (-z) to the front.
    // Its inner side lies on the roof (lifted by `lift`), it is `top(v, x)` thick over the top and `side(v)` thick on
    // the sides, which hang down `drop(v)` from the knee at `knee(v)`; at both ends it closes to nothing.
    const shell = (len: number, knee: (v: number) => number, top: (v: number, x: number) => number, side: (v: number) => number, drop: (v: number) => number, lift: number, nt: number, nf: number, nv: number) => {
      const N = nt + nf, nu = 4 * N + 2;
      const punkt = (i: number, v: number) => {
        const innen = i > 2 * N, k = innen ? 4 * N + 2 - i : i;
        const s = k < N ? -1 : 1, j = Math.min(k, 2 * N) - (s < 0 ? 0 : N), q = s < 0 ? N - j : j;
        const kv = knee(v), sd = side(v), z = -len / 2 + len * v;
        if (k > 2 * N) return new Vector3(kv + lift, H + lift / Math.cos(a) - ta * kv - drop(v), z);
        if (q <= nt) {
          const x = (kv * q) / nt, y = H + lift / Math.cos(a) - ta * x;
          return new Vector3(s * x, y + (innen ? 0 : top(v, x / kv)), z);
        }
        const d = (q - nt) / nf, x = kv + (innen ? 0 : sd);
        return new Vector3(s * (x + lift), H + lift / Math.cos(a) - ta * kv - d * drop(v), z);
      };
      return grid(nu, nv, (u, v) => {
        const f = u * nu, i0 = Math.floor(f), i1 = Math.min(nu, i0 + 1);
        return punkt(i0 === nu ? 0 : i0, v).lerp(punkt(i1 === nu ? 0 : i1, v), f - i0);
      }, () => new Vector3(0, -1, 0));
    };
    const zu = (v: number) => Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.3);
    const buckel = (v: number, m: number, w: number) => Math.exp(-(((v - m) / w) ** 2));

    // The pad: a cloth a little longer than the saddle, 1.2 cm thick, hanging 0.2 m down the sides
    const pt = p.pad ? 0.012 : 0, pk = xb + 0.015;
    if (p.pad) t.add(stoff, shell(S + 0.1, () => pk, (v) => (pt / Math.cos(a)) * zu(v), (v) => pt * zu(v), (v) => (0.2 + 0.04 * (S - 0.45) * 5) * Math.pow(Math.sin(Math.PI * v), 0.25), 0, 10, 6, 24));

    // The saddle on the pad: seat with a raised cantle at the back and a pommel at the front, flaps (English, round)
    // or skirts (Western, square) hanging down the sides from the knee, which lies just outside the pad's
    const sk = pk + pt + 0.012, sc = S / 0.55;
    const sitz = (v: number, x: number) => zu(v) * (1 - 0.7 * x * x) * (W
      ? 0.04 + 0.12 * buckel(v, 0.1, 0.07) + 0.07 * buckel(v, 0.86, 0.07)
      : 0.03 + 0.06 * buckel(v, 0.1, 0.08) + 0.04 * buckel(v, 0.86, 0.07));
    const blatt = (v: number) => (W
      ? 0.27 * sc * Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.15)
      : 0.3 * sc * (0.15 + 0.85 * Math.exp(-(((v - 0.6) / 0.34) ** 4))) * Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.3));
    const dicke = (v: number) => 0.012 * zu(v);
    const knie = (v: number) => sk + 0.02 * (1 - v);
    t.add(leder, shell(S, knie, sitz, dicke, blatt, pt, 10, 8, 36));

    // Western: the horn at the front, a post with a round cap
    const yAt = (v: number) => H + pt / Math.cos(a) + sitz(v, 0);
    if (W) {
      const vh = 0.93, z = -S / 2 + S * vh, y = yAt(vh) - 0.03;
      t.add(leder, turned([[0, 0], [0.022, 0], [0.018, 0.04], [0.02, 0.07], [0.045, 0.08], [0.048, 0.095], [0.04, 0.105], [0, 0.11]], 16, 0, y, z));
    }

    // Stirrups: a leather from the stirrup bar down the outside of the flap, the iron at its end (a half ring and a
    // tread); run up, the iron sits just below the knee
    const vs = 0.7, zs = -S / 2 + S * vs, yk = H + pt / Math.cos(a) - ta * knie(vs);
    if (p.stirrups !== "none") for (const s of [-1, 1]) {
      const xs = s * (knie(vs) + pt + dicke(vs) + 0.004), lw = W ? 0.07 : 0.025;
      const runter = p.stirrups === "down" ? Math.min((W ? 0.42 : 0.5) * sc, yk - 0.2) : 0.1, yi = yk - runter;
      t.add(leder, rounded(0.008, runter + 0.02, lw, 0.002, xs, yk - runter / 2 + 0.01, zs));
      const r = W ? 0.065 : 0.058, bogen = new TorusGeometry(r, 0.007, 8, 20, Math.PI).rotateY(Math.PI / 2);
      bogen.translate(xs, yi - r + 0.004, zs);
      t.add(metall, bogen);
      t.add(metall, rounded(W ? 0.06 : 0.04, 0.012, 2 * r + 0.014, 0.003, xs, yi - r + 0.004, zs));
    }

    // Girth: a strap laid across the middle of the seat, following its top and hanging down past the flaps, with a
    // buckle at both ends; a flat tube around the path, closed flat at both ends
    if (p.girth) {
      const vg = 0.5, z0 = -S / 2 + S * vg, gw = 0.06, gt = 0.006, kv = knie(vg), weg: Vector3[] = [];
      const y0 = H + pt / Math.cos(a), ende = y0 - ta * kv - blatt(vg) - 0.12;
      for (let i = 0; i <= 24; i++) { const x = -kv + (2 * kv * i) / 24; weg.push(new Vector3(x, y0 - ta * Math.abs(x) + sitz(vg, Math.abs(x) / kv), 0)); }
      const aussen = kv + pt + dicke(vg);
      for (const s of [-1, 1]) {
        const rand = [new Vector3(s * aussen, y0 - ta * kv, 0), new Vector3(s * aussen, (y0 - ta * kv + ende) / 2, 0), new Vector3(s * aussen, ende, 0)];
        if (s < 0) weg.unshift(...rand.reverse()); else weg.push(...rand);
      }
      weg.unshift(weg[0].clone());
      weg.push(weg[weg.length - 1].clone());
      const n = weg.length - 1, quer = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]];
      const band = (i: number, c: number) => {
        const j = Math.min(n - 1, Math.max(1, i)), a0 = weg[j - 1], a1 = weg[j + 1], tx = a1.x - a0.x, ty = a1.y - a0.y, l = Math.hypot(tx, ty);
        const nx = -ty / l, ny = tx / l, zu2 = i === 0 || i === n ? 0 : 1, [qa, qb] = quer[c];
        const off = gt / 2 + 0.002 + (qa * gt) / 2 * zu2;
        return new Vector3(weg[i].x + nx * off, weg[i].y + ny * off, z0 + (qb * gw) / 2 * zu2);
      };
      t.add(leder, grid(4, n, (u, v) => {
        const f = u * 4, c0 = Math.min(3, Math.floor(f)), i = Math.round(v * n);
        return band(i, c0).lerp(band(i, c0 + 1), f - c0);
      }, (q) => new Vector3(q.x, q.y - H + 0.3, 0)));
      for (const s of [-1, 1]) t.add(metall, rounded(0.012, 0.04, gw + 0.012, 0.003, s * (aussen + gt + 0.004), ende + 0.03, z0));
    }
    return t.group();
  },
});
