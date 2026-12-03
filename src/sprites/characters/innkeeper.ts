import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#201828"), ZINN = hex("#a8b0b8"), ZINN_DUNKEL = AUGE;
const TUCH = hex("#f2eee4");

export const innkeeper = defineSprite({
  id: "innkeeper", category: "characters",
  title: { de: "Wirt", en: "Innkeeper" },
  description: {
    de: "Ein Wirt mit hochgekrempelten Hemdsärmeln, einer langen Schürze ab der Hüfte und einem gestreiften Geschirrtuch über der Schulter, der einen Bierkrug mit Schaum trägt oder einen Krug poliert. Bei der Arbeit hebt er den Krug zum Ausschenken, poliert ihn mit einem Tuch oder wischt mit leeren Händen den Tresen. Statur, Frisur, Bart, Schürze, Tuch und was er trägt, dazu Haut-, Haar-, Hemd-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An innkeeper with rolled-up shirt sleeves, a long apron from the waist down and a striped tea towel over his shoulder, carrying a tankard with a head of foam or polishing one. At work he raises the tankard to serve, polishes it with a cloth or, with empty hands, wipes the counter. Build, hair, beard, apron, towel and what he carries, plus skin, hair, shirt, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bald", "tied"], default: "bald", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bald: { de: "Glatze", en: "bald" }, tied: { de: "zusammengebunden", en: "tied back" } },
      describe: { de: "Kurze Haare, eine Glatze mit einem Haarkranz über den Ohren oder lange, hinten zu einem Zopf gebundene Haare, der bis zwischen die Schultern reicht.", en: "Short hair, a bald head with a fringe of hair above the ears, or long hair tied back in a tail that reaches between the shoulders." } },
    beard: { type: "choice", options: ["moustache", "full", "none"], default: "moustache", label: { de: "Bart", en: "Beard" },
      labels: { moustache: { de: "Schnurrbart", en: "moustache" }, full: { de: "Vollbart", en: "full beard" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Ein breiter Schnurrbart über dem Mund, ein Vollbart über Kinn und Wangen oder ein glattes Gesicht.", en: "A broad moustache over the mouth, a full beard over chin and cheeks, or a clean-shaven face." } },
    carry: { type: "choice", options: ["tankard", "polish", "none"], default: "tankard", label: { de: "In der Hand", en: "Carries" },
      labels: { tankard: { de: "Bierkrug", en: "tankard" }, polish: { de: "Krug und Tuch", en: "tankard and cloth" }, none: { de: "nichts", en: "nothing" } },
      describe: { de: "Bierkrug: ein Zinnkrug mit Schaumkrone in einer Hand, bei der Arbeit hebt er ihn. Krug und Tuch: ein leerer Krug in einer Hand und ein Tuch in der anderen, bei der Arbeit poliert er ihn. Nichts: bei der Arbeit wischt er den Tresen.", en: "Tankard: a pewter tankard with a head of foam in one hand, raised at work. Tankard and cloth: an empty tankard in one hand and a cloth in the other, polished at work. Nothing: at work he wipes the counter." } },
    apron: { type: "boolean", default: true, label: { de: "Schürze", en: "Apron" },
      describe: { de: "Eine lange Schürze von der Hüfte bis kurz über die Schuhe mit einem dunklen Bund; von hinten nur der Bund mit der Schleife.", en: "A long apron from the waist to just above the shoes with a dark waistband; from behind only the band with its bow." } },
    towel: { type: "boolean", default: true, label: { de: "Geschirrtuch", en: "Tea towel" },
      describe: { de: "Ein weißes Geschirrtuch mit zwei Streifen im dunklen Ton der Schürzenfarbe über der linken Schulter, vorne kurz, hinten bis zur Taille.", en: "A white tea towel with two stripes in the dark shade of the apron colour over the left shoulder, short at the front, down to the waist at the back." } },
    skin: { type: "color", default: "#d09a78", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, neck, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a32", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: braun, schwarz, rot, blond oder grau.", en: "Colour of hair and beard: brown, black, red, blond or grey." } },
    shirt: { type: "color", default: "#a9bccb", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Leinenhemdes, etwa Hellblau, Naturweiß oder Ocker.", en: "Colour of the linen shirt, such as pale blue, natural white or ochre." } },
    apronColour: { type: "color", default: "#6a4c36", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze, etwa Lederbraun, Grün oder Weiß.", en: "Colour of the apron, such as leather brown, green or white." } },
    trousers: { type: "color", default: "#3e3c48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe nehmen ihre dunkelsten Töne.", en: "Colour of the trousers; the shoes take their darkest shades." } },
  },
  presets: {
    landlord: { label: { de: "Wirt", en: "Landlord" }, values: { carry: "tankard" } },
    barkeep: { label: { de: "Schankkellner", en: "Barkeep" }, values: { build: "slim", hair: "short", beard: "none", carry: "polish", apronColour: "#e8e2d6", hairColour: "#2a2220" } },
    "tavern-maid": { label: { de: "Schankmagd", en: "Tavern maid" }, values: { build: "slim", hair: "tied", beard: "none", carry: "none", shirt: "#ece4d0", apronColour: "#4a6a52", hairColour: "#a8502a", trousers: "#5a3a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schuerze = ramp(p.apronColour), hose = ramp(p.trousers);
    // The shoes come from the deepest shades of the trousers
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, krug = p.carry !== "none", polieren = p.carry === "polish";
    // A pewter tankard 3 wide, its handle on the side of `henkel` (-1 left, 1 right); full ones wear a head of foam
    const krugBild = (b: Pixels, x: number, y: number, henkel: number, schaum: boolean) => {
      b.rect(x, y, 3, 4, ZINN); b.rect(x, y + 3, 3, 1, ZINN_DUNKEL); b.rect(henkel > 0 ? x + 2 : x, y, 1, 3, ZINN_DUNKEL);
      b.set(henkel > 0 ? x + 3 : x - 1, y + 1, ZINN_DUNKEL);
      if (schaum) { b.rect(x, y - 1, 3, 1, TUCH); b.set(x + 1, y - 2, TUCH); }
    };
    // The cloth: a white rag with a stripe in the dark shade of the apron colour
    const lappen = (b: Pixels, x: number, y: number) => { b.rect(x, y, 3, 2, TUCH); b.set(x + 1, y + 1, schuerze.dark); };
    // Rolled-up sleeves: shirt to the elbow, then bare forearm and hand
    const armHaengend = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, hemd); b.part(x, y + 3, 2, 4, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen && !krug ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + bob, 6 + 2 * k, 8, hemd);
      if (p.apron) { b.part(10 - k, 20 + bob, 5 + 2 * k, 8, schuerze); b.rect(9 - k, 20 + bob, 6 + 2 * k, 1, schuerze.deep); }
      // The towel lies over the far shoulder and hangs down the back
      if (p.towel) { b.rect(9 - k, 16 + bob, 2, 6, TUCH); b.rect(9 - k, 18 + bob, 2, 1, schuerze.dark); b.rect(9 - k, 20 + bob, 2, 1, schuerze.dark); b.rect(11 - k, 16 + bob, 2, 1, TUCH); }
      b.part(9, 7 + bob, 9, 9, haut, true);
      b.set(17, 12 + bob, haut.base);
      b.set(15, 11 + bob, AUGE);
      if (p.hair === "bald") { b.rect(9, 10 + bob, 3, 2, haar.base); b.set(10, 9 + bob, haut.light); }
      else {
        b.part(9, 7 + bob, 9, 2, haar); b.rect(9, 9 + bob, 2, 2, haar.base);
        if (p.hair === "tied") b.part(7, 10 + bob, 3, 6, haar);
      }
      if (p.beard === "moustache") b.rect(15, 13 + bob, 3, 1, haar.base);
      else if (p.beard === "full") { b.part(12, 12 + bob, 6, 4, haar); b.set(17, 13 + bob, haar.deep); }
      if (arbeit && krug && !polieren) {
        // Serving: the forearm comes up and forward with the tankard
        const s = [0, 1, 2, 1][f];
        b.part(11, 16, 2, 3, hemd); b.rect(12, 19 - s, 3, 2, haut.base); b.part(15, 18 - s, 2, 2, haut);
        krugBild(b, 16, 17 - s, -1, true);
      } else if (arbeit && polieren) {
        // Polishing: the tankard held forward, the cloth from the far hand rubs round its rim
        const dx = [0, 1, 1, 0][f], dy = [0, 0, 1, 1][f];
        b.part(11, 16, 2, 3, hemd); b.rect(12, 20, 3, 2, haut.base); b.part(14, 20, 2, 2, haut);
        krugBild(b, 15, 19, -1, false); lappen(b, 14 + dx, 18 + dy);
      } else if (arbeit) {
        // Wiping the counter: the flat hand slides forward and back at waist height
        const dx = [0, 1, 2, 1][f];
        b.part(11, 16, 2, 3, hemd); b.rect(12, 20, 2 + dx, 2, haut.base); b.part(14 + dx, 20, 3, 2, haut);
      } else {
        armHaengend(b, 11 + schwung, 16 + bob);
        if (krug) krugBild(b, 13 + schwung, 21 + bob, -1, !polieren);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + bob, 10 + 2 * k, 8, hemd);
      if (p.apron && !hinten) { b.part(7 - k, 20 + bob, 10 + 2 * k, 8, schuerze); b.rect(7 - k, 20 + bob, 10 + 2 * k, 1, schuerze.deep); }
      if (p.apron && hinten) { b.rect(7 - k, 20 + bob, 10 + 2 * k, 1, schuerze.deep); b.rect(11, 21 + bob, 2, 2, schuerze.deep); }
      // The towel over his left shoulder: on the right of the image from the front, on the left from behind
      if (p.towel && !hinten) { b.rect(14 + k, 16 + bob, 2, 4, TUCH); b.rect(14 + k, 17 + bob, 2, 1, schuerze.dark); b.rect(14 + k, 19 + bob, 2, 1, schuerze.dark); }
      if (p.towel && hinten) { b.rect(8 - k, 16 + bob, 2, 6, TUCH); b.rect(8 - k, 18 + bob, 2, 1, schuerze.dark); b.rect(8 - k, 20 + bob, 2, 1, schuerze.dark); }
      b.part(7, 7 + bob, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + bob, AUGE); b.set(14, 11 + bob, AUGE);
        if (p.beard === "full") { b.part(8, 13 + bob, 8, 3, haar); b.rect(7, 11 + bob, 1, 2, haar.base); b.rect(16, 11 + bob, 1, 2, haar.base); b.rect(11, 14 + bob, 2, 1, haar.deep); }
        else if (p.beard === "moustache") b.rect(9, 13 + bob, 6, 1, haar.base);
        else b.rect(11, 13 + bob, 2, 1, haut.base);
        if (p.hair === "bald") { b.rect(7, 9 + bob, 1, 3, haar.base); b.rect(16, 9 + bob, 1, 3, haar.base); b.set(10, 8 + bob, haut.light); }
        else {
          b.part(7, 7 + bob, 10, 2, haar);
          if (p.hair === "tied") { b.rect(7, 9 + bob, 1, 3, haar.base); b.rect(16, 9 + bob, 1, 3, haar.base); }
        }
      } else {
        if (p.hair === "bald") b.rect(7, 10 + bob, 10, 2, haar.base);
        else b.part(7, 7 + bob, 10, 5, haar, true);
        if (p.hair === "tied") b.part(11, 12 + bob, 2, 6, haar);
      }
      // The tankard hand is on the left of the image (from behind on the right), the other one on the opposite side
      const krugX = hinten ? 17 + k : 5 - k, freiX = hinten ? 5 - k : 17 + k;
      if (arbeit && !hinten) {
        if (krug && !polieren) {
          // Serving: the forearm comes up before the chest with the tankard
          const s = [0, 1, 2, 1][f];
          b.part(krugX, 16, 2, 3, hemd); b.part(krugX + 1, 19 - s, 2, 2, haut);
          krugBild(b, krugX + 3, 18 - s, -1, true);
          armHaengend(b, freiX, 16);
        } else if (polieren) {
          // Polishing: the tankard before the waist, the cloth rubs round its rim
          const dx = [0, 1, 1, 0][f], dy = [0, 0, 1, 1][f];
          b.part(krugX, 16, 2, 3, hemd); b.part(krugX + 1, 19, 3, 2, haut); krugBild(b, 10, 19, -1, false);
          b.part(freiX, 16, 2, 3, hemd); b.part(freiX - 2, 19, 3, 2, haut); lappen(b, 11 + dx, 18 + dy);
        } else {
          // Wiping the counter: both hands flat before the waist, sliding side to side
          const dx = [-1, 0, 1, 0][f];
          b.part(krugX, 16, 2, 3, hemd); b.part(krugX + 1 + dx, 20, 3, 2, haut);
          b.part(freiX, 16, 2, 3, hemd); b.part(freiX - 2 + dx, 20, 3, 2, haut);
        }
      } else if (arbeit) {
        // From behind only the bent arms show, the elbows out
        const e = f === 1 || f === 2 ? 1 : 0;
        b.part(5 - k, 16, 2, 3, hemd); b.part(4 - k - e, 19, 2, 2, haut);
        b.part(17 + k, 16, 2, 3, hemd); b.part(18 + k + e, 19, 2, 2, haut);
      } else {
        const vorK = gehen && f === 0 ? 1 : 0, vorF = gehen && f === 2 ? 1 : 0;
        armHaengend(b, krugX, 16 + bob + vorK); armHaengend(b, freiX, 16 + bob + vorF);
        if (krug && !hinten) krugBild(b, krugX + 2, 20 + bob + vorK, -1, !polieren);
        if (polieren && !hinten) lappen(b, freiX - 1, 23 + bob + vorF);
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
