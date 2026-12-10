import { circle, polygon, line, type Pt } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, centre, largest } from "../shared";

// Distance from q to the closed outline through pts
function abstand(q: Pt, pts: readonly Pt[]): number {
  let d = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2)) : 0;
    d = Math.min(d, Math.hypot(q[0] - a[0] - ex * t, q[1] - a[1] - ey * t));
  }
  return d;
}

export const fishbowl = defineIcon({
  id: "fishbowl", category: "objects",
  title: { de: "Goldfischglas", en: "Fishbowl" },
  description: {
    de: "Ein rundes Goldfischglas mit weiter Öffnung oben, flachem Boden und einer Wasserlinie, darin ein kleiner Fisch und Luftblasen: für Haustiere, Zoohandlungen, Aquaristik, Kinderzimmer und Ruhe.",
    en: "A round fishbowl with a wide opening at the top, a flat bottom and a water line, a small fish and bubbles inside: for pets, pet shops, fishkeeping, children's rooms and calm.",
  },
  params: {
    opening: { type: "number", min: 0.45, max: 0.75, step: 0.05, default: 0.6, label: { de: "Öffnung", en: "Opening" },
      describe: { de: "Halbe Breite der Öffnung oben als Anteil vom Halbmesser des Glases: 0,45 ein enger Hals, 0,6 üblich, 0,75 weit offen wie eine Schale.", en: "Half the width of the opening at the top as a share of the bowl's radius: 0.45 a narrow neck, 0.6 usual, 0.75 wide open like a dish." } },
    base: { type: "number", min: 0.3, max: 0.6, step: 0.05, default: 0.45, label: { de: "Boden", en: "Base" },
      describe: { de: "Halbe Breite des flachen Bodens als Anteil vom Halbmesser: 0,3 ein runder Bauch auf kleinem Stand, 0,45 üblich, 0,6 ein breiter Stand.", en: "Half the width of the flat bottom as a share of the radius: 0.3 a round belly on a small stand, 0.45 usual, 0.6 a broad stand." } },
    water: { type: "number", min: 0.5, max: 0.85, step: 0.05, default: 0.65, label: { de: "Wasser", en: "Water" },
      describe: { de: "Wie hoch das Wasser steht, als Anteil der Höhe vom Boden bis zur Öffnung: 0,5 halb voll, 0,65 üblich, 0,85 fast bis zum Rand.", en: "How high the water stands, as a share of the height from the bottom to the opening: 0.5 half full, 0.65 usual, 0.85 almost to the rim." } },
    fish: { type: "boolean", default: true, label: { de: "Fisch", en: "Fish" },
      describe: { de: "Ein kleiner Fisch im Wasser, nach links schwimmend; ohne bleibt das Glas leer.", en: "A small fish in the water, swimming left; without it the bowl is empty." } },
    bubbles: { type: "boolean", default: true, label: { de: "Blasen", en: "Bubbles" },
      describe: { de: "Zwei Luftblasen, die vor dem Fisch aufsteigen; sie fallen weg, wo der Strich ihnen keinen Platz lässt.", en: "Two air bubbles rising in front of the fish; they are left out where a bold stroke leaves them no room." } },
  },
  presets: {
    fishbowl: { label: { de: "Goldfischglas", en: "Fishbowl" }, values: { fish: true } },
    "pet-shop": { label: { de: "Zoohandlung", en: "Pet shop" }, values: { opening: 0.5, water: 0.8, style: "duotone" } },
    empty: { label: { de: "Leer", en: "Empty" }, values: { fish: false, bubbles: false, water: 0.6 } },
    goldfish: { label: { de: "Goldfisch", en: "Goldfish" }, values: { opening: 0.7, base: 0.55, style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (R: number, inhalt: boolean): Part[] => {
      // The bowl: a circle around (0, 0), screen y down, cut level at the opening above and at the base below
      const yo = -R * Math.sqrt(1 - p.opening ** 2), yb = R * Math.sqrt(1 - p.base ** 2);
      const ao = Math.asin(p.opening), ab = Math.asin(p.base), n = 40;
      // From the right end of the opening clockwise round the side to the right end of the base, then the left side
      const rechts = Array.from({ length: n + 1 }, (_, i): Pt => { const a = ao + ((Math.PI - ab - ao) * i) / n; return [R * Math.sin(a), -R * Math.cos(a)]; });
      const glas: Pt[] = [...rechts, ...rechts.slice().reverse().map(([x, y]): Pt => [-x, y])];
      // The water fills the bowl up to a level line, at least a clear gap below the opening: it is the area (tinted in
      // duotone, solid when filled), and the glass above it an open line round the air and across the opening
      const yw = Math.max(yb - p.water * (yb - yo), yo + w + CLEAR + 0.3);
      const nass = rechts.filter(([, y]) => y > yw), c = Math.sqrt(R * R - yw * yw), trocken = rechts.filter(([, y]) => y < yw);
      const wasser: Pt[] = [[c, yw], ...nass, ...nass.slice().reverse().map(([x, y]): Pt => [-x, y]), [-c, yw]];
      const luft: Pt[] = [[-c, yw], ...trocken.slice().reverse().map(([x, y]): Pt => [-x, y]), ...trocken, [c, yw]];
      // The rim flares up and out at both ends of the opening, steeper than the side below, so no narrow wedge forms
      const lippe = 0.5 + 0.35 * w, oben = luft.findIndex(([x]) => x > 0), [xo] = luft[oben];
      luft.splice(oben, 0, [-xo - lippe * 0.7, yo - lippe], [xo + lippe * 0.7, yo - lippe]);
      const teile: Part[] = [area(polygon(...wasser)), stroke(line(...luft))];
      // Inside the water: room to the side and the water line (less than none outside the bowl), so the fish and the
      // bubbles stay clear of both
      const frei = (q: Pt) => (Math.hypot(q[0], q[1]) < R && q[1] < yb ? Math.min(abstand(q, glas), q[1] - yw) : -abstand(q, glas)) - hw - CLEAR;
      if (!inhalt || !p.fish) return teile;
      // A fish swimming left: an oval body and a tail in one outline (mouth at x = mx − L/2, tail end at mx + L/2)
      const fisch = (L: number, mx: number, my: number): Pt[] => {
        const a = 0.36 * L, b = 0.2 * L, bx = mx - L / 2 + a, xt = mx + L / 2, th = 0.24 * L, k = 0.9;
        // The notch in the tail only on a fish large enough that the two lobes stay whole at 24 px
        const kerbe = L >= 8 ? 0.12 * L : 0;
        const oben: Pt[] = Array.from({ length: 13 }, (_, i): Pt => { const g = Math.PI - ((Math.PI - k) * i) / 12; return [bx + a * Math.cos(g), my - b * Math.sin(g)]; });
        // The tail's corners are cut blunt: a sharp tip leaves a speck of a cut at 24 px
        const f = 0.07 * L;
        return [...oben, [xt - f, my - th], [xt, my - th + f], [xt - kerbe, my], [xt, my + th - f], [xt - f, my + th], ...oben.slice(1).reverse().map(([x, y]): Pt => [x, 2 * my - y])];
      };
      // The largest fish that fits, up to 1.1 R (0.9 R with bubbles), high in the water and as far right as it goes
      let L = (p.bubbles ? 0.9 : 1.1) * R, koerper: Pt[] = [], mx = 0, my = 0;
      suche: for (; L >= 4.5; L *= 0.96) for (let y = Math.max(yw, 0); y <= yb; y += 0.5) for (let x = 0.3 * R; x >= -0.3 * R; x -= 0.5) {
        koerper = fisch(L, x, y);
        if (koerper.every((q) => frei(q) >= 0)) { mx = x; my = y; break suche; }
      }
      if (L < 4.5) return teile;
      teile.push(detail(polygon(...koerper), true));
      if (!p.bubbles) return teile;
      // Two bubbles rising up and left from the mouth, the upper one larger; each keeps clear of the fish, the other
      // bubble, the side and the water line (never inside the fish), or both are left out
      const rb = [Math.max(0.6, 0.3 * w), Math.max(0.8, 0.4 * w)], mund: Pt = [mx - L / 2, my], th = 0.24 * L;
      const ziel: Pt[] = [[mund[0] - 0.6, mund[1] - 0.35 * L], [mund[0] - 1.6, mund[1] - 0.8 * L]], blasen: Pt[] = [];
      for (let j = 0; j < 2; j++) {
        let best: Pt | null = null;
        for (let x = -R; x <= R; x += 0.2) for (let y = yw; y <= yb; y += 0.2) {
          const q: Pt = [x, y];
          if (frei(q) < rb[j] || (Math.abs(y - my) < th && x > mund[0] && x < mx + L / 2) || abstand(q, koerper) < rb[j] + CLEAR || blasen.some((o, i) => Math.hypot(o[0] - x, o[1] - y) < rb[i] + rb[j] + CLEAR)) continue;
          if (!best || Math.hypot(x - ziel[j][0], y - ziel[j][1]) < Math.hypot(best[0] - ziel[j][0], best[1] - ziel[j][1])) best = q;
        }
        if (!best) return teile;
        blasen.push(best);
      }
      teile.push(...blasen.map((q, j) => detail(circle(q, rb[j]), true)));
      return teile;
    };
    // The fish and the bubbles stay inside the bowl, so the size is found without them (their search is slow)
    let R = 6;
    largest(6, 11, pen, (r) => bild((R = r), false));
    return centre(bild(R, true), pen);
  },
});
