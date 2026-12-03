import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = hex("#ffffff");

export const seashell = defineSprite({
  id: "seashell", category: "items",
  title: { de: "Muschel", en: "Seashell" },
  description: {
    de: "Eine Muschel vom Strand als Pixel-Symbol für Inventar, Strände, Sammelspiele und Rätsel: eine Jakobsmuschel mit Rippen und Ohren, eine spitze Schnecke mit rosa Mündung oder eine glatte Venusmuschel mit Wachstumsringen. Im Lauf \"shine\" glänzt sie nass. 16 × 16 Pixel.",
    en: "A shell from the beach as a pixel icon for inventories, beaches, collecting games and puzzles: a scallop with ribs and ears, a pointed whelk with a pink opening or a smooth clam with growth rings. In the \"shine\" loop it glints wet. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["scallop", "whelk", "clam"], default: "scallop", label: { de: "Art", en: "Kind" },
      labels: { scallop: { de: "Jakobsmuschel", en: "scallop" }, whelk: { de: "Schnecke", en: "whelk" }, clam: { de: "Venusmuschel", en: "clam" } },
      describe: { de: "Form der Muschel: ein Fächer mit Rippen und zwei Ohren am Schloss, ein spitzes Schneckenhaus mit Windungen und Mündung, oder eine runde, glatte Schale mit Ringen.", en: "Shape of the shell: a fan with ribs and two ears at the hinge, a pointed spiral shell with whorls and an opening, or a round, smooth shell with rings." } },
    size: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Größe", en: "Size" },
      describe: { de: "Halbe Breite in Pixeln: 4 eine kleine Muschel, 5 üblich, 6 so groß wie das Bild.", en: "Half the width in pixels: 4 a small shell, 5 usual, 6 as large as the frame." } },
    ribs: { type: "integer", min: 3, max: 7, default: 5, label: { de: "Rippen", en: "Ribs" },
      describe: { de: "Bei der Jakobsmuschel die Rippen im Fächer, bei der Schnecke die Windungen, bei der Venusmuschel die Ringe: 3 wenige und grob, 7 viele und fein.", en: "The ribs in the scallop's fan, the whorls of the whelk, the rings of the clam: 3 few and coarse, 7 many and fine." } },
    colour: { type: "color", default: "#e9a46a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Schale: #e9a46a orange Jakobsmuschel, #e8d2b0 cremefarbene Schnecke, #b9a89a graue Venusmuschel, #f0a3b5 rosa.", en: "Colour of the shell: #e9a46a an orange scallop, #e8d2b0 a cream whelk, #b9a89a a grey clam, #f0a3b5 pink." } },
    inner: { type: "color", default: "#f29aa6", label: { de: "Innenfarbe", en: "Inner colour" },
      describe: { de: "Farbe der Mündung der Schnecke und des Schlosses der Muscheln: #f29aa6 rosa, #f4e6d0 perlmuttweiß, #c78a5a braun.", en: "Colour of the whelk's opening and of the hinge of the others: #f29aa6 pink, #f4e6d0 pearly white, #c78a5a brown." } },
  },
  presets: {
    scallop: { label: { de: "Jakobsmuschel", en: "Scallop" }, values: { kind: "scallop", size: 5, ribs: 5, colour: "#e9a46a" } },
    conch: { label: { de: "Schnecke", en: "Whelk" }, values: { kind: "whelk", size: 6, ribs: 6, colour: "#e8d2b0", inner: "#f29aa6" } },
    clam: { label: { de: "Venusmuschel", en: "Clam" }, values: { kind: "clam", size: 6, ribs: 4, colour: "#b9a89a", inner: "#f4e6d0" } },
    "pink-scallop": { label: { de: "Kleine rosa Muschel", en: "Small pink scallop" }, values: { kind: "scallop", size: 4, ribs: 3, colour: "#f0a3b5", inner: "#f4e6d0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), inn = ramp(p.inner), s = p.size, n = p.ribs;
    const b = new Pixels(W, H);
    let gx = 8, gy = 8;
    if (p.kind === "scallop") {
      // A fan above the hinge, ±58° from upright, light on the left and dark on the right;
      // n ribs as stripes, every second one a shade darker, with a notch in the rim between them
      const rx = s + 2, ry = s + 5, hy = Math.min(13, Math.round(8 + ry / 2)), ay = hy + 0.5, gr = (58 * Math.PI) / 180;
      const dunkler = (r: number) => [c.light, c.base, c.dark, c.deep][Math.min(3, r)];
      for (let y = 1; y < hy; y++) for (let x = 1; x < 15; x++) {
        const dx = (x + 0.5 - 8) / rx, dy = (ay - (y + 0.5)) / ry, d = Math.hypot(dx, dy), a = Math.atan2(dx, dy);
        if (d > 1 || Math.abs(a) > gr) continue;
        const t = (a + gr) / (2 * gr), k = t * n, rippe = Math.floor(k), rand = d > 1 - 1.2 / ry;
        // a notch in the rim between two ribs
        if (rand && Math.abs(k - Math.round(k)) * (2 * gr * rx) / n < 0.5 && rippe > 0 && rippe < n) continue;
        const ton = t < 0.3 ? 0 : t > 0.72 ? 2 : 1;
        b.set(x, y, dunkler(ton + (d > 0.3 && rippe % 2 === 1 ? 1 : 0)));
      }
      // ears either side of the hinge, the hinge itself in the inner colour
      const e = Math.ceil(s / 2) + 1;
      for (let x = 8 - e; x < 8 + e; x++) b.set(x, hy, x < 8 - e + 2 ? c.light : x >= 8 + e - 2 ? c.dark : c.base);
      b.set(7, hy, inn.base); b.set(8, hy, inn.dark);
      gx = 8 - Math.round(rx * 0.35); gy = hy - Math.round(ry * 0.55);
    } else if (p.kind === "whelk") {
      // the body whorl low, then ever narrower whorls stepped up to the tip, each two rows tall with a dark suture
      // under it; n whorls in all, fewer when the shell is too small for them
      const by = 8 + Math.round(s * 0.55), ry = s * 0.7, m = Math.min(n, s);
      b.ellipse(8, by, s, ry, c);
      let y = Math.round(by - ry * 0.55);
      for (let i = 1; i < m && y >= 3; i++) {
        const hw = Math.max(1, Math.round((s - 0.5) * (1 - i / m)));
        for (let x = 8 - hw; x < 8 + hw; x++) b.set(x, y, c.dark);
        for (let x = 8 - hw + (hw > 1 ? 1 : 0); x < 8 + hw - (hw > 1 ? 1 : 0); x++) b.set(x, y - 1, x < 8 - hw / 2 ? c.light : x >= 8 + hw / 2 ? c.dark : c.base);
        y -= 2;
      }
      b.set(8, y + 1, c.light); b.set(7, y + 1, c.light);
      // the opening: a pink oval on the right of the body whorl, the canal below
      const ax = 8 + Math.round(s * 0.3), oy = by + 0.5;
      b.ellipse(ax, oy, Math.max(1.2, s * 0.32), Math.max(1.6, s * 0.5), inn);
      const unten = Math.min(14, Math.round(by + ry) + 1);
      for (let yy = Math.round(by + ry) - 1; yy <= unten; yy++) b.set(8, yy, c.dark);
      gx = 8 - Math.round(s * 0.55); gy = by - 1;
    } else {
      // a round shell, a little narrower towards the beak at the top; growth rings are the bottom edge shrunk towards the beak
      const rx = s + 0.5, ry = s * 0.8 + 0.5, cy = 8.5, ux = 8, uy = cy - ry;
      const innen = (x: number, y: number, k: number) => {
        const px = ux + (x + 0.5 - ux) / k, py = uy + (y + 0.5 - uy) / k;
        const dy = (py - cy) / ry, dx = (px - 8) / (rx * (dy < 0 ? 1 - 0.4 * -dy : 1));
        return dx * dx + dy * dy <= 1;
      };
      for (let y = 1; y < 15; y++) for (let x = 1; x < 15; x++) {
        if (!innen(x, y, 1)) continue;
        const dx = (x + 0.5 - 8) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy, seite = dx * 0.6 + dy * 0.8;
        b.set(x, y, d > 0.7 && seite > 0.2 ? c.dark : seite < -0.4 && d > 0.2 ? c.light : c.base);
      }
      // growth rings: the bottom edge shrunk towards the beak, sampled finely so each ring is one unbroken arc
      const m = Math.min(n, Math.floor(ry) - 1), ringe = new Set<number>();
      for (let j = 1; j <= m; j++) {
        const k = j / (m + 1);
        for (let xb = 1; xb < 15; xb += 0.125) {
          let yb = -1; for (let y = 1; y < 15; y++) if (innen(Math.floor(xb), y, 1)) yb = y;
          if (yb < 0) continue;
          const x = Math.floor(ux + (xb - ux) * k), y = Math.floor(uy + (yb + 1 - uy) * k - 0.5);
          if (b.alpha(x, y) && b.alpha(x, y + 1) && b.alpha(x - 1, y) && b.alpha(x + 1, y)) ringe.add(y * W + x);
        }
      }
      for (const i of ringe) { const x = i % W, y = (i - x) / W; b.set(x, y, x > 9 ? c.deep : c.dark); }
      // the beak, a little bump above the top, in the inner colour
      b.set(8, Math.round(uy) - 1, inn.base); b.set(7, Math.round(uy) - 1, inn.light);
      gx = 8 - Math.round(s * 0.5); gy = Math.round(cy - 1);
    }
    return (animation, _d, f) => {
      const bild = new Pixels(W, H); bild.blit(b, 0, 0);
      // the wet glint: a pixel that flares into a little star and fades in the shine animation
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      if (g === 0) bild.set(gx, gy, c.light);
      if (g >= 1) bild.set(gx, gy, WEISS);
      if (g >= 2) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (b.alpha(gx + dx, gy + dy)) bild.set(gx + dx, gy + dy, c.light);
      return bild;
    };
  },
});
