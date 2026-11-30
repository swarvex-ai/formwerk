import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const GLAS = hex("#4a5058"), LICHT = hex("#ffd86a");

export const keeper = defineSprite({
  id: "keeper", category: "characters",
  title: { de: "Leuchtturmwärter", en: "Lighthouse keeper" },
  description: {
    de: "Ein Leuchtturmwärter im dicken Strickpullover mit Rollkragen, Gummistiefeln und Mütze, der mit der Laterne leuchtet oder durch das Fernrohr aufs Meer schaut: Statur, Kopfbedeckung, Bart, was er trägt, Licht an oder aus, dazu Haut-, Haar-, Pullover-, Mützen-, Messing- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A lighthouse keeper in a thick roll-neck knitted jumper, rubber boots and a hat, who shines the lantern or looks out to sea through the spyglass: build, headwear, beard, what he carries, light on or off, plus skin, hair, jumper, hat, brass and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["cap", "beanie", "souwester"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Schirmmütze", en: "Peaked cap" }, beanie: { de: "Strickmütze", en: "Watch cap" }, souwester: { de: "Südwester", en: "Sou'wester" } },
      describe: { de: "Eine Schirmmütze mit dunklem Schirm, eine Strickmütze mit umgeschlagenem Rand oder ein Südwester, der Regenhut mit breiter Krempe, die hinten tiefer hängt.", en: "A peaked cap with a dark peak, a knitted watch cap with a turned-up brim, or a sou'wester, the rain hat with a wide brim that hangs lower at the back." } },
    beard: { type: "boolean", default: true, label: { de: "Bart", en: "Beard" },
      describe: { de: "Ein Vollbart in der Haarfarbe über Kinn und Wangen, vier Pixel hoch.", en: "A full beard in the hair colour over chin and cheeks, four pixels tall." } },
    carries: { type: "choice", options: ["lantern", "spyglass"], default: "lantern", label: { de: "Trägt", en: "Carries" },
      labels: { lantern: { de: "Laterne", en: "Lantern" }, spyglass: { de: "Fernrohr", en: "Spyglass" } },
      describe: { de: "Eine Sturmlaterne, die er in der Hand trägt und in der Ausguck-Animation hochhält, oder ein Fernrohr aus Messing, das er dort ans Auge setzt.", en: "A storm lantern that he carries in his hand and holds up in the lookout animation, or a brass spyglass that he puts to his eye there." } },
    lit: { type: "boolean", default: true, label: { de: "Licht an", en: "Lit" },
      describe: { de: "Ob die Laterne brennt: ein gelbes Licht, das in der Ausguck-Animation flackert; aus ist das Glas grau.", en: "Whether the lantern burns: a yellow light that flickers in the lookout animation; unlit the glass is grey." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#8a8a88", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart, grau bei einem alten Wärter, braun oder schwarz bei einem jungen.", en: "Colour of the hair and beard, grey for an old keeper, brown or black for a young one." } },
    jumper: { type: "color", default: "#2a3448", label: { de: "Pullover", en: "Jumper" },
      describe: { de: "Farbe des Strickpullovers und der Ärmel, meist Marineblau, auch Naturweiß oder Dunkelgrün.", en: "Colour of the knitted jumper and sleeves, usually navy, also cream or dark green." } },
    hatColour: { type: "color", default: "#2a3448", label: { de: "Mützenfarbe", en: "Hat colour" },
      describe: { de: "Farbe der Mütze oder des Hutes: Dunkelblau für Schirm- und Strickmütze, Gelb für einen Südwester aus Ölzeug.", en: "Colour of the cap or hat: navy for the peaked cap and watch cap, yellow for an oilskin sou'wester." } },
    brass: { type: "color", default: "#c89a3a", label: { de: "Messing", en: "Brass" },
      describe: { de: "Farbe von Laternengestell und Fernrohr, Messing oder dunkles Eisen.", en: "Colour of the lantern frame and the spyglass, brass or dark iron." } },
    trousers: { type: "color", default: "#2e2e34", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
  },
  presets: {
    keeper: { label: { de: "Leuchtturmwärter", en: "Lighthouse keeper" }, values: { carries: "lantern" } },
    lookout: { label: { de: "Ausguck", en: "Lookout" }, values: { carries: "spyglass", headwear: "beanie", build: "slim", beard: false, hairColour: "#4a3020", jumper: "#d8d0bc" } },
    storm: { label: { de: "Sturmnacht", en: "Storm night" }, values: { headwear: "souwester", hatColour: "#e0b030", jumper: "#2a4a3a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "lookout", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), pulli = ramp(p.jumper), hut = ramp(p.hatColour), hose = ramp(p.trousers), mes = ramp(p.brass);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0, laterne = p.carries === "lantern";
    // The lantern, 3 × 5 pixels with its top row at y: ring, cap, glass (lit or grey), base
    const lampe = (b: Pixels, x: number, y: number, f: number) => {
      b.set(x + 1, y, mes.dark); b.rect(x, y + 1, 3, 1, mes.base);
      b.rect(x, y + 2, 3, 2, p.lit ? (f % 2 === 1 ? mes.light : LICHT) : GLAS);
      b.rect(x, y + 4, 3, 1, mes.dark);
    };
    // The hat on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopfbedeckung = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.headwear === "cap") {
        b.part(x, 4 + y, w, 3, hut, true); b.rect(x, 7 + y, w, 1, hut.dark);
        if (seite) b.rect(x + 6, 8 + y, 5, 1, hut.deep);
        else if (!hinten) b.rect(x + 1, 8 + y, w - 2, 1, hut.deep);
      } else if (p.headwear === "beanie") {
        b.part(x, 3 + y, w, 5, hut, true); b.rect(x, 8 + y, w, 1, hut.dark);
      } else {
        b.part(x + 1, 4 + y, w - 2, 4, hut, true);
        if (seite) { b.rect(x - 1, 8 + y, w + 2, 1, hut.dark); b.rect(x - 2, 9 + y, 3, 1, hut.dark); }
        else { b.rect(x - 2, 8 + y, w + 4, 1, hut.dark); if (hinten) b.rect(x - 1, 9 + y, w + 2, 1, hut.dark); }
      }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", schauen = animation === "lookout";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : schauen ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 3, r); b.part(x, 27, 3, 2, STIEFEL); b.part(x, 29, 4, 2, STIEFEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The jumper with a roll neck and a ribbed hem
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, pulli);
      b.rect(10, 16 + hub, 5, 1, pulli.dark); b.rect(9 - k, 24 + hub, 6 + 2 * k, 1, pulli.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (p.beard) { b.part(12, 12 + hub, 6, 4, haar); b.set(16, 13 + hub, haut.dark); }
      kopfbedeckung(b, 9, 9, hub, true, false);
      const stufe = schauen ? [0, 1, 2, 1][f] : 0;
      if (stufe && !laterne) {
        if (stufe === 1) { b.part(11, 16, 2, 4, pulli); b.rect(12, 20, 5, 2, pulli.dark); b.part(17, 20, 2, 2, haut); b.part(14, 19, 8, 1, mes); }
        else { b.part(11, 16, 2, 2, pulli); b.rect(13, 14, 3, 2, pulli.dark); b.part(16, 12, 2, 2, haut); b.part(16, 10, 6, 2, mes); b.set(21, 10, mes.dark); }
      } else if (stufe === 1) {
        b.part(11, 16, 2, 4, pulli); b.rect(12, 20, 5, 2, pulli.dark); b.part(17, 20, 2, 2, haut); lampe(b, 17, 22, f);
      } else if (stufe === 2) {
        b.part(11, 16, 2, 2, pulli); b.rect(12, 17, 6, 2, pulli.dark); b.part(18, 16, 2, 2, haut); lampe(b, 18, 18, f);
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, pulli); b.part(11 + schwung, 21 + hub, 2, 2, haut);
        if (laterne) lampe(b, 11 + schwung, 23 + hub, 0);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", schauen = animation === "lookout", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : schauen ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number, lampeHier: boolean) => {
        b.part(x, 16 + hub + vor, 2, 5, pulli); b.part(x, 21 + hub + vor, 2, 2, haut);
        if (lampeHier) lampe(b, x, 23 + hub + vor, 0);
      };
      b.part(8, 25 + links, 4, 2, hose); b.part(12, 25 + rechts, 4, 2, hose);
      b.part(8, 27 + links, 4, 4, STIEFEL); b.part(12, 27 + rechts, 4, 4, STIEFEL);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, pulli);
      b.rect(9, 16 + hub, 6, 1, pulli.dark); b.rect(7 - k, 24 + hub, 10 + 2 * k, 1, pulli.dark);
      // Two cables knitted down the front
      if (!hinten) { b.rect(10, 18 + hub, 1, 5, pulli.dark); b.rect(13, 18 + hub, 1, 5, pulli.dark); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        if (p.beard) { b.part(8, 12 + hub, 8, 4, haar); b.rect(11, 13 + hub, 2, 1, haut.dark); }
        else b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 8 + hub, 1, 3, haar.base); b.rect(16, 8 + hub, 1, 3, haar.base);
      } else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopfbedeckung(b, 7, 10, hub, false, hinten);
      const stufe = schauen ? [0, 1, 2, 1][f] : 0;
      // The arm on the right of the image holds the lantern or spyglass; the other one hangs still
      const ax = hinten ? 5 - k : 17 + k, still = hinten ? 17 + k : 5 - k;
      if (stufe && !laterne) {
        arm(still, 0, false);
        if (hinten) { b.part(ax, 16, 2, 2, pulli); b.part(ax + 1, 13, 2, 3, pulli); b.part(ax + 1, 11, 2, 2, haut); }
        else if (stufe === 1) { b.part(ax, 16, 2, 3, pulli); b.rect(15, 19, 2 + k, 2, pulli.dark); b.part(13, 19, 2, 2, haut); b.part(13, 17, 2, 2, mes); }
        else { b.part(ax, 15, 2, 3, pulli); b.rect(15, 14, 2 + k, 2, pulli.dark); b.part(15, 12, 2, 2, haut); b.part(13, 10, 3, 3, mes); b.set(14, 11, GLAS); }
      } else if (stufe) {
        arm(still, 0, false);
        // Halfway the forearm points up and out, then the arm goes straight up beside the head with the lantern
        const x1 = hinten ? ax - 1 : ax + 2, x2 = hinten ? ax - 1 : ax + 1;
        if (stufe === 1) { b.part(ax, 14, 2, 3, pulli); b.part(x1, 11, 2, 3, pulli); b.part(x1, 9, 2, 2, haut); lampe(b, x1 - (hinten ? 1 : 0), 4, f); }
        else { b.part(ax, 15, 2, 2, pulli); b.part(x2, 10, 2, 5, pulli); b.part(x2, 8, 2, 2, haut); lampe(b, x2 - (hinten ? 1 : 0), 3, f); }
      } else {
        arm(5 - k, gehen && f === 2 ? 1 : 0, laterne && hinten); arm(17 + k, gehen && f === 0 ? 1 : 0, laterne && !hinten);
      }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
