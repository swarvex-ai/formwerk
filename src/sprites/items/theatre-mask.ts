import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const LOCH = hex("#1e1820");

// one mask as rows from the top: L light, B base, D dark, K deep (eyes, mouth, a dark edge), . empty; the last two rows
// are the chin
const STIRN = ["..LBBB..", ".LBBBBD.", "LBBBBBBD"];
const LACHEN = ["LBKBBKBD", "LKBKKBKD", "LBBBBBBD", "LKKKKKKD", "LBKKKKBD"];
const WEINEN = ["LBKBBKBD", "LKKBBKKD", "LBBBBBBD", "LBKKKKBD", "LKKBBKKD"];
const KINN: Record<string, string[]> = { round: [".BBBBBD.", "..BBDD.."], pointed: ["..BBBD..", "...BD..."] };

export const theatreMask = defineSprite({
  id: "theatre-mask", category: "items",
  title: { de: "Theatermaske", en: "Theatre mask" },
  description: {
    de: "Theatermasken als Pixel-Symbol für Theater, Bühnen, Rollenspiele und Inventare: die lachende Maske der Komödie und die weinende der Tragödie, beide zusammen schräg übereinander oder eine allein, mit rundem oder spitzem Kinn und mit Bändern an den Seiten oder ohne. Im Lauf \"nod\" nicken die Masken nacheinander. 16 × 16 Pixel.",
    en: "Theatre masks as a pixel icon for theatres, stages, role-playing games and inventories: the laughing mask of comedy and the weeping mask of tragedy, both together offset one over the other or one alone, with a round or pointed chin and with ribbons at the sides or none. In the \"nod\" loop the masks nod in turn. 16 × 16 pixels.",
  },
  params: {
    mask: { type: "choice", options: ["both", "comedy", "tragedy"], default: "both", label: { de: "Maske", en: "Mask" },
      labels: { both: { de: "beide", en: "both" }, comedy: { de: "Komödie", en: "comedy" }, tragedy: { de: "Tragödie", en: "tragedy" } },
      describe: { de: "Beide Masken, die lachende vorn links und die weinende dahinter rechts oben, wie das Zeichen des Theaters, oder nur die lachende Maske der Komödie, oder nur die weinende der Tragödie.", en: "Both masks, the laughing one in front at the left and the weeping one behind it at the top right, like the sign of the theatre, or only the laughing mask of comedy, or only the weeping mask of tragedy." } },
    chin: { type: "choice", options: ["round", "pointed"], default: "round", label: { de: "Kinn", en: "Chin" },
      labels: { round: { de: "rund", en: "round" }, pointed: { de: "spitz", en: "pointed" } },
      describe: { de: "Ein rundes Kinn wie ein ovales Gesicht, oder ein spitzes Kinn wie bei einer venezianischen Maske.", en: "A round chin like an oval face, or a pointed chin like a Venetian mask." } },
    ribbon: { type: "boolean", default: true, label: { de: "Bänder", en: "Ribbons" },
      describe: { de: "An: an den Seiten der Maske hängen von der Höhe der Augen Bänder herab, mit denen man sie bindet; bei beiden Masken nur links an der vorderen. Aus: keine Bänder.", en: "On: ribbons hang down from eye height at the sides of the mask, to tie it on; with both masks only at the left of the front one. Off: no ribbons." } },
    comedy: { type: "color", default: "#f0c040", label: { de: "Komödie", en: "Comedy" },
      describe: { de: "Farbe der lachenden Maske: #f0c040 gold, #f2ead8 weiß, #d84a3a rot.", en: "Colour of the laughing mask: #f0c040 gold, #f2ead8 white, #d84a3a red." } },
    tragedy: { type: "color", default: "#b8c0cc", label: { de: "Tragödie", en: "Tragedy" },
      describe: { de: "Farbe der weinenden Maske: #b8c0cc silber, #f0c040 gold, #4a6ab0 blau.", en: "Colour of the weeping mask: #b8c0cc silver, #f0c040 gold, #4a6ab0 blue." } },
    band: { type: "color", default: "#b02a3a", label: { de: "Band", en: "Ribbon" },
      describe: { de: "Farbe der Bänder: #b02a3a rot wie ein Theatervorhang, #6a3a9a lila, #2a6a4a grün.", en: "Colour of the ribbons: #b02a3a red like a theatre curtain, #6a3a9a purple, #2a6a4a green." } },
  },
  presets: {
    drama: { label: { de: "Drama", en: "Drama" }, values: { mask: "both", chin: "pointed", comedy: "#f2ead8", tragedy: "#f0c040" } },
    jester: { label: { de: "Narr", en: "Jester" }, values: { mask: "comedy", chin: "pointed", comedy: "#d84a3a", band: "#f0c040" } },
    lament: { label: { de: "Klage", en: "Lament" }, values: { mask: "tragedy", ribbon: false, tragedy: "#4a6ab0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "nod", frames: 4, fps: 4, loop: true }],
  grounded: false,
  build(p) {
    const lach = ramp(p.comedy), wein = ramp(p.tragedy), band = ramp(p.band);
    const kinn = KINN[p.chin as string];
    const zeilen = (gesicht: string[]) => [...STIRN, ...gesicht, ...kinn];
    const farbe = (r: Ramp, c: string) => c === "L" ? r.light : c === "D" ? r.dark : c === "K" ? LOCH : r.base;
    // Draws one mask with its top-left corner at (ox, oy); its ribbons hang at the columns `seiten` from its left edge
    const maske = (b: Pixels, gesicht: string[], r: Ramp, ox: number, oy: number, seiten: number[]) => {
      const z = zeilen(gesicht);
      z.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") b.set(ox + x, oy + y, farbe(r, c)); }));
      if (p.ribbon) {
        for (const sx of seiten)
          for (let y = 4; y <= 8; y++) b.set(ox + sx, oy + y, y === 4 ? band.deep : (y & 1) ? band.base : band.dark);
      }
    };
    // A dark edge around the front mask where it covers the back one
    const kante = (b: Pixels, gesicht: string[], r: Ramp, ox: number, oy: number) => {
      const z = zeilen(gesicht), drin = (x: number, y: number) => y >= 0 && y < z.length && x >= 0 && x < 8 && z[y][x] !== ".";
      for (let y = -1; y <= z.length; y++) for (let x = -1; x <= 8; x++) {
        if (drin(x, y)) continue;
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => drin(x + dx, y + dy)) && b.alpha(ox + x, oy + y)) b.set(ox + x, oy + y, r.deep);
      }
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const nick = animation === "nod" ? f : -1;
      if (p.mask === "both") {
        // the weeping mask behind at the top right, the laughing one in front at the bottom left; only the front one has
        // room for its ribbon
        maske(b, WEINEN, wein, 7, nick === 1 ? 1 : 2, []);
        const fy = nick === 3 ? 4 : 5;
        kante(b, LACHEN, wein, 2, fy);
        maske(b, LACHEN, lach, 2, fy, [-1]);
      } else {
        const tragisch = p.mask === "tragedy";
        maske(b, tragisch ? WEINEN : LACHEN, tragisch ? wein : lach, 4, nick === 1 || nick === 2 ? 2 : 3, [-1, 8]);
      }
      return b;
    };
  },
});
