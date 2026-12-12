import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BAUCH = ramp("#f2f0ea"), FUSS = ramp("#e0906a"), FLAUM = ramp("#9c9a98");
const AKZENT: Record<string, string> = { emperor: "#f0b030", adelie: "#f2f0ea", rockhopper: "#f2d040" };

export const penguin = defineSprite({
  id: "penguin", category: "creatures",
  title: { de: "Pinguin", en: "Penguin" },
  description: {
    de: "Ein Pinguin im Profil für Zoo, Eis und Küste: steht, watschelt mit pendelnden Flossen und rutscht auf dem Bauch über das Eis. Kaiserpinguin mit gelbem Ohrfleck, Adeliepinguin mit weißem Augenring oder Felsenpinguin mit gelbem Schopf, erwachsen oder als graues Küken. 16 × 16 Pixel.",
    en: "A penguin in profile for zoos, ice and coasts: stands, waddles with swinging flippers and slides on its belly over the ice. Emperor with a yellow ear patch, Adélie with a white eye ring or rockhopper with a yellow crest, adult or a grey chick. 16 × 16 pixels.",
  },
  params: {
    species: { type: "choice", options: ["emperor", "adelie", "rockhopper"], default: "adelie", label: { de: "Art", en: "Species" },
      labels: { emperor: { de: "Kaiserpinguin", en: "Emperor" }, adelie: { de: "Adeliepinguin", en: "Adélie" }, rockhopper: { de: "Felsenpinguin", en: "Rockhopper" } },
      describe: { de: "Die Art: Kaiserpinguin mit gelbem Ohrfleck und gelber Brust, Adeliepinguin mit weißem Ring um das Auge, Felsenpinguin mit gelbem Schopf über dem Auge und rotem Schnabel.", en: "The species: emperor with a yellow ear patch and a yellow chest, Adélie with a white ring around the eye, rockhopper with a yellow crest over the eye and a red bill." } },
    age: { type: "choice", options: ["adult", "chick"], default: "adult", label: { de: "Alter", en: "Age" },
      labels: { adult: { de: "erwachsen", en: "adult" }, chick: { de: "Küken", en: "chick" } },
      describe: { de: "Erwachsen mit schwarzem Rücken und weißem Bauch, oder ein rundes Küken in grauem Flaum, drei Pixel kleiner.", en: "Adult with a black back and a white belly, or a round chick in grey down, three pixels smaller." } },
    height: { type: "integer", min: 10, max: 13, default: 12, label: { de: "Größe", en: "Height" },
      describe: { de: "Höhe des stehenden Pinguins in Pixeln vom Fuß bis zum Scheitel: 10 ein kleiner Felsenpinguin, 13 ein großer Kaiserpinguin.", en: "Height of the standing penguin in pixels from the feet to the crown: 10 a small rockhopper, 13 a tall emperor." } },
    backColour: { type: "color", default: "#2a2e3c", label: { de: "Rückenfarbe", en: "Back colour" },
      describe: { de: "Farbe von Rücken, Kopf und Flossen: fast Schwarz #2a2e3c, blauschwarz #26324a beim Kaiserpinguin.", en: "Colour of the back, the head and the flippers: near black #2a2e3c, blue-black #26324a for an emperor." } },
  },
  presets: {
    emperor: { label: { de: "Kaiserpinguin", en: "Emperor" }, values: { species: "emperor", height: 13, backColour: "#26324a" } },
    adelie: { label: { de: "Adeliepinguin", en: "Adélie" }, values: { species: "adelie", height: 11 } },
    rockhopper: { label: { de: "Felsenpinguin", en: "Rockhopper" }, values: { species: "rockhopper", height: 10 } },
    chick: { label: { de: "Küken", en: "Chick" }, values: { species: "emperor", age: "chick", height: 12 } },
  },
  frame: { w: W, h: H },
  directions: ["left", "right"],
  animations: [
    { name: "idle", frames: 1, fps: 1, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "slide", frames: 2, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const k = ramp(p.backColour), akz = ramp(AKZENT[p.species]), kueken = p.age === "chick";
    const schnabel = p.species === "rockhopper" ? ramp("#d0503a") : k;
    const h = kueken ? p.height - 3 : p.height, boden = 14;
    // the eye: a white ring for the Adélie, otherwise one light pixel; the rockhopper's is red like its bill
    const auge = (b: Pixels, x: number, y: number) => {
      if (kueken) { b.set(x, y, k.deep); return; }
      if (p.species === "adelie") { b.set(x, y, BAUCH.base); b.set(x, y + 1, BAUCH.dark); return; }
      b.set(x, y, p.species === "rockhopper" ? schnabel.base : BAUCH.dark);
    };
    // head marks behind the eye at (x, y): the emperor's ear patch, the rockhopper's crest sweeping back
    const kopfZeichen = (b: Pixels, x: number, y: number) => {
      if (kueken) { b.set(x - 1, y, BAUCH.base); b.set(x, y + 1, BAUCH.base); b.set(x - 1, y + 1, BAUCH.base); return; }
      if (p.species === "emperor") { b.set(x - 2, y + 1, akz.base); b.set(x - 2, y + 2, akz.dark); b.set(x - 1, y + 2, akz.base); }
      if (p.species === "rockhopper") { b.set(x, y - 1, akz.light); b.set(x - 1, y - 1, akz.base); b.set(x - 2, y - 1, akz.base); b.set(x - 3, y - 2, akz.base); b.set(x - 4, y - 2, akz.dark); }
    };
    const stehend = (walk: boolean, f: number): Pixels => {
      const b = new Pixels(W, H);
      const top = boden + 1 - h;
      // waddle: the body leans one pixel forward and back at the crown while the feet step
      const lean = walk ? [0, 1, 0, -1][f] : 0;
      const schief = (y: number) => Math.round(lean * (boden - y) / h);
      const cx = 7, rx = kueken ? 3.6 : 3.3, yo = top + 2, cy = (yo + boden) / 2, ry = (boden - yo) / 2;
      const hy = top + 2.2, hx = cx + (kueken ? 0.6 : 0.9), hr = kueken ? 2.5 : 2.4;
      // feet: two short webbed feet pointing forward, one steps ahead while the other goes back
      const schritt = walk ? [1, 0, -1, 0][f] : 0;
      [[cx - 2, schritt], [cx + 1, -schritt]].forEach(([x, s]) => { b.set(x + s, boden, FUSS.base); b.set(x + s + 1, boden, FUSS.light); });
      // body: an upright egg, dark back behind, white belly in front (grey down for a chick)
      for (let y = Math.floor(yo); y < boden; y++) for (let x = 1; x < W - 1; x++) {
        const dx = (x + 0.5 - cx - schief(y)) / rx, dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy > 1) continue;
        const vorne = dx > -0.4 && y > hy + hr - 0.5;
        if (kueken) b.set(x, y, dx > 0.7 || dy > 0.75 ? FLAUM.dark : dx < -0.6 && dy < 0 ? FLAUM.light : FLAUM.base);
        else if (vorne) b.set(x, y, dx > 0.8 || dy > 0.8 ? BAUCH.dark : BAUCH.base);
        else b.set(x, y, dx < -0.7 && dy < -0.3 ? k.light : dy > 0.75 ? k.dark : k.base);
      }
      // the emperor's yellow wash on the upper chest
      if (!kueken && p.species === "emperor") for (let y = Math.ceil(hy + hr - 0.5); y < hy + hr + 1.5; y++)
        for (let x = cx + 1; x < W - 1; x++) if (b.alpha(x + schief(y), y)) b.set(x + schief(y), y, akz.light);
      // tail: a short dark point behind, just above the feet
      b.set(cx - Math.round(rx) - 1, boden - 1, k.dark);
      // head: a round black head on top, the bill pointing forward under the eye
      const hxs = hx + schief(Math.floor(hy));
      for (let y = Math.floor(hy - hr); y <= Math.ceil(hy + hr); y++) for (let x = Math.floor(hxs - hr); x <= Math.ceil(hxs + hr); x++) {
        const dx = (x + 0.5 - hxs) / hr, dy = (y + 0.5 - hy) / hr;
        if (dx * dx + dy * dy > 1) continue;
        b.set(x, y, dx < -0.5 && dy < -0.2 ? k.light : k.base);
      }
      const ex = Math.round(hxs + 0.6), ey = Math.round(hy - 0.6), bx = Math.round(hxs + hr);
      kopfZeichen(b, ex, ey);
      auge(b, ex, ey);
      b.set(bx, ey + 1, schnabel.base); b.set(bx + 1, ey + 1, schnabel.dark);
      if (p.species === "emperor" && !kueken) { b.set(bx + 2, ey + 2, schnabel.dark); b.set(bx + 1, ey + 2, akz.base); }
      // flipper: hangs along the side over the edge of the belly; while walking it swings out behind
      const lang = kueken ? 3 : Math.max(4, h - 7), fy = Math.min(Math.round(hy + hr + 1), boden - 1 - lang), raus = walk && f % 2 ? 1 : 0;
      for (let i = 0; i < lang; i++) {
        const x = cx + schief(fy + i) - (i >= lang - 1 - raus ? 1 + raus : 0);
        b.set(x, fy + i - raus * (i >= lang - 1 ? 1 : 0), kueken ? FLAUM.dark : k.dark);
      }
      return b;
    };
    // belly slide: lying flat on the white belly, head raised forward, flippers spread back, feet trailing
    const rutscht = (f: number): Pixels => {
      const b = new Pixels(W, H);
      const rx = Math.min(4.4, h / 2 - 1.4), cx = 7 + (f ? 0.5 : 0), cy = 12, ry = kueken ? 2.3 : 2;
      for (let y = 9; y < boden + 1; y++) for (let x = 1; x < W - 1; x++) {
        const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy > 1) continue;
        if (kueken) b.set(x, y, dy > 0.5 ? FLAUM.dark : dy < -0.4 ? FLAUM.light : FLAUM.base);
        else b.set(x, y, dy > 0.1 ? (dy > 0.75 ? BAUCH.dark : BAUCH.base) : dy < -0.6 ? k.light : k.base);
      }
      const hx = Math.min(11, Math.round(cx + rx)), hy = 9;
      b.part(hx - 1, hy - 1, 3, 3, k, true);
      b.rect(hx - 1, hy, 3, 2, k.base);
      kopfZeichen(b, hx, hy - 1);
      auge(b, hx, hy - 1);
      b.set(hx + 2, hy, schnabel.base); b.set(hx + 3, hy, schnabel.dark);
      // flippers spread back and up from the shoulders, flicking a pixel higher on the second frame
      const fx = Math.round(cx + 1);
      [[0, 0], [-1, -1], [-2, -1 - f]].forEach(([x, y]) => b.set(fx + x, 10 + y, kueken ? FLAUM.dark : k.dark));
      // feet trailing at the back, soles up
      const tx = Math.round(cx - rx) - 1;
      b.set(tx, 12, FUSS.base); b.set(tx - 1, 11 + f, FUSS.light);
      // snow flicking up in front of the bill
      if (f) { b.set(hx + 2, boden, BAUCH.light); } else { b.set(hx + 1, boden, BAUCH.light); b.set(hx + 3, boden - 1, BAUCH.light); }
      return b;
    };
    const rechts = (animation: string, f: number) => (animation === "slide" ? rutscht(f) : stehend(animation === "walk", f));
    return (animation, d, f) => (d === "right" ? rechts(animation, f) : rechts(animation, f).mirrored());
  },
});
