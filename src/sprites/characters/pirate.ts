import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HEMD = hex("#ece6d4"), STAHL = hex("#b4bcc4");

export const pirate = defineSprite({
  id: "pirate", category: "characters",
  title: { de: "Pirat", en: "Pirate" },
  description: {
    de: "Eine Piratin oder ein Pirat in langem, offenem Rock über einem hellen Hemd, mit Schärpe um die Hüfte und hohen Stiefeln, mit Dreispitz, Kopftuch oder bloßem Haar, wahlweise einer Augenklappe und einem Bart, in der Hand ein Entermesser oder ein Fernrohr; bei der Arbeit wird das Entermesser geschwungen oder das Fernrohr ans Auge gesetzt und ausgezogen: Statur, Kopfbedeckung, Augenklappe, Bart, Werkzeug, dazu Haut-, Haar-, Rock-, Schärpen- und Lederfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A pirate in a long open coat over a pale shirt, with a sash round the waist and tall boots, wearing a tricorn hat, a bandana or bare hair, optionally an eye patch and a beard, holding a cutlass or a spyglass; at work they swing the cutlass or raise the spyglass to the eye and pull it out: build, headwear, eye patch, beard, tool, plus skin, hair, coat, sash and leather colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["tricorn", "bandana", "none"], default: "tricorn", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { tricorn: { de: "Dreispitz", en: "tricorn" }, bandana: { de: "Kopftuch", en: "bandana" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Dreispitz aus Leder mit hochgeschlagener Krempe und goldener Borte, ein Kopftuch in der Schärpenfarbe mit Knoten an der Seite, oder keine Kopfbedeckung mit Haar bis in den Nacken.", en: "A leather tricorn with a turned-up brim and gold trim, a bandana in the sash colour knotted at the side, or no headwear with hair down to the neck." } },
    patch: { type: "choice", options: ["patch", "none"], default: "patch", label: { de: "Augenklappe", en: "Eye patch" },
      labels: { patch: { de: "Augenklappe", en: "eye patch" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine schwarze Klappe über dem linken Auge an einem Band quer um den Kopf, oder zwei freie Augen.", en: "A black patch over the left eye on a strap across the head, or both eyes free." } },
    beard: { type: "choice", options: ["beard", "none"], default: "beard", label: { de: "Bart", en: "Beard" },
      labels: { beard: { de: "Vollbart", en: "full beard" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Ein Vollbart in der Haarfarbe um Kinn und Wangen, der den Mund frei lässt, oder ein glattes Kinn.", en: "A full beard in the hair colour round the chin and cheeks that leaves the mouth free, or a smooth chin." } },
    tool: { type: "choice", options: ["cutlass", "spyglass"], default: "cutlass", label: { de: "Werkzeug", en: "Tool" },
      labels: { cutlass: { de: "Entermesser", en: "cutlass" }, spyglass: { de: "Fernrohr", en: "spyglass" } },
      describe: { de: "Ein kurzes, gebogenes Entermesser mit Messingkorb, das bei der Arbeit von oben quer über den Körper geschlagen wird, oder ein Fernrohr aus Messing, das ans Auge gesetzt und ausgezogen wird.", en: "A short curved cutlass with a brass guard that is swung from high across the body at work, or a brass spyglass that is raised to the eye and pulled out." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel; Seeleute sind oft sonnengebräunt.", en: "Skin colour of face and hands, from light to dark; sailors are often tanned." } },
    hairColour: { type: "color", default: "#2a2220", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: schwarz, braun, rot oder grau.", en: "Colour of hair and beard: black, brown, red or grey." } },
    coat: { type: "color", default: "#2c3e6a", label: { de: "Rock", en: "Coat" },
      describe: { de: "Farbe des langen Rocks: Marineblau, Weinrot, Schwarz oder ein verblichenes Braun.", en: "Colour of the long coat: navy blue, wine red, black or a faded brown." } },
    sash: { type: "color", default: "#b83228", label: { de: "Schärpe und Kopftuch", en: "Sash and bandana" },
      describe: { de: "Farbe der Schärpe um die Hüfte und des Kopftuchs: meist ein kräftiges Rot, auch Gelb oder Grün.", en: "Colour of the sash round the waist and of the bandana: usually a strong red, also yellow or green." } },
    leather: { type: "color", default: "#3a2a22", label: { de: "Leder", en: "Leather" },
      describe: { de: "Farbe von Dreispitz, Gürtel und Stiefeln: Schwarz, Dunkelbraun oder Rotbraun.", en: "Colour of the tricorn, belt and boots: black, dark brown or russet." } },
  },
  presets: {
    captain: { label: { de: "Kapitän", en: "Captain" }, values: { hat: "tricorn", patch: "patch", beard: "beard", tool: "cutlass" } },
    lookout: { label: { de: "Ausguck", en: "Lookout" }, values: { hat: "bandana", patch: "none", beard: "none", tool: "spyglass", skin: "#e0b08a", hairColour: "#a85a2a", coat: "#6a4a30", sash: "#3a6ab0" } },
    buccaneer: { label: { de: "Freibeuterin", en: "Buccaneer" }, values: { hat: "none", patch: "none", beard: "none", tool: "cutlass", skin: "#8a5a3c", hairColour: "#1e1a18", coat: "#6a2030", sash: "#2a7a5a", leather: "#5a3a24" } },
    bosun: { label: { de: "Bootsmann", en: "Bosun" }, values: { build: "stout", hat: "bandana", patch: "patch", beard: "beard", tool: "cutlass", hairColour: "#8a8a84", coat: "#3a3a3a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 8, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), rock = ramp(p.coat), tuch = ramp(p.sash), leder = ramp(p.leather);
    const messing = ramp("#c8a040");
    const AUGE = haar.deep, k = p.build === "stout" ? 1 : 0, saebel = p.tool === "cutlass", klappe = p.patch === "patch";
    const aermel: Ramp = { ...rock, light: rock.base, base: rock.dark, dark: rock.dark };
    const hose: Ramp = { ...leder, light: leder.base, base: leder.dark, dark: leder.deep };
    // A line one pixel wide from x0, y0 to x1, y1
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof HEMD) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The cutlass from the hand at hx, hy to the tip at tx, ty: a brass guard at the hand, the steel blade with a
    // pale edge on its last pixel
    const klinge = (b: Pixels, hx: number, hy: number, tx: number, ty: number) => {
      linie(b, hx, hy, tx, ty, STAHL); b.set(tx, ty, HEMD);
      const sx = Math.sign(tx - hx), sy = Math.sign(ty - hy);
      b.set(hx + sx, hy + sy, messing.base); b.set(hx + sx + (sy !== 0 ? 1 : 0), hy + sy + (sx !== 0 ? 1 : 0), messing.dark);
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, rueck: boolean) => {
      if (p.hat === "tricorn") {
        if (seite) {
          b.part(x + 1, 3 + y, w - 3, 4, leder, true);
          b.rect(x - 1, 6 + y, w + 1, 1, leder.dark); b.rect(x - 1, 4 + y, 2, 2, leder.base); b.rect(x + w - 2, 4 + y, 2, 2, leder.base);
          b.rect(x - 1, 6 + y, w + 1, 1, leder.dark); b.set(x - 1, 4 + y, messing.base); b.set(x + w - 1, 4 + y, messing.base);
        } else {
          b.part(x + 1, 3 + y, w - 2, 4, leder, true);
          b.rect(x - 2, 6 + y, w + 4, 1, leder.dark); b.rect(x - 2, 4 + y, 2, 2, leder.base); b.rect(x + w, 4 + y, 2, 2, leder.base);
          b.set(x - 2, 4 + y, messing.base); b.set(x + w + 1, 4 + y, messing.base);
          if (!rueck) { b.rect(x + w / 2 - 1, 6 + y, 2, 2, leder.base); b.rect(x + w / 2 - 1, 7 + y, 2, 1, messing.base); }
        }
        if (!rueck) { b.set(x, 7 + y, haar.base); b.set(x + w - 1, 7 + y, haar.base); }
        else b.rect(x, 7 + y, w, 3, haar.base);
      } else if (p.hat === "bandana") {
        b.part(x, 4 + y, w, 4, tuch, true);
        if (seite) { b.part(x - 2, 6 + y, 2, 3, tuch); b.set(x - 2, 9 + y, tuch.dark); b.rect(x, 8 + y, 2, 3, haar.base); }
        else if (rueck) { b.rect(x, 8 + y, w, 3, haar.base); b.part(x + w / 2 - 1, 7 + y, 2, 4, tuch); }
        else { b.part(x + w, 6 + y, 2, 3, tuch); b.set(x + w + 1, 9 + y, tuch.dark); b.rect(x, 8 + y, 1, 3, haar.base); }
      } else {
        b.rect(x + 1, 5 + y, w - 2, 1, haar.base); b.rect(x, 6 + y, w, 2, haar.base);
        if (seite) b.rect(x, 8 + y, 3, 6, haar.base);
        else if (!rueck) { b.rect(x - 1, 7 + y, 1, 6, haar.base); b.rect(x + w, 7 + y, 1, 6, haar.base); }
      }
    };
    // The face from the front: eyes, the patch over the left eye (on the viewer's right) and the beard
    const gesicht = (b: Pixels, y: number) => {
      b.set(9, 11 + y, AUGE);
      if (klappe) { b.rect(14, 10 + y, 2, 2, AUGE); linie(b, 7, 8 + y, 14, 10 + y, AUGE); linie(b, 16, 10 + y, 16, 10 + y, AUGE); }
      else b.set(14, 11 + y, AUGE);
      if (p.beard === "beard") { b.rect(8, 13 + y, 8, 3, haar.base); b.rect(7, 11 + y, 1, 3, haar.base); b.rect(16, 11 + y, 1, 3, haar.base); }
      b.rect(11, 13 + y, 2, 1, haut.dark);
    };
    // Coat, shirt, sash and breeches between columns x and x + w - 1
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean) => {
      b.part(x, 16 + y, w, 10, rock);
      const m = x + w / 2;
      if (vorn) {
        // The coat stands open: the shirt in a V at the neck, the sash, the breeches between the coat tails
        b.rect(m - 2, 16 + y, 4, 2, HEMD); b.rect(m - 1, 18 + y, 2, 3, HEMD);
        b.set(m - 3, 17 + y, messing.base); b.set(m + 2, 17 + y, messing.base); b.set(m - 3, 19 + y, messing.base); b.set(m + 2, 19 + y, messing.base);
        b.rect(m - 2, 23 + y, 4, 3, hose.base);
      } else b.rect(m, 22 + y, 1, 4, rock.dark);
      b.rect(x, 21 + y, w, 2, tuch.base); b.rect(x, 22 + y, w, 1, tuch.dark);
      if (vorn) { b.rect(x + 1, 23 + y, 1, 2, tuch.base); b.set(x + 1, 25 + y, tuch.dark); }
    };
    // Breeches and tall boots with a turned-down cuff, a foot at column x
    const stiefel = (b: Pixels, x: number, y: number, vorn: number) => {
      b.part(x, 26 + y, 3, 2, hose);
      b.part(x - (vorn < 0 ? 1 : 0), 27, 4, 4, leder); b.rect(x - (vorn < 0 ? 1 : 0), 27, 4, 1, leder.light);
    };

    // The cutlass seen from the side: raised high behind the head, slashed forward, low at the end of the cut,
    // back to guard
    const hieb = (b: Pixels, f: number) => {
      const hand = [[11, 13], [17, 14], [17, 19], [15, 18]][f], spitze = [[6, 7], [22, 10], [22, 24], [21, 15]][f];
      linie(b, 12, 17, hand[0], hand[1], aermel.base); linie(b, 13, 17, hand[0], hand[1] + 1, aermel.base);
      klinge(b, hand[0], hand[1], spitze[0], spitze[1]);
      b.part(hand[0] - 1, hand[1] - 1, 2, 2, haut);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      b.part(10 - schritt, 26, 3, 2, hose); b.part(10 - schritt, 27, 4, 4, leder); b.rect(10 - schritt, 27, 4, 1, leder.base);
      b.part(11 + schritt, 26, 3, 2, hose); b.part(11 + schritt, 27, 4, 4, leder); b.rect(11 + schritt, 27, 4, 1, leder.light);
      // The coat, its tail hanging behind, the shirt and sash at the front edge
      b.part(9 - k, 16 + hub, 7 + 2 * k, 10, rock); b.part(8 - k, 22 + hub, 2, 4, aermel);
      b.rect(14 + k, 16 + hub, 2, 3, HEMD); b.set(14 + k, 19 + hub, messing.base);
      b.rect(9 - k, 21 + hub, 7 + 2 * k, 2, tuch.base); b.rect(9 - k, 22 + hub, 7 + 2 * k, 1, tuch.dark);
      // Raised high behind the head, so the head covers the blade
      if (arbeit && saebel && f === 0) hieb(b, f);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE); b.rect(15, 13 + hub, 2, 1, haut.dark);
      // The patch sits on the far eye: only its strap shows, from the brow back over the ear
      if (klappe) linie(b, 16, 9 + hub, 10, 11 + hub, AUGE);
      if (p.beard === "beard") { b.rect(12, 13 + hub, 3, 3, haar.base); b.rect(15, 14 + hub, 2, 2, haar.base); }
      b.rect(9, 8 + hub, 2, 3, haar.base);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) {
        b.part(12, 16 + hub, 2, 4, aermel); b.set(12, 19 + hub, HEMD); b.set(13, 19 + hub, HEMD);
        if (saebel) {
          // The cutlass hangs from the hand, its curved blade sweeping forward at the tip
          b.set(14, 20 + hub, messing.base); b.set(14, 21 + hub, messing.dark);
          b.rect(14, 22 + hub, 1, 4, STAHL); b.set(15, 26 + hub, STAHL); b.set(15, 27 + hub, HEMD);
        } else { b.rect(14, 18 + hub, 1, 5, messing.base); b.set(14, 18 + hub, messing.dark); b.set(14, 22 + hub, leder.base); }
        b.part(12, 20 + hub, 3, 2, haut);
        return b;
      }
      if (saebel) { if (f > 0) hieb(b, f); } else {
        // Raised, set to the eye, pulled out, held: the tube runs forward from the eye on row 11
        if (f === 0) { linie(b, 12, 17, 15, 15, aermel.base); linie(b, 16, 15, 19, 12, messing.base); b.part(15, 14, 2, 2, haut); }
        else {
          const lang = f === 1 ? 3 : 6;
          b.rect(13, 13, 2, 4, aermel.base); b.part(15, 13, 2, 2, haut);
          b.rect(16, 10, lang, 2, messing.base); b.rect(16, 11, lang, 1, messing.dark);
          if (lang > 3) b.rect(19, 10, 1, 2, leder.base);
        }
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", rueck = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the viewer's right from the front, on the left from behind
      const tx = rueck ? 5 - k : 17 + k, fx = rueck ? 17 + k : 5 - k, aussen = rueck ? -1 : 1;
      stiefel(b, 9, links, -1); stiefel(b, 12, rechts, 1);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !rueck);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!rueck) gesicht(b, hub);
      else { b.rect(7, 7 + hub, 10, 8, haar.base); if (klappe && p.hat !== "tricorn") b.rect(7, 9 + hub, 10, 1, AUGE); }
      kopf(b, 7, 10, hub, false, rueck);
      b.part(fx, 16 + hub, 2, 5, aermel); b.rect(fx, 20 + hub, 2, 1, HEMD); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        b.part(tx, 16 + hub, 2, 4, aermel); b.rect(tx, 20 + hub, 2, 1, HEMD);
        const hx = tx + (aussen > 0 ? 1 : 0);
        if (saebel) {
          b.rect(hx - 1, 23 + hub, 3, 1, messing.base); b.set(hx, 23 + hub, messing.dark);
          b.rect(hx, 24 + hub, 1, 4, STAHL); b.set(hx + aussen, 27 + hub, STAHL); b.set(hx + aussen, 28 + hub, HEMD);
        } else { b.rect(hx, 22 + hub, 1, 5, messing.base); b.set(hx, 26 + hub, messing.dark); b.set(hx, 24 + hub, leder.base); }
        b.part(tx, 21 + hub, 2, 2, haut);
        return b;
      }
      if (saebel) {
        // Raised high at the side, cut down across the body, low on the far side, back to guard
        const s = aussen, m = 12;
        const hand = [[m + s * 7, 11], [m + s * 5, 14], [m - s * 1, 21], [m + s * 6, 18]][f];
        const spitze = [[m + s * 8, 3], [m + s * 2, 2], [m - s * 8, 26], [m + s * 9, 12]][f];
        if (rueck) linie(b, 5 - k, 16, hand[0], hand[1], aermel.base); else linie(b, 18 + k, 16, hand[0], hand[1], aermel.base);
        if (rueck) linie(b, 6 - k, 17, hand[0] + 1, hand[1], aermel.base); else linie(b, 17 + k, 17, hand[0] - 1, hand[1], aermel.base);
        klinge(b, hand[0], hand[1], spitze[0], spitze[1]);
        b.part(hand[0] - (s > 0 ? 0 : 1), hand[1], 2, 2, haut);
      } else if (!rueck) {
        // The tube pointing at the viewer in front of the free eye: raised, set, pulled out (a wider ring), held
        b.part(tx, 16, 2, 2, aermel);
        if (f === 0) { linie(b, 17 + k, 17, 13, 16, aermel.base); b.rect(11, 13, 2, 4, messing.base); b.part(12, 16, 2, 2, haut); }
        else {
          const r = f === 1 ? 3 : 4;
          linie(b, 17 + k, 17, 12, 14, aermel.base); b.part(11, 14, 2, 2, haut);
          b.part(10 - (r - 3), 10 - (r - 3), r, r, messing, true); b.set(10, 11, AUGE);
        }
      } else {
        // From behind only the raised elbow and the end of the tube beside the head show
        linie(b, 5 - k, 16, 5, 12, aermel.base); b.rect(4, 11, 2, 2, aermel.base);
        b.rect(6, 10, 1, f === 0 ? 1 : 2, messing.base);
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
