import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = hex("#ffffff");

export const starfish = defineSprite({
  id: "starfish", category: "items",
  title: { de: "Seestern", en: "Starfish" },
  description: {
    de: "Ein Seestern vom Strand als Pixel-Symbol für Inventare, Strände, Aquarien und Sammelspiele: vier bis sechs Arme, die zur Spitze hin schmaler werden, schlank wie ein Schlangenstern oder dick wie ein Kissenstern, mit hellen Höckern auf den Armen, mit Flecken in einer zweiten Farbe oder glatt. Im Lauf \"shine\" glänzt er nass. 16 × 16 Pixel.",
    en: "A starfish from the beach as a pixel icon for inventories, beaches, aquariums and collecting games: four to six arms that taper to the tip, slim like a brittle star or plump like a cushion star, with light bumps along the arms, with spots in a second colour or smooth. In the \"shine\" loop it glints wet. 16 × 16 pixels.",
  },
  params: {
    arms: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Arme", en: "Arms" },
      describe: { de: "Anzahl der Arme: 5 wie bei den meisten Seesternen, 4 ein Kreuz, 6 ein Stern mit sechs Zacken.", en: "Number of arms: 5 as on most starfish, 4 a cross, 6 a star with six points." } },
    size: { type: "integer", min: 9, max: 14, default: 13, label: { de: "Größe", en: "Size" },
      describe: { de: "Spannweite von Armspitze zu Armspitze in Pixeln: 9 ein kleiner Seestern neben anderen Dingen, 13 üblich, 14 füllt das Bild.", en: "Span from arm tip to arm tip in pixels: 9 a small starfish beside other things, 13 usual, 14 fills the frame." } },
    plump: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Armdicke", en: "Arm thickness" },
      describe: { de: "Wie dick die Arme am Ansatz sind: 1 schlank wie ein Schlangenstern, 2 üblich, 3 dick wie ein Kissenstern mit breiter Mitte.", en: "How thick the arms are at the root: 1 slim like a brittle star, 2 usual, 3 plump like a cushion star with a broad middle." } },
    pattern: { type: "choice", options: ["bumps", "spots", "plain"], default: "bumps", label: { de: "Muster", en: "Pattern" },
      labels: { bumps: { de: "Höcker", en: "bumps" }, spots: { de: "Flecken", en: "spots" }, plain: { de: "glatt", en: "plain" } },
      describe: { de: "Eine Reihe heller Höcker auf jedem Arm, ein Fleck in der zweiten Farbe auf jedem Arm und in der Mitte, oder eine glatte Haut.", en: "A row of light bumps along each arm, a spot in the second colour on each arm and in the middle, or smooth skin." } },
    colour: { type: "color", default: "#e8743a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Seesterns: #e8743a orange, #d8403a rot, #8a4ab0 violett, #c8a070 sandbraun.", en: "Colour of the starfish: #e8743a orange, #d8403a red, #8a4ab0 purple, #c8a070 sandy brown." } },
    second: { type: "color", default: "#f4e0a0", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe der Flecken: #f4e0a0 hellgelb, #f4f2ec weiß, #5a2a20 dunkelbraun.", en: "Colour of the spots: #f4e0a0 pale yellow, #f4f2ec white, #5a2a20 dark brown." } },
  },
  presets: {
    "sea-star": { label: { de: "Seestern", en: "Sea star" }, values: { arms: 5, plump: 2, pattern: "bumps", colour: "#e8743a" } },
    "cushion-star": { label: { de: "Kissenstern", en: "Cushion star" }, values: { arms: 5, size: 12, plump: 3, pattern: "spots", colour: "#d8403a", second: "#f4e0a0" } },
    "brittle-star": { label: { de: "Schlangenstern", en: "Brittle star" }, values: { arms: 5, size: 14, plump: 1, pattern: "plain", colour: "#8a4ab0" } },
    "sun-star": { label: { de: "Sechsarmiger Stern", en: "Six-armed star" }, values: { arms: 6, size: 13, plump: 2, pattern: "bumps", colour: "#c8a070" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), z = ramp(p.second), n = p.arms, R = p.size / 2;
    // one arm points straight up; the star is centred on its tips
    const winkel = Array.from({ length: n }, (_, k) => -Math.PI / 2 + (k * 2 * Math.PI) / n);
    const sy = winkel.map(Math.sin), cx = 8, cy = 8 - (R * (Math.min(...sy) + Math.max(...sy))) / 2;
    // the outline in polar form: the radius falls from R at each arm tip to ri between two arms
    const ri = R * [0.3, 0.4, 0.5][p.plump - 1], sektor = Math.PI / n;
    const rand = (a: number) => {
      const d = Math.abs(((((a + Math.PI / 2) % (2 * sektor)) + 2 * sektor) % (2 * sektor)) - sektor) / sektor;
      return ri + (R - ri) * Math.pow(d, 1.6);
    };
    // a puffy body: the height is 1 in the middle and 0 at the outline, so each arm has a ridge along it
    const hoehe = (px: number, py: number) => 1 - Math.hypot(px, py) / rand(Math.atan2(py, px));
    const lx = -0.6, ly = -0.8, hell = mixRGBA(c.light, WEISS, 0.5);
    const b = new Pixels(W, H);
    for (let y = 1; y < 15; y++) for (let x = 1; x < 15; x++) {
      const px = x + 0.5 - cx, py = y + 0.5 - cy, h = hoehe(px, py);
      if (h < 0) continue;
      // the side facing the light at the upper left is light, the side away from it dark
      const s = (h - hoehe(px + lx, py + ly)) * R;
      b.set(x, y, s > 1.8 ? c.light : s < -2.4 ? c.deep : s < -0.5 ? c.dark : c.base);
    }
    // the pattern on top: bumps every second pixel along each arm's axis, or one spot per arm and one in the middle
    if (p.pattern !== "plain") {
      const punkte: [number, number][] = [];
      for (const u of winkel) {
        const schritte = p.pattern === "bumps" ? [1.6, 3.6, 5.6].filter((r) => r < R - 1) : [R * 0.55];
        for (const r of schritte) punkte.push([Math.floor(cx + Math.cos(u) * r), Math.floor(cy + Math.sin(u) * r)]);
      }
      if (p.pattern === "spots") punkte.push([Math.floor(cx), Math.floor(cy)]);
      // a bump is two shades lighter than the skin under it
      const gleich = (a: readonly number[], b: readonly number[]) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
      const heller = (q: readonly number[]) => gleich(q, c.deep) ? c.base : gleich(q, c.dark) ? c.light : hell;
      for (const [x, y] of punkte) if (b.alpha(x, y)) b.set(x, y, p.pattern === "bumps" ? heller(b.get(x, y)) : z.base);
    }
    // the wet glint sits on the arm to the upper left, near the middle
    const ug = winkel.reduce((m, u) => (Math.cos(u) * lx + Math.sin(u) * ly > Math.cos(m) * lx + Math.sin(m) * ly ? u : m));
    const gx = Math.floor(cx + Math.cos(ug) * R * 0.3), gy = Math.floor(cy + Math.sin(ug) * R * 0.3);
    return (animation, _d, f) => {
      const bild = new Pixels(W, H); bild.blit(b, 0, 0);
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      if (g >= 1) bild.set(gx, gy, WEISS);
      if (g >= 2) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (b.alpha(gx + dx, gy + dy)) bild.set(gx + dx, gy + dy, c.light);
      return bild;
    };
  },
});
