import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SCHATTEN = hex("#6a6a72");

export const basketball = defineSprite({
  id: "basketball", category: "items",
  title: { de: "Basketball", en: "Basketball" },
  description: {
    de: "Ein Basketball als Pixel-Symbol für Inventare, Sportspiele, Schulhöfe und Turnhallen: ein orangefarbener Ball mit schwarzen Nähten, ein Kreuz und zwei Bögen an den Seiten, frei oder über seinem Schatten in der Luft, wahlweise mit Feldern in zwei Farben wie beim alten Ball. Im Rollen-Loop drehen sich die Nähte, im Sprung-Loop springt er auf und wird dabei flach gedrückt. 16 × 16 Pixel.",
    en: "A basketball as a pixel icon for inventories, sports games, school yards and gyms: an orange ball with black seams, a cross and two curves at the sides, on its own or in the air above its shadow, if wanted with panels in two colours as on the old ball. In the roll loop the seams turn, in the bounce loop it hits the ground and squashes. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 7, max: 11, default: 10, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser des Balls in Pixeln: 7 ein kleiner Ball neben anderen Dingen, 10 üblich, 11 füllt das Bild. Je kleiner der Ball, desto höher springt er.", en: "Diameter of the ball in pixels: 7 a small ball beside other things, 10 usual, 11 fills the picture. The smaller the ball, the higher it bounces." } },
    stand: { type: "choice", options: ["none", "shadow"], default: "none", label: { de: "Lage", en: "Stand" },
      labels: { none: { de: "frei", en: "on its own" }, shadow: { de: "in der Luft", en: "in the air" } },
      describe: { de: "Der Ball allein in der Bildmitte oder in der Luft über seinem dunklen Schatten am Boden, wie bei einem Wurf kurz vor dem Aufprall.", en: "The ball on its own in the middle of the picture, or in the air above its dark shadow on the ground, as on a throw just before it lands." } },
    lines: { type: "choice", options: ["classic", "cross"], default: "classic", label: { de: "Nähte", en: "Seams" },
      labels: { classic: { de: "Kreuz und Bögen", en: "cross and curves" }, cross: { de: "nur Kreuz", en: "cross only" } },
      describe: { de: "Ein Nahtkreuz und zwei Bögen an den Seiten wie bei jedem Spielball, oder nur das Kreuz, ruhiger. Bälle unter 9 Pixeln zeigen immer nur das Kreuz.", en: "A cross of seams and two curves at the sides as on every game ball, or the cross only, calmer. Balls under 9 pixels always show the cross only." } },
    panels: { type: "choice", options: ["one", "two"], default: "one", label: { de: "Felder", en: "Panels" },
      labels: { one: { de: "einfarbig", en: "one colour" }, two: { de: "zweifarbig", en: "two colours" } },
      describe: { de: "Alle Felder in der Ballfarbe, oder jedes zweite Feld in der Feldfarbe wie beim rot-weißen Ball der Siebziger und bei Streetball-Bällen.", en: "All panels in the ball colour, or every second panel in the panel colour, as on the red and white ball of the seventies and on streetball balls." } },
    colour: { type: "color", default: "#d8692a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Leders: #d8692a orange wie in der Halle, #b0552e braun-orange abgegriffen, #d0342c rot beim alten Ball.", en: "Colour of the leather: #d8692a orange as in the gym, #b0552e brownish orange when worn, #d0342c red on the old ball." } },
    panel: { type: "color", default: "#f2efe6", label: { de: "Feldfarbe", en: "Panel colour" },
      describe: { de: "Farbe jedes zweiten Feldes bei zweifarbigen Bällen: #f2efe6 weiß, #2f5fb0 blau, #f0c830 gelb.", en: "Colour of every second panel on two-coloured balls: #f2efe6 white, #2f5fb0 blue, #f0c830 yellow." } },
    seams: { type: "color", default: "#2a1c16", label: { de: "Nahtfarbe", en: "Seam colour" },
      describe: { de: "Farbe der Nähte: #2a1c16 fast schwarz wie üblich, #f2efe6 weiß auf dunklen Bällen.", en: "Colour of the seams: #2a1c16 near black as usual, #f2efe6 white on dark balls." } },
  },
  presets: {
    "game-ball": { label: { de: "Spielball", en: "Game ball" }, values: { size: 11 } },
    streetball: { label: { de: "Streetball", en: "Streetball" }, values: { colour: "#b0552e", stand: "shadow", size: 9 } },
    "old-school": { label: { de: "Alter Ball", en: "Old school" }, values: { colour: "#d0342c", panels: "two", panel: "#f2efe6", seams: "#1e2a5a" } },
    "mini-ball": { label: { de: "Kinderball", en: "Mini ball" }, values: { size: 7, colour: "#f08a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [
    { name: "idle", frames: 1, fps: 1, loop: true },
    { name: "roll", frames: 4, fps: 10, loop: true },
    { name: "bounce", frames: 4, fps: 8, loop: true },
  ],
  grounded: false,
  build(p) {
    const k = ramp(p.colour), f2 = ramp(p.panel), n = ramp(p.seams);
    const d = p.size, r = d / 2, mid = Math.ceil(d / 2) - 1;
    // Below 9 pixels the curves would close up with the cross, so small balls keep only the cross
    const boegen = p.lines === "classic" && d >= 9;
    // The ball rises at most 5 pixels; its shadow lies in row 14, under the landed ball
    const hoch = Math.min(5, 14 - d);
    const x0 = Math.floor((16 - d) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const q = animation === "roll" ? f : 0;
      const schatten = animation === "bounce" || p.stand === "shadow";
      // Height above the ground: in the bounce loop up, half, down (squashed), half
      const lift = animation === "bounce" ? [hoch, Math.ceil(hoch / 2), 0, Math.ceil(hoch / 2)][f] : hoch;
      const flach = animation === "bounce" && f === 2;
      const bw = flach ? d + 1 : d, bh = flach ? d - 1 : d;
      const bx0 = flach ? x0 - (d % 2 === 0 ? 1 : 0) : x0;
      const by0 = schatten ? 15 - lift - bh : Math.floor((16 - d) / 2);
      const cx = bx0 + bw / 2, cy = by0 + bh / 2;
      if (schatten) {
        // The shadow widens as the ball comes down and shows on both sides of the landed ball
        const sw = Math.max(3, d + 2 - 2 * lift);
        const sx = Math.round(16 / 2 - sw / 2);
        for (let i = 0; i < sw; i++) b.set(sx + i, 14, SCHATTEN);
      }
      // Pixel (i, j) of the ball back into the ball's own grid, turned q quarter turns clockwise on screen
      const eigen = (i: number, j: number): [number, number] => q === 0 ? [i, j] : q === 1 ? [j, d - 1 - i] : q === 2 ? [d - 1 - i, d - 1 - j] : [d - 1 - j, i];
      for (let y = by0; y < by0 + bh; y++) for (let x = bx0; x < bx0 + bw; x++) {
        const dx = (x + 0.5 - cx) / (bw / 2), dy = (y + 0.5 - cy) / (bh / 2), q2 = dx * dx + dy * dy;
        if (q2 > 1.02) continue;
        const seite = dx * 0.6 + dy * 0.8;
        const ton: keyof Ramp = q2 > 0.62 && seite > 0.3 ? "deep" : q2 > 0.45 && seite > 0.05 ? "dark" : seite < -0.5 && q2 > 0.15 ? "light" : "base";
        const [u, v] = eigen(Math.min(d - 1, Math.max(0, x - bx0)), Math.min(d - 1, Math.max(0, y - by0)));
        const su = (u + 0.5 - r) / r, sv = (v + 0.5 - r) / r;
        // Two arcs ")(" from circles centred outside the ball, crossing the middle row two fifths of the way to the rim
        const bogen = [-1, 1].map((s) => Math.hypot(su - s * 1.0, sv) - 0.62);
        const aussen = boegen && bogen.some((g) => g < 0);
        const zweit = p.panels === "two" && ((su < 0) !== (sv < 0)) !== aussen;
        let c = zweit ? f2[ton] : k[ton];
        const kreuz = u === mid || v === mid;
        const naht = kreuz || (boegen && bogen.some((g) => Math.abs(g) * r < 0.5));
        if (naht && q2 < 0.93) c = ton === "deep" || ton === "dark" ? n.dark : n.base;
        b.set(x, y, c);
      }
      return b;
    };
  },
});
