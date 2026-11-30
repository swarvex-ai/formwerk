import { rng } from "../../core/rng";
import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 24, H = 24;
// Floor row: the last row inside the free outer ring
const BODEN = H - 2;

// Per size: body left x, length and height, top row; leg x from the body's left (far and near of the hind pair, far
// and near of the front pair); head width and height
const GROESSEN = {
  calf: { bx: 6, L: 9, bh: 4, by: 13, beine: [0, 2, 6, 8], hw: 3, hh: 3 },
  cow: { bx: 3, L: 13, bh: 6, by: 11, beine: [1, 3, 9, 11], hw: 4, hh: 4 },
  bull: { bx: 3, L: 14, bh: 7, by: 10, beine: [1, 3, 10, 12], hw: 4, hh: 4 },
} as const;

export const cow = defineSprite({
  id: "cow", category: "creatures",
  title: { de: "Kuh", en: "Cow" },
  description: {
    de: "Ein Rind im Profil für Weide, Stall und Bauernhof: steht mit schlagendem Schwanz, läuft im Kreuzgang und senkt den Kopf zum Grasen. Als Kalb, Kuh mit Euter oder Stier mit Nackenbuckel, einfarbig, gefleckt oder mit weißem Gürtel, mit Hörnern und Glocke. 24 × 24 Pixel wie das Pferd.",
    en: "A cow in profile for pasture, barn and farm: stands with a swishing tail, walks with diagonal legs together and lowers its head to graze. As a calf, a cow with an udder or a bull with a neck hump, plain, spotted or belted, with horns and a bell. 24 × 24 pixels like the horse.",
  },
  params: {
    size: { type: "choice", options: ["calf", "cow", "bull"], default: "cow",
      label: { de: "Größe", en: "Size" },
      labels: { calf: { de: "Kalb", en: "Calf" }, cow: { de: "Kuh", en: "Cow" }, bull: { de: "Stier", en: "Bull" } },
      describe: { de: "Kalb mit 9 Pixel langem Rumpf und kleinem Kopf (ohne Hörner), Kuh mit 13 Pixeln und Euter, Stier mit 14 Pixeln, tieferem Rumpf und Buckel im Nacken.", en: "Calf with a 9 pixel body and a small head (no horns), cow with 13 pixels and an udder, bull with 14 pixels, a deeper body and a hump on the neck." } },
    coat: { type: "choice", options: ["plain", "spotted", "belted"], default: "spotted",
      label: { de: "Fell", en: "Coat" },
      labels: { plain: { de: "Einfarbig", en: "Plain" }, spotted: { de: "Gefleckt", en: "Spotted" }, belted: { de: "Gürtel", en: "Belted" } },
      describe: { de: "Einfarbig wie Braunvieh, 2 bis 3 Flecken in der Fleckenfarbe wie eine Schwarzbunte (ihre Plätze folgen dem Seed) oder ein breiter Gürtel in der Fleckenfarbe um die Mitte wie beim Belted Galloway.", en: "One colour like a brown Swiss, 2 to 3 patches in the patch colour like a Holstein (the seed places them) or a broad belt in the patch colour around the middle like a Belted Galloway." } },
    horns: { type: "choice", options: ["none", "short", "long"], default: "short",
      label: { de: "Hörner", en: "Horns" },
      labels: { none: { de: "Keine", en: "None" }, short: { de: "Kurz", en: "Short" }, long: { de: "Lang", en: "Long" } },
      describe: { de: "Keine für ein hornloses Rind, kurze Hörner als ein Pixel über dem Kopf, lange als nach vorn oben gebogenes Horn über drei Pixel; das Kalb bleibt immer ohne.", en: "None for a polled cow, short horns as one pixel above the head, long ones as a horn curving forward and up over three pixels; the calf always stays without." } },
    bell: { type: "boolean", default: false, label: { de: "Glocke", en: "Bell" },
      describe: { de: "Ein = Kuhglocke aus Messing an einem Lederriemen unter dem Hals, wie auf der Alm, aus = ohne.", en: "On = a brass cow bell on a leather strap under the neck, as on an alpine pasture, off = without." } },
    bodyColour: { type: "color", default: "#ecebe6", label: { de: "Fellfarbe", en: "Coat colour" },
      describe: { de: "Grundfarbe des Fells: Weiß #ecebe6 bei der Schwarzbunten, Braun #8a6a4e beim Braunvieh, Rotbraun #9a4a2a beim Highland-Rind, Schwarz #2e2a28 beim Galloway.", en: "Base colour of the coat: white #ecebe6 on a Holstein, brown #8a6a4e on a brown Swiss, red-brown #9a4a2a on a Highland, black #2e2a28 on a Galloway." } },
    patchColour: { type: "color", default: "#2e2a28", label: { de: "Fleckenfarbe", en: "Patch colour" },
      describe: { de: "Farbe der Flecken oder des Gürtels: Schwarz #2e2a28 bei der Schwarzbunten, Rotbraun #8a3a22 bei der Rotbunten, Weiß #ecebe6 beim Gürtel des Galloways.", en: "Colour of the patches or the belt: black #2e2a28 on a Holstein, red-brown #8a3a22 on a red Holstein, white #ecebe6 for the belt of a Galloway." } },
  },
  presets: {
    holstein: { label: { de: "Schwarzbunte", en: "Holstein" }, values: { coat: "spotted", bodyColour: "#ecebe6", patchColour: "#2e2a28" } },
    "brown-swiss": { label: { de: "Braunvieh", en: "Brown Swiss" }, values: { coat: "plain", bodyColour: "#8a6a4e", bell: true } },
    galloway: { label: { de: "Galloway mit Gürtel", en: "Belted Galloway" }, values: { coat: "belted", horns: "none", bodyColour: "#2e2a28", patchColour: "#ecebe6" } },
    calf: { label: { de: "Kalb", en: "Calf" }, values: { size: "calf", coat: "spotted", patchColour: "#8a3a22" } },
    bull: { label: { de: "Stier", en: "Bull" }, values: { size: "bull", coat: "plain", horns: "long", bodyColour: "#9a4a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["left", "right"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "graze", frames: 2, fps: 2, loop: true },
  ],
  grounded: true,
  build(p, seed) {
    const k = ramp(p.bodyColour), fl = ramp(p.patchColour), horn = ramp("#d8ccb0"), rosa = ramp("#e0a0a0");
    const messing = ramp("#c8a040"), huf = ramp("#3a3230").base;
    const { bx, L, bh, by, beine, hw, hh } = GROESSEN[p.size];
    const hörner = p.size === "calf" ? "none" : p.horns;
    // Patches: one per stretch of the body, alternately over the back and low on the flank; their shift in the stretch
    // follows the seed. A slanted blob of 3, 4 and 3 pixels in three rows, kept inside the body
    const r = rng(seed), n = p.coat === "spotted" ? 2 + Math.floor(r() * 2) : 0, abschnitt = (L - 1) / Math.max(1, n);
    const flecken = Array.from({ length: n }, (_, i) => [bx + 1 + Math.floor(i * abschnitt + r() * Math.max(0, abschnitt - 2)),
      i % 2 === 0 ? by + Math.floor(r() * 2) : by + bh - 3 - Math.floor(r() * 2)]);
    // Broad head: top row with ear behind and horn above, the eye, a pink muzzle at the front bottom with a nostril
    const kopf = (b: Pixels, hx: number, hy: number) => {
      b.rect(hx, hy, hw, hh, k.base);
      b.rect(hx, hy, hw, 1, k.light);
      b.set(hx + 1, hy + 1, k.deep);
      b.rect(hx + hw - 2, hy + hh - 2, 2, 2, rosa.base);
      b.set(hx + hw - 1, hy + hh - 2, rosa.dark);
      b.set(hx + hw - 2, hy + hh - 1, rosa.dark);
      if (p.coat === "spotted" && p.size !== "calf") b.rect(hx + 1, hy, 2, 1, fl.base);
      b.set(hx - 1, hy + 1, k.dark); b.set(hx - 2, hy + 1, k.deep);
      if (hörner === "short") b.set(hx + 1, hy - 1, horn.base);
      if (hörner === "long") { b.set(hx, hy - 1, horn.base); b.set(hx + 1, hy - 2, horn.light); b.set(hx + 2, hy - 3, horn.dark); }
    };
    const rechts = (animation: string, f: number): Pixels => {
      const b = new Pixels(W, H);
      const walk = animation === "walk", graze = animation === "graze";
      // Legs 2 px wide in diagonal pairs (hind near with front far), the forward leg of a pair lifted by one pixel
      const stride = walk ? [[-1, 1, 1, -1], [0, 0, 0, 0], [1, -1, -1, 1], [0, 0, 0, 0]][f] : [0, 0, 0, 0];
      const hebt = walk ? [[0, 0, 0, 0], [0, 1, 1, 0], [0, 0, 0, 0], [1, 0, 0, 1]][f] : [0, 0, 0, 0];
      beine.forEach((dx, i) => {
        const x = bx + dx + stride[i], fern = i % 2 === 0, fuss = BODEN - hebt[i];
        b.rect(x, by + bh, 2, fuss - (by + bh), fern ? k.dark : k.base);
        b.rect(x, fuss, 2, 1, huf);
      });
      // Boxy body with a straight back; the bull's hump rises over the shoulders
      b.part(bx, by, L, bh, k, true);
      if (p.size === "bull") { b.rect(bx + L - 5, by - 1, 4, 1, k.base); b.rect(bx + L - 4, by - 2, 2, 1, k.light); }
      for (const [x, y] of flecken) for (const [dx, w, dy] of [[1, 3, 0], [0, 4, 1], [0, 3, 2]]) {
        for (let i = dx; i < dx + w; i++) if (x + i <= bx + L - 2) b.set(x + i, y + dy, fl.base);
      }
      if (p.coat === "belted") b.rect(bx + Math.floor(L * 0.35), by, Math.max(3, Math.round(L * 0.3)), bh, fl.base);
      // Udder between the hind legs and the belly middle, two teats below
      if (p.size === "cow") {
        const ux = bx + beine[1] + 2;
        b.rect(ux, by + bh, 3, 1, rosa.base);
        b.rect(ux, by + bh + 1, 3, 1, rosa.light);
        b.set(ux, by + bh + 2, rosa.dark); b.set(ux + 2, by + bh + 2, rosa.dark);
      }
      // Tail from the rump, hanging close to the hind legs; the dark tuft swishes out by one pixel on the second idle frame
      const swish = animation === "idle" && f === 1 ? 1 : 0, tl = bh + 2;
      b.set(bx - 1, by, k.dark);
      b.rect(bx - 1, by + 1, 1, tl - 2, k.dark);
      b.rect(bx - 1 - swish, by + tl - 1, 1, 2, fl.deep);
      const nx = bx + L;
      if (graze) {
        // Neck sloping forward and down to the grass, the muzzle on the floor row; the head nibbles forward by one pixel
        const hx = nx + 1 + f, hy = BODEN - hh + 1;
        for (let y = by; y < hy; y++) {
          const x = Math.round(nx - 1 + ((hx - nx) * (y - by)) / Math.max(1, hy - by));
          b.rect(x, y, 3, 1, k.base);
          b.set(x + 2, y, k.dark);
        }
        kopf(b, hx, hy);
        return b;
      }
      // Short thick neck with a dewlap below, the head held forward at the height of the back
      b.rect(nx, by, 2, bh - 2, k.base);
      b.set(nx, by, k.light);
      b.rect(nx, by + bh - 2, 2, 1, k.dark);
      kopf(b, nx + 2, by - 1);
      if (p.bell) {
        b.rect(nx, by + 2, 2, 1, huf);
        b.rect(nx, by + bh - 1, 2, 2, messing.base);
        b.set(nx, by + bh - 1, messing.light);
        b.set(nx + 1, by + bh + 1, messing.deep);
      }
      return b;
    };
    return (animation, d, f) => (d === "right" ? rechts(animation, f) : rechts(animation, f).mirrored());
  },
});
