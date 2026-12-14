import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const hockeyStick = defineIcon({
  id: "hockey-stick", category: "objects",
  title: { de: "Hockeyschläger", en: "Hockey stick" },
  description: {
    de: "Ein Hockeyschläger mit einem Puck oder einem Ball davor: ein Eishockeyschläger mit flachem Blatt oder ein Feldhockeyschläger mit gebogener Keule, für Eishockey, Feldhockey, Eisbahnen, Vereine und Sport.",
    en: "A hockey stick with a puck or a ball in front of it: an ice hockey stick with a flat blade or a field hockey stick with a curved hook, for ice hockey, field hockey, ice rinks, clubs and sport.",
  },
  params: {
    kind: { type: "choice", options: ["ice", "field"], default: "ice", label: { de: "Art", en: "Kind" },
      labels: { ice: { de: "Eishockey", en: "Ice hockey" }, field: { de: "Feldhockey", en: "Field hockey" } },
      describe: { de: "Eishockey: ein flaches Blatt, das am Fuß schräg vom Schaft abgeht, mit einem Puck; Feldhockey: eine Keule, die sich unten wie ein J nach oben biegt, mit einem Ball.", en: "Ice hockey: a flat blade leaving the shaft at an angle at its foot, with a puck; field hockey: a hook that bends up at the bottom like a J, with a ball." } },
    lean: { type: "number", min: 20, max: 55, step: 5, default: 45, unit: "°", label: { de: "Neigung", en: "Lean" },
      describe: { de: "Wie weit der Schaft von der Senkrechten nach links geneigt ist: 20° fast aufrecht, 45° üblich quer über das Bild, 55° flach wie kurz vor dem Schuss. Das Blatt oder die Keule bleibt dabei unten am Boden.", en: "How far the shaft leans left from upright: 20° almost upright, 45° usual across the picture, 55° low as just before a shot. The blade or the hook stays down on the ground." } },
    blade: { type: "number", min: 0.25, max: 0.45, step: 0.05, default: 0.35, label: { de: "Blatt", en: "Blade" },
      describe: { de: "Länge des Blatts (Eishockey) oder Breite der Keule (Feldhockey) im Verhältnis zur Länge des Schafts: 0,25 kurz, 0,35 üblich, 0,45 lang.", en: "Length of the blade (ice hockey) or width of the hook (field hockey) as a share of the shaft's length: 0.25 short, 0.35 usual, 0.45 long." } },
    width: { type: "number", min: 0, max: 1, step: 0.25, default: 0.25, label: { de: "Stärke", en: "Thickness" },
      describe: { de: "Wie dick der Schaft ist, zwischen 0 so schlank, dass innen gerade noch Papier frei bleibt, und 1 kräftig; 0,25 üblich. Jede Stufe macht ihn um ein Viertel Strich breiter.", en: "How thick the shaft is, from 0 just thick enough to keep paper inside its outline to 1 sturdy; 0.25 usual. Every step widens it by a quarter of the stroke." } },
    puck: { type: "boolean", default: true, label: { de: "Puck", en: "Puck" },
      describe: { de: "Ein Puck (Eishockey) oder ein Ball (Feldhockey) vor dem Blatt auf dem Boden.", en: "A puck (ice hockey) or a ball (field hockey) on the ground in front of the blade." } },
  },
  presets: {
    "ice-hockey": { label: { de: "Eishockey", en: "Ice hockey" }, values: { kind: "ice", style: "filled" } },
    "field-hockey": { label: { de: "Feldhockey", en: "Field hockey" }, values: { kind: "field", style: "duotone" } },
    "stick-only": { label: { de: "Nur Schläger", en: "Stick only" }, values: { puck: false, lean: 35, blade: 0.4 } },
  },
  build(p, pen) {
    const w = pen.width, feld = p.kind === "field";
    // Shaft width: the outline takes half a stroke on each side, and the paper inside needs at least 1.1 units at 24 px
    const W = w + 1.1 + p.width * w;
    const bild = (L: number): Part[] => {
      // Built upright with y down: the shaft's middle line from the top (0, -L) down to the heel at (0, 0), then the foot
      // to the right. The foot is a band about a middle line with its own half width per point
      const mitte: Pt[] = [], halb: number[] = [];
      const B = p.blade * L;
      mitte.push([0, -L]); halb.push(W / 2);
      if (!feld) {
        // Ice: the heel turns on a short arc until the blade lies level on the ground once the stick leans, then the blade
        // runs straight and a little taller than the shaft. The arc keeps a radius inside the heel, else the inner side
        // folds into spikes at sharp corners
        const r = 0.6 * W + 0.4, wende = ((90 - p.lean) * Math.PI) / 180, hb = 0.6 * W;
        for (let i = 0; i <= 6; i++) { const t = (wende * i) / 6; mitte.push([r - r * Math.cos(t), r * Math.sin(t) - r]); halb.push(W / 2 + ((hb - W / 2) * i) / 6); }
        const [x0, y0] = mitte[mitte.length - 1], d: Pt = [Math.sin(wende), Math.cos(wende)];
        mitte.push([x0 + d[0] * B, y0 + d[1] * B]); halb.push(hb);
      } else {
        // Field: the hook bends round to the right and up like a J, its outer width B; once the stick leans, its end points
        // straight up. The channel inside the J stays a stroke and a clear margin wide, else it closes at 24 px
        const R = Math.max(B / 2, (W + w + CLEAR + 0.3) / 2), ende = ((180 - p.lean) * Math.PI) / 180;
        for (let i = 0; i <= 12; i++) { const t = (ende * i) / 12; mitte.push([R - R * Math.cos(t), R * Math.sin(t) - R]); halb.push(W / 2); }
      }
      // Offset both sides; the top end is square, the foot ends in a round cap
      const links: Pt[] = [], rechts: Pt[] = [];
      for (let i = 0; i < mitte.length; i++) {
        const a = mitte[Math.max(0, i - 1)], b = mitte[Math.min(mitte.length - 1, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n: Pt = [-dy / l, dx / l];
        links.push([mitte[i][0] + n[0] * halb[i], mitte[i][1] + n[1] * halb[i]]);
        rechts.push([mitte[i][0] - n[0] * halb[i], mitte[i][1] - n[1] * halb[i]]);
      }
      const k = mitte.length - 1, e = mitte[k], q = mitte[k - 1];
      const ang = Math.atan2(e[1] - q[1], e[0] - q[0]), kappe: Pt[] = [];
      for (let i = 1; i < 8; i++) { const t = ang + Math.PI / 2 - (Math.PI * i) / 8; kappe.push([e[0] + halb[k] * Math.cos(t), e[1] + halb[k] * Math.sin(t)]); }
      const stock = [...links, ...kappe, ...rechts.reverse()];
      const teile: Part[] = [area(polygon(...turn(stock, -p.lean, [0, 0])))];
      if (p.puck) {
        // On the ice in front of the blade, so nearer to the viewer and lower in the picture: under the toe, moved down until
        // a stroke and a clear margin lie between it and the stick
        const fuss = turn(stock, -p.lean, [0, 0]), boden = Math.max(...fuss.map((pt) => pt[1])), form: Pt[] = [];
        if (feld) {
          const rb = Math.max(w + 0.9, 0.12 * L);
          for (let i = 0; i < 24; i++) { const t = (Math.PI * i) / 12; form.push([rb * Math.cos(t), boden - rb + rb * Math.sin(t)]); }
        } else {
          // A puck seen from the side and a little above: the top face as half an ellipse, the rim, the lower half
          const rx = Math.max(w + 0.9, 0.13 * L), ry = 0.3 * rx, h = Math.max(w, 0.35 * rx), unten = boden - ry, oben = unten - h;
          for (let i = 0; i <= 12; i++) { const t = Math.PI + (Math.PI * i) / 12; form.push([rx * Math.cos(t), oben + ry * Math.sin(t)]); }
          for (let i = 0; i <= 12; i++) { const t = (Math.PI * i) / 12; form.push([rx * Math.cos(t), unten + ry * Math.sin(t)]); }
        }
        // Its right edge in line with the toe
        const x = Math.max(...fuss.map((pt) => pt[0])) - Math.max(...form.map((pt) => pt[0]));
        const rand = (pts: Pt[]): [Pt, Pt][] => pts.map((pt, i): [Pt, Pt] => [pt, pts[(i + 1) % pts.length]]);
        const abstand = (q: Pt, [a, b]: [Pt, Pt]) => {
          const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
        };
        const naechst = (y: number) => {
          const f = form.map(([u, v]): Pt => [u + x, v + y]);
          return Math.min(...f.flatMap((q) => rand(fuss).map((r) => abstand(q, r))), ...fuss.flatMap((q) => rand(f).map((r) => abstand(q, r))));
        };
        // Coarse steps down, then back up in fine steps to the nearest clear place
        const noetig = w + CLEAR + 0.2;
        let y = 0;
        while (naechst(y) < noetig) y += 0.5;
        while (y > 0 && naechst(y - 0.05) >= noetig) y -= 0.05;
        teile.push(area(polygon(...form.map(([u, v]): Pt => [u + x, v + y]))));
      }
      return teile;
    };
    return largest(6, 30, pen, bild);
  },
});
