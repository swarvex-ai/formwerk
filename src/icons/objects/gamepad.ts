import { circle, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const gamepad = defineIcon({
  id: "gamepad", category: "objects",
  title: { de: "Gamepad", en: "Gamepad" },
  description: {
    de: "Ein Spielecontroller für Spiele, Konsolen, Spielmodus und Freizeit: ein breiter Körper mit Steuerkreuz links und Knöpfen rechts, mit hängenden Griffen oder flach wie bei alten Konsolen.",
    en: "A game controller for games, consoles, game mode and leisure: a wide body with a d-pad on the left and buttons on the right, with hanging grips or flat as on old consoles.",
  },
  params: {
    shape: { type: "choice", options: ["grips", "flat"], default: "grips", label: { de: "Form", en: "Shape" },
      labels: { grips: { de: "Mit Griffen", en: "With grips" }, flat: { de: "Flach", en: "Flat" } },
      describe: { de: "Mit zwei Griffen, die unten herabhängen, wie bei heutigen Konsolen, oder flach und rechteckig wie bei alten Konsolen.", en: "With two grips hanging down at the bottom, as on today's consoles, or flat and rectangular as on old consoles." } },
    grips: { type: "number", min: 0.2, max: 1, step: 0.1, default: 0.6, label: { de: "Grifflänge", en: "Grip length" },
      describe: { de: "Wie weit die Griffe unter den Körper reichen: 0,2 kurze Griffe, 0,6 üblich, 1 lange Griffe; beim flachen Controller ohne Wirkung.", en: "How far the grips reach below the body: 0.2 short grips, 0.6 usual, 1 long grips; no effect on the flat controller." } },
    buttons: { type: "choice", options: ["2", "4"], default: "4", label: { de: "Knöpfe", en: "Buttons" },
      labels: { "2": { de: "Zwei", en: "Two" }, "4": { de: "Vier", en: "Four" } },
      describe: { de: "Zwei Knöpfe schräg nebeneinander wie bei alten Konsolen, oder vier im Kreuz wie bei heutigen.", en: "Two buttons side by side on a slant as on old consoles, or four in a diamond as on today's." } },
  },
  presets: {
    retro: { label: { de: "Retro", en: "Retro" }, values: { shape: "flat", buttons: "2" } },
    "long-grips": { label: { de: "Lange Griffe", en: "Long grips" }, values: { grips: 1 } },
    compact: { label: { de: "Kompakt", en: "Compact" }, values: { grips: 0.3, buttons: "2" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, griffe = p.shape === "grips";
    const pad = (W: number): Part[] => {
      // The d-pad: a plus, half as long as a fifth of the width; its centre keeps clear of the side
      const a = 0.2 * W, t = Math.max(1.2, 0.8 * a), gr = 0.38 * W;
      // The buttons: round dots, never so close that the paper between them closes at 24 px
      const vier = p.buttons === "4", d = vier ? 1.05 * a : 0.6 * a;
      const rb = vier ? Math.min(0.45 * a, (d * Math.SQRT2 - 1.3) / 2) : Math.min(0.55 * a, d * Math.SQRT2 - 0.45);
      // Pad and buttons sit in mirrored places, as far out as their widest reach keeps clear of the outline
      const e = Math.max(a, d + rb), cx = Math.min(W - gr, W - hw - CLEAR - e), cy = hw + CLEAR + e + 0.3;
      const H = Math.max(griffe ? 0.5 * W : 0.6 * W, cy + e + CLEAR + hw);
      const pts: Pt[] = [];
      if (griffe) {
        // The round ends of the grips hang below the bridge, never above it
        const rt = 0.25 * W, yb = H + (p.grips - 0.2) * 0.3 * W;
        // Right half clockwise from the top: shoulder, outer side, the round end of the grip, its inner side up to the bridge
        for (let i = 0; i <= 6; i++) pts.push(onCircle([W - rt, rt], rt, 15 * i));
        for (let i = 0; i <= 12; i++) pts.push(onCircle([W - gr, yb], gr, 90 + 15 * i));
        pts.push([W - 2 * gr - 0.15 * W, H]);
        const links = pts.map(([x, y]): Pt => [-x, y]).reverse();
        pts.push(...links);
      } else {
        const rr = 0.2 * W;
        for (const [c, von] of [[[W - rr, rr], 0], [[W - rr, H - rr], 90], [[-W + rr, H - rr], 180], [[-W + rr, rr], 270]] as [Pt, number][])
          for (let i = 0; i <= 6; i++) pts.push(onCircle(c, rr, von + 15 * i));
      }
      const teile: Part[] = [area(polygon(...pts))];
      const x = -cx;
      teile.push(detail(polygon([x - t / 2, cy - a], [x + t / 2, cy - a], [x + t / 2, cy - t / 2], [x + a, cy - t / 2], [x + a, cy + t / 2],
        [x + t / 2, cy + t / 2], [x + t / 2, cy + a], [x - t / 2, cy + a], [x - t / 2, cy + t / 2], [x - a, cy + t / 2], [x - a, cy - t / 2], [x - t / 2, cy - t / 2]), true));
      if (vier) {
        for (const [u, v] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) teile.push(detail(circle([cx + u * d, cy + v * d], rb), true));
      } else {
        for (const s of [-1, 1]) teile.push(detail(circle([cx + s * d, cy - s * d], rb), true));
      }
      return teile;
    };
    return largest(5, 12, pen, pad);
  },
});
