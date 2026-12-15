import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, gap, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const chopsticks = defineIcon({
  id: "chopsticks", category: "objects",
  title: { de: "Essstäbchen", en: "Chopsticks" },
  description: {
    de: "Ein Paar Essstäbchen, schräg gehalten und zur Spitze hin schmaler, auf Wunsch über einer Schale; für asiatische Küche, Nudeln, Ramen, Sushi, Restaurants und Speisekarten.",
    en: "A pair of chopsticks, held at a slant and narrowing to the tips, over a bowl if you like; for Asian food, noodles, ramen, sushi, restaurants and menus.",
  },
  params: {
    tilt: { type: "number", min: 10, max: 50, step: 5, default: 35, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel der Stäbchen gegen die Senkrechte in Grad, die oberen Enden nach rechts: 10 fast aufrecht, 35 die übliche Schräge, 50 flach geneigt.", en: "Angle of the chopsticks from upright in degrees, the top ends to the right: 10 almost upright, 35 the usual slant, 50 leaning low." } },
    spread: { type: "number", min: 0, max: 16, step: 2, default: 8, unit: "°", label: { de: "Spreizung", en: "Spread" },
      describe: { de: "Winkel zwischen den beiden Stäbchen in Grad: 0 liegen sie parallel, 8 sind sie oben leicht geöffnet wie in der Hand, 16 weit geöffnet zum Greifen.", en: "Angle between the two chopsticks in degrees: 0 they lie parallel, 8 they open a little at the top as in the hand, 16 wide open to pick something up." } },
    taper: { type: "number", min: 0.4, max: 1, step: 0.1, default: 0.6, label: { de: "Verjüngung", en: "Taper" },
      describe: { de: "Breite der Spitze als Anteil der Breite am oberen Ende: 0,4 spitze japanische Stäbchen, 0,6 üblich, 1 gleich breite chinesische Stäbchen.", en: "Width of the tip as a share of the width at the top end: 0.4 pointed Japanese chopsticks, 0.6 usual, 1 even Chinese chopsticks." } },
    bowl: { type: "boolean", default: true, label: { de: "Schale", en: "Bowl" },
      describe: { de: "An: die Stäbchen stecken in einer runden Schale mit Fuß, die Spitzen verdeckt. Aus: nur die Stäbchen mit sichtbaren Spitzen.", en: "On: the chopsticks dip into a round bowl with a foot, their tips hidden. Off: only the chopsticks, tips showing." } },
  },
  presets: {
    pair: { label: { de: "Nur Stäbchen", en: "Chopsticks only" }, values: { bowl: false, spread: 4 } },
    ramen: { label: { de: "Ramen-Schale", en: "Ramen bowl" }, values: { tilt: 25, spread: 12, taper: 0.5 } },
    solid: { label: { de: "Voll", en: "Solid" }, values: { style: "filled" } },
  },
  build(p, pen) {
    // The sticks are solid in every style, a little wider than the pen at the top end and narrowing to taper of
    // that at the tip, but never under 1 grid unit
    const B = pen.width * 1.25, b = Math.max(1, p.taper * B), sp = (p.spread * Math.PI) / 180;
    const paar = (L: number): Part[] => {
      // y down, the pair's axis through the origin, turned by tilt; each stick turned by half the spread
      // about its tip, the tips d0 apart, so the sticks keep CLEAR paper between them along their whole length
      const d0 = Math.max(b, B - 2 * L * Math.sin(sp / 2)) + CLEAR + 0.2;
      // The tips sit across the tilted axis, each stick turned about its own tip
      const stab = (x: number, a: number): Pt[] => {
        const [q] = turn([[x, 0]], p.tilt, [0, 0]);
        return turn(([[-b / 2, 0], [b / 2, 0], [B / 2, -L], [-B / 2, -L]] as Pt[]).map(([u, v]): Pt => [q[0] + u, q[1] + v]), a, q);
      };
      const halb = p.spread / 2;
      const teile: Part[] = [dot(polygon(...stab(-d0 / 2, p.tilt - halb))), dot(polygon(...stab(d0 / 2, p.tilt + halb)))];
      if (!p.bowl) return teile;
      // The bowl: a flat rim, a round body cut flat at the bottom and a low foot; the tips dip in a third of the depth
      // below the rim, a little left of the middle, and a clear margin around the bowl hides what is inside it
      const R = 0.42 * L, D = 0.7 * R, yr = -0.3 * D, cx = 0.3 * R, f = 0.4 * R, fuss = Math.max(1, 0.12 * D);
      const t0 = Math.acos(f / R), n = 12, yf = yr + D * Math.sin(t0);
      const rand = (sx: number): Pt[] => Array.from({ length: n + 1 }, (_, i): Pt => [cx + sx * R * Math.cos((t0 * i) / n), yr + D * Math.sin((t0 * i) / n)]);
      const form = polygon(...rand(1), [cx + f + 0.4, yf + fuss], [cx - f - 0.4, yf + fuss], ...rand(-1).reverse());
      teile.push(gap(form, CLEAR, true), area(form));
      return teile;
    };
    return largest(8, 24, pen, paar);
  },
});
