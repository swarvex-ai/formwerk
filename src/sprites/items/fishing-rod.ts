import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SCHNUR = hex("#e4ecf0"), WEISS = ramp("#f4f4f0"), STAHL = ramp("#cfd6dd"), ROLLE = ramp("#5a6068");

export const fishingRod = defineSprite({
  id: "fishing-rod", category: "items",
  title: { de: "Angel", en: "Fishing rod" },
  description: {
    de: "Eine Angel als Pixel-Symbol für Inventar, Angeln und Häfen: eine Rute schräg von links unten nach rechts oben mit Griff und Rolle, an der Spitze hängt die Schnur mit Pose und Haken. Im Lauf \"bite\" beißt ein Fisch: die Pose taucht ab und die Spitze biegt sich. 16 × 16 Pixel.",
    en: "A fishing rod as a pixel icon for inventories, fishing and harbours: a rod diagonal from bottom left to top right with grip and reel, the line with float and hook hanging from its tip. In the \"bite\" loop a fish bites: the float dips and the tip bends. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 7, max: 11, default: 10, label: { de: "Rutenlänge", en: "Rod length" },
      describe: { de: "Länge der Rute in Pixeln diagonal: 7 eine kurze Kinderangel, 10 üblich, 11 eine lange Stipprute.", en: "Length of the rod in diagonal pixels: 7 a short children's rod, 10 usual, 11 a long pole." } },
    line: { type: "integer", min: 1, max: 6, default: 3, label: { de: "Schnur", en: "Line" },
      describe: { de: "Länge der Schnur zwischen Spitze und Pose in Pixelzeilen: 1 kurz, 6 lang; mit runder Pose höchstens 4, mit schlanker Pose höchstens 3, damit Pose und Haken ins Bild passen.", en: "Length of the line between tip and float in pixel rows: 1 short, 6 long; at most 4 with a round bobber and 3 with a slim quill, so that float and hook fit into the frame." } },
    float: { type: "choice", options: ["bobber", "quill", "none"], default: "bobber", label: { de: "Pose", en: "Float" },
      labels: { bobber: { de: "runde Pose", en: "round bobber" }, quill: { de: "schlanke Pose", en: "slim quill" }, none: { de: "keine", en: "none" } },
      describe: { de: "Schwimmer an der Schnur: eine runde Pose, oben farbig und unten weiß, eine schlanke Pose mit farbiger Spitze, oder keine, dann hängt nur der Haken.", en: "Float on the line: a round bobber, coloured on top and white below, a slim quill with a coloured tip, or none, then only the hook hangs." } },
    reel: { type: "boolean", default: true, label: { de: "Rolle", en: "Reel" },
      describe: { de: "An: eine Rolle unter der Rute über dem Griff. Aus: eine einfache Stippe ohne Rolle.", en: "On: a reel under the rod above the grip. Off: a plain pole without a reel." } },
    rod: { type: "color", default: "#3a5a8a", label: { de: "Rute", en: "Rod" },
      describe: { de: "Farbe der Rute: #3a5a8a blaue Glasfaser, #d8b060 Bambus, #2a2a30 schwarze Kohlefaser.", en: "Colour of the rod: #3a5a8a blue fibreglass, #d8b060 bamboo, #2a2a30 black carbon." } },
    grip: { type: "color", default: "#c8996a", label: { de: "Griff", en: "Grip" },
      describe: { de: "Farbe des Griffs: #c8996a Kork, #2a2a30 schwarzer Schaumstoff, #a8803a Bambus.", en: "Colour of the grip: #c8996a cork, #2a2a30 black foam, #a8803a bamboo." } },
    tip: { type: "color", default: "#e03020", label: { de: "Posenfarbe", en: "Float colour" },
      describe: { de: "Farbe der Pose oben: #e03020 rot, #f0c020 gelb, #f07018 orange.", en: "Colour of the top of the float: #e03020 red, #f0c020 yellow, #f07018 orange." } },
  },
  presets: {
    "float-rod": { label: { de: "Posenangel", en: "Float rod" }, values: { float: "bobber", reel: true } },
    "bamboo-pole": { label: { de: "Bambusstippe", en: "Bamboo pole" }, values: { length: 11, line: 3, float: "quill", reel: false, rod: "#d8b060", grip: "#a8803a", tip: "#f07018" } },
    "spinning-rod": { label: { de: "Spinnrute", en: "Spinning rod" }, values: { line: 5, float: "none", rod: "#2a2a30", grip: "#2a2a30" } },
    "kids-rod": { label: { de: "Kinderangel", en: "Children's rod" }, values: { length: 7, line: 2, rod: "#f0c020", grip: "#e03020", tip: "#3a8ae0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "bite", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const r = ramp(p.rod), g = ramp(p.grip), t = ramp(p.tip);
    // The tip sits at (12, 1); step d along the rod is the pixel (x0 + d, y0 − d)
    const tx = 12, x0 = tx - p.length, y0 = 1 + p.length, at = (d: number): [number, number] => [x0 + d, y0 - d];
    // Rows below the tip: line, float, one row of line and the 3-row hook, with room for a dip of 2
    const pose = p.float === "bobber" ? 3 : p.float === "quill" ? 4 : 0, schnur = Math.min(p.line, 7 - pose);
    const dicke = Math.floor(p.length / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H), dip = animation === "bite" ? [0, 1, 2, 1][f] : 0;
      // Grip: two columns, the butt cap dark
      for (const d of [0, 1, 2]) { const [x, y] = at(d); b.set(x, y, d === 0 ? g.dark : g.light); b.set(x + 1, y, d === 0 ? g.deep : g.base); }
      // Blank: doubled on its lower half, a single pixel towards the tip; the tip bends down while the fish pulls
      for (let d = 3; d < p.length; d++) { const [x, y] = at(d); b.set(x, y, r.base); if (d <= dicke) b.set(x + 1, y, r.dark); }
      const ty = dip > 0 ? 2 : 1;
      b.set(tx, ty, r.light);
      // Reel: a 2 × 2 drum under the rod where the grip ends
      if (p.reel) { const [x, y] = at(3); b.set(x + 1, y + 1, ROLLE.light); b.set(x + 2, y + 1, ROLLE.base); b.set(x + 1, y + 2, ROLLE.base); b.set(x + 2, y + 2, ROLLE.dark); }
      // Line from the tip to the float
      const oben = 2 + schnur + dip;
      for (let y = ty + 1; y < oben; y++) b.set(tx, y, SCHNUR);
      if (p.float === "bobber") {
        b.set(tx, oben, t.light);
        for (let x = tx - 1; x <= tx + 1; x++) { b.set(x, oben + 1, x === tx + 1 ? t.dark : t.base); b.set(x, oben + 2, x === tx + 1 ? WEISS.dark : WEISS.base); }
      } else if (p.float === "quill") {
        b.set(tx, oben, t.light); b.set(tx, oben + 1, t.base); b.set(tx, oben + 2, WEISS.base); b.set(tx, oben + 3, WEISS.dark);
      }
      // One row of line, then the hook: a shank, the bend to the left and the point turned up
      const a = oben + pose;
      b.set(tx, a, SCHNUR);
      b.set(tx, a + 1, STAHL.light); b.set(tx, a + 2, STAHL.base); b.set(tx - 1, a + 3, STAHL.base); b.set(tx - 2, a + 2, STAHL.light);
      return b;
    };
  },
});
