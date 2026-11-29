import { circle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const postage = defineIcon({
  id: "postage",
  category: "objects",
  title: { de: "Briefmarke", en: "Postage stamp" },
  description: {
    de: "Eine Briefmarke mit gezähntem Rand und einem Bild, gerade oder schräg, für Porto, Versand, Post und Sammlungen.",
    en: "A postage stamp with a perforated edge and a picture, straight or at a slant, for postage, shipping, mail and collections.",
  },
  params: {
    height: {
      type: "number",
      min: 14,
      max: 21.5,
      step: 0.5,
      default: 20,
      label: { de: "Höhe", en: "Height" },
      describe: {
        de: "Höhe der Marke in Rasterpunkten (von 24): 14 klein, 20 üblich, 21,5 so hoch wie möglich; schräg wird sie kleiner.",
        en: "Height of the stamp in grid units (of 24): 14 small, 20 usual, 21.5 as tall as it gets; a slant makes it smaller.",
      },
    },
    width: {
      type: "number",
      min: 0.7,
      max: 1,
      step: 0.05,
      default: 0.8,
      label: { de: "Breite", en: "Width" },
      describe: {
        de: "Breite als Anteil der Höhe: 0,7 schmal wie eine Dauermarke, 0,8 üblich, 1 quadratisch.",
        en: "Width as a share of the height: 0.7 narrow like a definitive stamp, 0.8 usual, 1 square.",
      },
    },
    picture: {
      type: "choice",
      options: ["mountain", "heart", "none"],
      default: "mountain",
      label: { de: "Bild", en: "Picture" },
      labels: {
        mountain: { de: "Berge", en: "Mountains" },
        heart: { de: "Herz", en: "Heart" },
        none: { de: "Ohne", en: "None" },
      },
      describe: {
        de: "Zwei Berge mit einer Sonne, ein Herz oder nur der gezähnte Rand.",
        en: "Two mountains with a sun, a heart, or nothing but the perforated edge.",
      },
    },
    tilt: {
      type: "number",
      min: -15,
      max: 15,
      step: 2.5,
      default: 0,
      label: { de: "Neigung", en: "Tilt" },
      describe: {
        de: "Wie weit die Marke gedreht ist, in Grad: 0 gerade, 10 im Uhrzeigersinn wie schräg aufgeklebt, negative Werte gegen den Uhrzeigersinn.",
        en: "How far the stamp is turned, in degrees: 0 straight, 10 clockwise as if stuck on at a slant, negative values anticlockwise.",
      },
    },
  },
  presets: {
    stamp: { label: { de: "Briefmarke", en: "Stamp" }, values: { picture: "mountain" } },
    stuck: { label: { de: "Aufgeklebt", en: "Stuck on" }, values: { tilt: 10 } },
    love: { label: { de: "Liebesbrief", en: "Love letter" }, values: { picture: "heart", width: 0.9, tilt: -7.5 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    // A bite's hollow outside the stroke is 1.4 wide; the bulges it makes on the inside stay 0.9 apart.
    const rb = hw + 0.7;
    const schritt = 2 * Math.sqrt((rb + hw) ** 2 - hw ** 2) + 0.9;
    const gedreht = (...q: Pt[]) => polygon(...turn(q, p.tilt));
    const rund = (c: Pt, r: number) => circle(turn([c], p.tilt)[0], r);
    const marke = (h: number): Part[] => {
      const w = h * p.width, x0 = 12 - w / 2, y0 = 12 - h / 2, x1 = x0 + w, y1 = y0 + h;
      const ecken: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const rand: Pt[] = [];
      for (let k = 0; k < 4; k++) {
        const a = ecken[k], b = ecken[(k + 1) % 4];
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, nx = -uy, ny = ux;
        const n = Math.max(1, Math.floor(l / schritt) - 1);
        rand.push(a);
        for (let i = 1; i <= n; i++) {
          const t = (l * i) / (n + 1);
          // Half a circle into the stamp, running forward along the side
          for (let j = 0; j <= 8; j++) {
            const phi = -Math.PI / 2 + (Math.PI * j) / 8, du = t + rb * Math.sin(phi), dv = rb * Math.cos(phi);
            rand.push([a[0] + ux * du + nx * dv, a[1] + uy * du + ny * dv]);
          }
        }
      }
      const parts: Part[] = [area(gedreht(...rand))];
      const m = rb + hw + CLEAR, ix0 = x0 + m, iy0 = y0 + m, ix1 = x1 - m, iy1 = y1 - m, iw = ix1 - ix0, ih = iy1 - iy0;
      if (p.picture === "mountain" && iw >= 4) {
        const r = Math.max(0.9, Math.min(iw, ih) * 0.13), sonne = iw >= 7;
        const rechts = iy0 + (sonne ? Math.max(ih * 0.45, 2 * r + CLEAR + 1.2) : ih * 0.45);
        // The short upright steps at the base keep its corners whole when tilted
        parts.push(detail(gedreht([ix0, iy1], [ix0, iy1 - 1.2], [ix0 + iw * 0.33, iy0 + ih * 0.25], [ix0 + iw * 0.55, iy0 + ih * 0.6],
          [ix0 + iw * 0.72, rechts], [ix1, iy1 - 1.2], [ix1, iy1]), true));
        if (sonne) parts.push(detail(rund([ix1 - r, iy0 + r], r), true));
      }
      if (p.picture === "heart" && Math.min(iw, ih * 1.1) >= 4) {
        const c: Pt = [(ix0 + ix1) / 2, (iy0 + iy1) / 2], s = Math.min(iw, ih * 1.1), r = 0.28 * s, d = 0.8 * r, ly = c[1] - 0.15 * s;
        const spitze: Pt = [c[0], c[1] + 0.45 * s];
        // Where the line from the point touches the lobe of side sx
        const tg = (sx: number): Pt => {
          const cx = c[0] + sx * d, dx = spitze[0] - cx, dy = spitze[1] - ly;
          const g = Math.atan2(dy, dx) - sx * Math.acos(r / Math.hypot(dx, dy));
          return [cx + r * Math.cos(g), ly + r * Math.sin(g)];
        };
        parts.push(detail(rund([c[0] - d, ly], r), true), detail(rund([c[0] + d, ly], r), true));
        parts.push(detail(gedreht(tg(-1), [c[0], ly], tg(1), spitze), true));
      }
      return parts;
    };
    return largest(8, p.height, pen, marke);
  },
});
