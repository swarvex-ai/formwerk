import { ConeGeometry, CylinderGeometry, IcosahedronGeometry, TorusGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const popcornMachine = defineAsset({
  id: "popcorn-machine", category: "props",
  title: { de: "Popcornmaschine", en: "Popcorn machine" },
  description: {
    de: "Eine Popcornmaschine für Kino, Jahrmarkt und Zirkus: ein Schaukasten mit lackierten Eckpfosten und unsichtbaren Glasscheiben, darin ein Haufen Popcorn und oben ein Kessel aus Stahl, der an einem Bügel hängt und zum Ausschütten nach vorn kippt; unter dem Kasten ein flacher Sockel für die Theke oder ein Wagen mit zwei Speichenrädern und Schiebegriff, oben ein flaches Dach mit Schild oder ein spitzes Dach mit Knauf.",
    en: "A popcorn machine for cinemas, fairs and circuses: a show case with painted corner posts and invisible glass panes, a heap of popcorn inside and a steel kettle at the top that hangs in a yoke and tips forward to pour; under the case a low plinth for a counter or a cart with two spoked wheels and a push handle, on top a flat roof with a sign or a pointed roof with a knob.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.8, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite des Schaukastens; die Tiefe ist 0,72-mal so groß und der Kessel wächst mit: 0,4 m eine kleine Maschine für die Theke, 0,6 m im Kino, 0,8 m auf dem Jahrmarkt.", en: "Width of the show case; the depth is 0.72 times as much and the kettle grows with it: 0.4 m a small machine for a counter, 0.6 m in a cinema, 0.8 m at a fair." } },
    height: { type: "number", label: { de: "Kastenhöhe", en: "Case height" }, min: 0.45, max: 0.75, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Höhe des Schaukastens vom Boden bis unter das Dach: 0,45 m niedrig, 0,55 m üblich, 0,75 m ein hoher Kasten für viel Popcorn.", en: "Height of the show case from its floor to under the roof: 0.45 m low, 0.55 m usual, 0.75 m a tall case for a lot of popcorn." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.6,
      describe: { de: "Wie hoch das Popcorn im Kasten liegt: 0 leer bis auf ein paar Körner, 0,6 ein Haufen bis etwa ein Fünftel der Höhe, 1 bis knapp ein Drittel, immer unter dem Kessel.", en: "How high the popcorn lies in the case: 0 empty but for a few puffs, 0.6 a heap up to about a fifth of the height, 1 up to almost a third, always below the kettle." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["cart", "counter"], default: "cart",
      labels: { cart: { de: "Wagen", en: "Cart" }, counter: { de: "Theke", en: "Counter" } },
      describe: { de: "Wagen: ein Unterschrank 0,8 m hoch mit zwei Speichenrädern an einem Ende, zwei Beinen am anderen und einem Schiebegriff; Theke: ein flacher Sockel auf vier Füßen, die Maschine steht auf dem Tresen.", en: "Cart: a cabinet 0.8 m high with two spoked wheels at one end, two legs at the other and a push handle; counter: a low plinth on four feet, the machine stands on the counter." } },
    roof: { type: "choice", label: { de: "Dach", en: "Roof" }, options: ["sign", "peak"], default: "sign",
      labels: { sign: { de: "Mit Schild", en: "Sign" }, peak: { de: "Spitz", en: "Peak" } },
      describe: { de: "Mit Schild: ein flaches Dach mit einer Schildtafel vorn obendrauf; spitz: ein vierseitiges Zeltdach mit einem Stahlknauf wie auf dem Jahrmarkt.", en: "Sign: a flat roof with a sign board standing at its front; peak: a four-sided pointed roof with a steel knob like at a fair." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b3262a",
      describe: { de: "Lack der Pfosten, des Dachs und des Unterbaus: Kinorot #b3262a, Schwarz #222325, Gelb #e0a526, Blau #2d5d9c.", en: "Paint of the posts, the roof and the stand: cinema red #b3262a, black #222325, yellow #e0a526, blue #2d5d9c." } },
  },
  presets: {
    cinema: { label: { de: "Kino", en: "Cinema" }, values: { stand: "cart", roof: "sign", colour: "#b3262a" } },
    fair: { label: { de: "Jahrmarkt", en: "Fair" }, values: { width: 0.8, height: 0.7, fill: 0.9, stand: "cart", roof: "peak", colour: "#2d5d9c" } },
    counter: { label: { de: "Für die Theke", en: "Counter" }, values: { width: 0.42, height: 0.48, fill: 0.4, stand: "counter", colour: "#222325" } },
  },
  rig: { kettle: { label: { de: "Kessel", en: "Kettle" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 110 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: paint (posts, roof, stand), steel (pan, rails, yoke, wheels), popcorn, and the steel kettle
    // that tips. The cabinet is drawn solid but is a hollow sheet box: about 55 kg as a cart at the defaults.
    const lack = material("paint", p.colour, 1, 160), stahl = material("metal", "#c3c7ca", 1, 900);
    const korn = material("plastic", "#e8d49a", 1, 30, { plain: true });
    const t = new Parts();
    const W = p.width, D = Math.round(W * 72) / 100, H = p.height, cart = p.stand === "cart";
    const y0 = cart ? 0.8 : 0.12, yr = y0 + H, post = 0.03;

    // The stand: a cabinet on two spoked wheels and two legs with a push handle, or a plinth on four feet
    if (cart) {
      const R = 0.2, xw = W / 2 - 0.12, zw = D / 2 + 0.06;
      t.add(lack, rounded(W + 0.06, 0.56, D + 0.06, 0.01, 0, 0.5, 0));
      t.add(stahl, rounded(W + 0.08, 0.02, D + 0.08, 0.004, 0, y0 - 0.01, 0));
      t.add(stahl, rounded(W + 0.08, 0.02, D + 0.08, 0.004, 0, 0.21, 0));
      for (const s of [-1, 1]) {
        const z = s * zw;
        t.add(stahl, new TorusGeometry(R - 0.012, 0.012, 8, 32).translate(xw, R, z));
        t.add(stahl, new CylinderGeometry(0.03, 0.03, 0.04, 14).rotateX(Math.PI / 2).translate(xw, R, z));
        for (let k = 0; k < 4; k++) t.add(stahl, new CylinderGeometry(0.006, 0.006, 2 * R - 0.02, 6).rotateZ((k * Math.PI) / 4).translate(xw, R, z));
        t.add(stahl, new CylinderGeometry(0.012, 0.012, zw - D / 2, 8).rotateX(Math.PI / 2).translate(xw, R, s * (D / 2 + zw) / 2));
        t.post(stahl, 0.016, 0.22, -W / 2 + 0.03, 0, s * (D / 2 - 0.02), 10);
        // The push handle: an arm out of the cabinet's left end on each side
        t.add(stahl, new CylinderGeometry(0.012, 0.012, 0.2, 10).rotateZ(Math.PI / 2).translate(-W / 2 - 0.08, 0.72, s * (D / 2 - 0.04)));
      }
      t.add(stahl, new CylinderGeometry(0.016, 0.016, D - 0.04, 12).rotateX(Math.PI / 2).translate(-W / 2 - 0.12, 0.72, 0));
    } else {
      t.add(lack, rounded(W + 0.04, 0.09, D + 0.04, 0.008, 0, 0.075, 0));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.post(stahl, 0.015, 0.03, sx * (W / 2 - 0.03), 0, sz * (D / 2 - 0.03), 12);
    }

    // The show case: a steel pan, painted corner posts, a steel kick rail round the bottom and a painted rail round
    // the top; the glass between them is left out so the popcorn shows
    t.add(stahl, rounded(W, 0.02, D, 0.004, 0, y0 + 0.01, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.post(lack, post / 2, H, sx * (W / 2 - post / 2), y0, sz * (D / 2 - post / 2), 4, true);
    for (const s of [-1, 1]) {
      t.box(stahl, W - 2 * post, 0.05, 0.01, 0, y0 + 0.045, s * (D / 2 - 0.005));
      t.box(stahl, 0.01, 0.05, D - 2 * post, s * (W / 2 - 0.005), y0 + 0.045, 0);
      t.box(lack, W - 2 * post, 0.04, post, 0, yr - 0.02, s * (D / 2 - post / 2));
      t.box(lack, post, 0.04, D - 2 * post, s * (W / 2 - post / 2), yr - 0.02, 0);
    }

    // The roof: a flat lid with a sign board at its front, or a four-sided peak with a steel knob
    t.add(lack, rounded(W + 0.05, 0.06, D + 0.05, 0.01, 0, yr + 0.03, 0));
    if (p.roof === "sign") {
      t.add(lack, rounded(W - 0.04, 0.16, 0.025, 0.008, 0, yr + 0.06 + 0.08, D / 2 - 0.04));
      t.add(stahl, rounded(W - 0.02, 0.012, 0.03, 0.004, 0, yr + 0.06 + 0.16, D / 2 - 0.04));
    } else {
      const hp = 0.18 + 0.15 * W;
      t.add(lack, new ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).scale(W + 0.05, hp, D + 0.05).translate(0, yr + 0.06 + hp / 2, 0));
      t.add(stahl, turned([[0, 0], [0.012, 0], [0.012, 0.03], [0.03, 0.05], [0.032, 0.07], [0.02, 0.09], [0, 0.095]], 14, 0, yr + 0.06 + hp - 0.03, 0));
    }

    // The kettle hangs in a yoke under the roof: a motor housing, a shaft, a cross bar and two arms down to the
    // axle at the kettle's rim. It tips forward about the axle (rig "kettle")
    const rk = 0.19 * W, hk = 0.85 * rk, top = yr - 0.13, yb = top - hk, ya = top - 0.2 * hk, xa = rk + 0.03;
    t.add(stahl, turned([[0, 0], [0.05, 0], [0.05, 0.05], [0, 0.05]], 16, 0, yr - 0.05, 0));
    t.post(stahl, 0.01, yr - 0.05 - (top + 0.05), 0, top + 0.05, 0, 10);
    t.add(stahl, rounded(2 * xa + 0.02, 0.02, 0.025, 0.004, 0, top + 0.05, 0));
    for (const s of [-1, 1]) {
      t.add(stahl, rounded(0.02, top + 0.06 - ya, 0.025, 0.004, s * xa, (top + 0.06 + ya) / 2, 0));
      t.add(stahl, new CylinderGeometry(0.01, 0.01, 0.03, 10).rotateZ(Math.PI / 2).translate(s * (xa - 0.015), ya, 0));
    }
    const k = t.moving("kettle", 0, ya, 0);
    // The pot runs out along its floor, up the outside, over a rolled rim and down the inside, so both faces show
    k.add(stahl, turned([[0, 0], [rk * 0.8, 0], [rk, hk * 0.18], [rk, hk], [rk + 0.008, hk + 0.004], [rk - 0.006, hk + 0.006], [rk - 0.006, hk * 0.2], [rk * 0.78, 0.008], [0, 0.008]], 28, 0, yb, 0));
    for (const s of [-1, 1]) k.add(stahl, new CylinderGeometry(0.018, 0.018, 0.02, 12).rotateZ(Math.PI / 2).translate(s * (rk + 0.005), ya, 0));

    // The popcorn: a lumpy heap down to the pan at its edges, highest in front of the middle where the kettle pours,
    // and loose puffs on it, clear of the dropped edge. Puffs come from the seed; the heap's lumps are fixed
    const r = rng(seed), hh = Math.min(0.32 * H, (yb - y0 - 0.06) / 1.15) * p.fill, iw = W - 0.04, id = D - 0.04;
    const heap = (x: number, z: number) => {
      const m = Math.max(0, 1 - (x / (0.5 * iw)) ** 2 * 0.7 - ((z - 0.12 * id) / (0.62 * id)) ** 2);
      const lump = 0.25 * Math.sin(x * 61 + z * 17) * Math.sin(z * 53 - x * 23) + 0.15 * Math.sin(x * 97 - z * 89);
      return y0 + 0.02 + hh * (0.3 + 0.7 * m + 0.25 * lump);
    };
    const puffs = (n: number, f: (x: number, z: number) => number) => {
      for (let i = 0; i < n; i++) {
        const x = (r() - 0.5) * (0.9 * iw - 0.03), z = (r() - 0.5) * (0.9 * id - 0.03), rp = 0.011 + 0.007 * r();
        t.add(korn, new IcosahedronGeometry(rp, 0).rotateY(r() * 6).rotateX(r() * 6).translate(x, f(x, z) + rp * 0.4, z));
      }
    };
    if (hh > 0.01) {
      t.add(korn, grid(36, 28, (u, v) => new Vector3((u - 0.5) * iw, u % 1 && v % 1 ? heap((u - 0.5) * iw, (v - 0.5) * id) : y0 + 0.02, (v - 0.5) * id), () => new Vector3(0, 1, 0)));
      puffs(140, heap);
    } else puffs(14, () => y0 + 0.02);
    return t.group();
  },
});
