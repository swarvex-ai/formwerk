import { BoxGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const TAU = Math.PI * 2;

export const sleepingBag = defineAsset({
  id: "sleeping-bag", category: "props",
  title: { de: "Schlafsack", en: "Sleeping bag" },
  description: { de: "Ein gesteppter Schlafsack, flach ausgebreitet oder zusammengerollt mit zwei Riemen: Mumienform mit Kapuze oder Deckenform, mit Reißverschluss an der Seite. Für Zelte, Lager, Hütten und Rucksäcke.", en: "A quilted sleeping bag, spread out flat or rolled up with two straps: a mummy with a hood or a rectangular bag, with a zip down the side. For tents, camps, huts and rucksacks." },
  params: {
    state: { type: "choice", label: { de: "Zustand", en: "State" }, options: ["spread", "rolled"],
      labels: { spread: { de: "Ausgebreitet", en: "Spread out" }, rolled: { de: "Gerollt", en: "Rolled up" } }, default: "spread",
      describe: { de: "Ausgebreitet: flach auf dem Boden, Kopfende vorn; gerollt: der Länge nach eng aufgerollt, mit zwei Riemen und Schnallen.", en: "Spread out: lying flat on the floor, head end at the front; rolled up: rolled tight from the foot, held by two straps with buckles." } },
    cut: { type: "choice", label: { de: "Form", en: "Cut" }, options: ["mummy", "rectangular"],
      labels: { mummy: { de: "Mumie", en: "Mummy" }, rectangular: { de: "Decke", en: "Rectangular" } }, default: "mummy",
      describe: { de: "Mumie: an den Schultern am breitesten, zum Fuß schmal, mit einer Kapuze um die Gesichtsöffnung; Decke: überall gleich breit, oben offen mit umgeschlagenem Futter.", en: "Mummy: widest at the shoulders, narrow at the foot, with a hood round the face opening; rectangular: the same width all along, open at the top with the lining folded over." } },
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.5, max: 2.4, step: 0.05, default: 2.1, unit: "m",
      describe: { de: "Länge ausgebreitet: 1,5 m ein Kinderschlafsack, 2,1 m für Erwachsene bis 1,85 m, 2,3 m für große Leute. Gerollt bestimmt sie mit der Dicke den Durchmesser der Rolle.", en: "Length spread out: 1.5 m a child's bag, 2.1 m for adults up to 1.85 m, 2.3 m for tall people. Rolled up, it sets the roll diameter together with the loft." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 0.95, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite an den Schultern: 0,75 m eine enge Mumie, 0,8 m üblich, 0,9 m ein Deckenschlafsack. Die Mumie ist am Fuß etwa halb so breit. Gerollt ist die Rolle gut halb so lang.", en: "Width at the shoulders: 0.75 m a slim mummy, 0.8 m usual, 0.9 m a rectangular bag. A mummy is about half as wide at the foot. Rolled up, the roll is a little over half as long." } },
    loft: { type: "number", label: { de: "Dicke", en: "Loft" }, min: 0.05, max: 0.18, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Höhe ausgebreitet: 0,06 m ein Sommerschlafsack, 0,1 m für drei Jahreszeiten, 0,16 m ein dicker Winterschlafsack. Gerollt eine dickere Rolle: 0,1 m bei 2,1 m Länge gibt etwa 0,3 m Durchmesser.", en: "Height lying flat: 0.06 m a summer bag, 0.1 m a three-season bag, 0.16 m a thick winter bag. Rolled up, a fatter roll: 0.1 m at 2.1 m length gives about 0.3 m across." } },
    baffle: { type: "number", label: { de: "Steppung", en: "Baffles" }, min: 0.1, max: 0.3, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Abstand der Steppnähte quer über den Schlafsack: 0,12 m eng gesteppte Daune, 0,16 m üblich, 0,25 m breite Kammern einer Kunstfaserfüllung.", en: "Spacing of the quilted seams across the bag: 0.12 m close-stitched down, 0.16 m usual, 0.25 m the wide chambers of a synthetic fill." } },
    shell: { type: "color", label: { de: "Außenstoff", en: "Shell" }, default: "#c0482c",
      describe: { de: "Farbe des Außenstoffs: Rostrot #c0482c, Orange #e07a26, Olivgrün #5a6a3a, Blau #2f5a8a.", en: "Colour of the outer fabric: rust red #c0482c, orange #e07a26, olive #5a6a3a, blue #2f5a8a." } },
    lining: { type: "color", label: { de: "Futter", en: "Lining" }, default: "#2e3640",
      describe: { de: "Farbe des Innenfutters, sichtbar an der Kapuze, am umgeschlagenen Rand und in der Rolle: Anthrazit #2e3640, Flanellrot #a8463a, Sand #c8b48a.", en: "Colour of the inner lining, seen at the hood, the folded edge and in the roll: charcoal #2e3640, flannel red #a8463a, sand #c8b48a." } },
    trim: { type: "color", label: { de: "Riemen", en: "Trim" }, default: "#1e1e1e",
      describe: { de: "Farbe von Reißverschluss, Riemen und Schnallen: Schwarz #1e1e1e, Grau #5a5e62.", en: "Colour of the zip, the straps and the buckles: black #1e1e1e, grey #5a5e62." } },
  },
  presets: {
    "rolled-up": { label: { de: "Zusammengerollt", en: "Rolled up" }, values: { state: "rolled" } },
    "camp-blanket": { label: { de: "Deckenschlafsack", en: "Camp blanket" }, values: { cut: "rectangular", width: 0.9, baffle: 0.24, shell: "#5a6a3a", lining: "#a8463a" } },
    expedition: { label: { de: "Expedition", en: "Expedition" }, values: { length: 2.2, width: 0.78, loft: 0.16, baffle: 0.12, shell: "#e07a26" } },
    child: { label: { de: "Kinderschlafsack", en: "Child's bag" }, values: { length: 1.5, width: 0.65, loft: 0.07, shell: "#2f5a8a", lining: "#c8b48a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 14000, drawCalls: 3 },
  build(p) {
    const L = p.length, W = p.width, H = p.loft, mummy = p.cut === "mummy", t = new Parts();
    const rolled = p.state === "rolled";
    // About 1.5 kg of down or fibre: little in the volume of a lofted bag, more in a tight roll
    const shell = material("paint", p.shell, 1, rolled ? 45 : 16), lining = material("paint", p.lining, 1, 45);
    const trim = material("plastic", p.trim, 1, 900);
    // A seam dips the loft every baffle; narrow dips between round chambers
    const quilt = (d: number) => 1 - 0.16 * Math.pow(0.5 + 0.5 * Math.cos(TAU * d / p.baffle), 6);

    if (!rolled) {
      // Plan: s from the foot (z = -L/2) to the head (z = +L/2), u across from -1 to 1; the ends close in an ellipse
      const rf = mummy ? 0.2 : 0.07, rh = mummy ? 0.26 : 0.07;
      const half = (s: number) => (W / 2) * (mummy ? 0.55 + 0.45 * smooth(0.05, 0.78, s) - 0.18 * smooth(0.82, 1, s) : 1);
      const end = (s: number) => {
        const a = s * L, b = (1 - s) * L;
        const ka = a < rf ? Math.sqrt(Math.max(0, 1 - ((rf - a) / rf) ** 2)) : 1;
        const kb = b < rh ? Math.sqrt(Math.max(0, 1 - ((rh - b) / rh) ** 2)) : 1;
        return ka * kb;
      };
      const seam = 0.15 * H, sh = 1 - (mummy ? 0.26 : 0.1) / L;
      // Mummy hood: a raised collar round an oval face opening near the head; rectangular: the top folded back
      const hw = 0.42 * half(1 - 0.12 / L);
      const oval = (x: number, s: number) => Math.hypot(x / hw, (s * L - (L - 0.17)) / 0.11);
      const top = (u: number, s: number) => {
        const k = end(s), x = u * half(s) * k, z = (s - 0.5) * L;
        let h = seam + (H - seam) * Math.pow(Math.max(0, 1 - u * u), 0.6) * Math.pow(k, 0.7) * quilt(s * L);
        if (mummy) {
          const r = oval(x, s);
          // Inside the opening a smooth dish without seams, so the lining laid over it stays clear of the shell
          const w = 1 - smooth(0.85, 1.1, r);
          h = h * (1 - w) + (0.45 + 0.15 * r * r) * H * w + 0.35 * H * Math.exp(-(((r - 1.15) / 0.3) ** 2)) * smooth(sh - 0.2, sh, s) * Math.sqrt(k);
        } else h += 0.25 * H * smooth(sh - 0.02, sh + 0.02, s) * Math.pow(Math.max(0, 1 - u * u), 0.6) * k;
        return new Vector3(x, h, z);
      };
      const bottom = (u: number, s: number) => {
        const k = end(s), x = u * half(s) * k;
        return new Vector3(x, seam * (1 - Math.sqrt(Math.max(0, 1 - u * u))) * Math.pow(k, 0.3), (s - 0.5) * L);
      };
      const nv = Math.ceil(L / p.baffle) * 8;
      t.add(shell, grid(28, nv, (u, v) => top(2 * u - 1, v), () => new Vector3(0, 1, 0)));
      t.add(shell, grid(28, 24, (u, v) => bottom(2 * u - 1, v), () => new Vector3(0, -1, 0)));
      if (mummy) {
        // Lining in the face opening: an oval 4 mm above the dish
        t.add(lining, grid(24, 8, (u, v) => {
          const a = TAU * u, rr = v * 0.72, s = (L - 0.17 + rr * 0.11 * Math.sin(a)) / L, x = rr * hw * Math.cos(a);
          return top(x / (half(s) * end(s)), s).add(new Vector3(0, 0.004, 0));
        }, () => new Vector3(0, 1, 0)));
      } else {
        // The lining folded over the head end, 2 mm above the shell
        t.add(lining, grid(28, 6, (u, v) => {
          const s = sh + (1 - sh) * v;
          return top((2 * u - 1) * 0.999, s).add(new Vector3(0, 0.002, 0));
        }, () => new Vector3(0, 1, 0)));
      }
      // Zip along the right seam, a tape 2 cm high with a puller lying along it at its top
      const s0 = mummy ? 0.4 : 0.15, s1 = mummy ? 0.84 : 0.96;
      t.add(trim, grid(2, 40, (u, v) => {
        const s = s0 + (s1 - s0) * v, q = top(1, s);
        return new Vector3(q.x + 0.0015, seam + (u - 0.5) * 0.02, q.z);
      }, () => new Vector3(1, 0, 0)));
      const qp = top(1, s1);
      t.add(trim, new BoxGeometry(0.008, 0.012, 0.035).translate(qp.x + 0.008, Math.max(seam, 0.006), qp.z - 0.02));
    } else {
      // Roll: the bag folded in half lengthwise for a mummy, and rolled from the foot; layers 35 % of the loft
      const layer = H * 0.35, R = Math.sqrt((L * H * 0.35) / Math.PI), len = W * (mummy ? 0.55 : 0.5);
      const cy = R * 0.94;
      // Baffle seams run along the roll; a seam every baffle round the outermost turn
      const seams = Math.max(4, Math.round((TAU * R) / p.baffle));
      const rad = (a: number) => R * (1 - 0.035 * Math.pow(0.5 + 0.5 * Math.cos(seams * a), 6));
      const at = (x: number, a: number, k: number) => {
        const r = rad(a) * k;
        return new Vector3(x, Math.max(0, cy + r * Math.sin(a)), r * Math.cos(a));
      };
      // The ends bulge less, and the straps pull a groove 2.5 % deep
      const bulge = (x: number) => (1 - 0.04 * Math.pow((2 * x) / len, 4)) * (1 - 0.025 * Math.exp(-(((Math.abs(x) - 0.3 * len) / 0.025) ** 2)));
      t.add(shell, grid(40, 96, (u, v) => { const x = (u - 0.5) * len; return at(x, TAU * v, bulge(x)); }, (q) => new Vector3(0, q.y - cy, q.z)));
      for (const sgn of [-1, 1]) {
        const ex = sgn * len / 2;
        // End face, slightly domed, with the lining as a spiral strip from the core to the outer turn
        const face = (rr: number, a: number) => at(ex + sgn * 0.012 * (1 - rr * rr), a, rr * bulge(ex));
        t.add(shell, grid(96, 6, (u, v) => face(v, TAU * u), () => new Vector3(sgn, 0, 0)));
        const turns = Math.max(1.5, R / layer - 0.5), n = Math.ceil(turns * 48);
        t.add(lining, grid(n, 1, (u, v) => {
          const a = TAU * turns * u, rr = Math.min(0.97, (0.12 * R + layer * (a / TAU) + layer * 0.3 * v) / R);
          return face(rr, a - Math.PI / 2).add(new Vector3(sgn * 0.002, 0, 0));
        }, () => new Vector3(sgn, 0, 0)));
      }
      // Two straps round the roll with a buckle at the front
      for (const sgn of [-1, 1]) {
        const xs = sgn * len * 0.3, w = 0.025, th = 0.004, k = bulge(xs);
        t.add(trim, grid(4, 64, (u, v) => {
          const a = TAU * v, c = Math.floor(u * 4) % 4, f = u * 4 - Math.floor(u * 4);
          const corners: [number, number][] = [[-w / 2, 0], [w / 2, 0], [w / 2, th], [-w / 2, th], [-w / 2, 0]];
          const [x0, d0] = corners[c], [x1, d1] = corners[c + 1];
          const q = at(xs + x0 + (x1 - x0) * f, a, k), off = d0 + (d1 - d0) * f + 0.001;
          const n = new Vector3(0, q.y - cy, q.z).normalize();
          return q.add(n.multiplyScalar(off));
        }, (q) => new Vector3(q.x - xs, q.y - cy, q.z).normalize()));
        const front = at(xs, 0.2, k);
        t.add(trim, rounded(0.04, 0.03, 0.012, 0.004, xs, front.y, front.z + 0.008));
      }
    }
    return t.group();
  },
});
