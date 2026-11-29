import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#4a3428"), AUGE = hex("#2a2a30"), SCHIRM = hex("#2a2a30"), PAPIER = hex("#f0ece0"), MARKE = hex("#b8b0a0");

export const postman = defineSprite({
  id: "postman", category: "characters",
  title: { de: "Briefträger", en: "Postman" },
  description: {
    de: "Ein Briefträger in Uniformjacke und Hose mit Schirmmütze und einer ledernen Posttasche am Riemen quer über der Brust, der einen Brief überreicht: Statur, Mütze, Tasche, Briefe, dazu Haut-, Haar-, Uniform-, Besatz-, Taschen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A postman in a uniform jacket and trousers with a peaked cap and a leather mail satchel on a strap across the chest, who hands over a letter: build, cap, satchel, letters, plus skin, hair, uniform, trim, satchel and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    cap: { type: "boolean", default: true, label: { de: "Mütze", en: "Cap" },
      describe: { de: "Eine Schirmmütze in der Uniformfarbe mit einem Band in der Besatzfarbe und dunklem Schirm nach vorn; ohne Mütze sind die Haare zu sehen.", en: "A peaked cap in the uniform colour with a band in the trim colour and a dark peak to the front; without it the hair shows." } },
    satchel: { type: "boolean", default: true, label: { de: "Tasche", en: "Satchel" },
      describe: { de: "Eine lederne Posttasche von etwa 5 × 4 Pixeln an der Hüfte mit einem Riemen schräg über die Brust.", en: "A leather mail satchel of about 5 × 4 pixels at the hip with a strap diagonally across the chest." } },
    letters: { type: "boolean", default: true, label: { de: "Briefe", en: "Letters" },
      describe: { de: "Zwei oder drei weiße Briefkanten, die oben aus der offenen Tasche ragen; nur mit Tasche.", en: "Two or three white envelope edges sticking up out of the open satchel; only with the satchel." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun oder schwarz, grau bei einem älteren Briefträger.", en: "Colour of the hair, brown or black, grey for an older postman." } },
    uniform: { type: "color", default: "#2a3a5a", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Jacke, Ärmeln und Mütze, meist Dunkelblau, auch Weinrot oder Grün.", en: "Colour of the jacket, sleeves and cap, usually navy, also wine red or green." } },
    trimColour: { type: "color", default: "#c89a3a", label: { de: "Besatzfarbe", en: "Trim colour" },
      describe: { de: "Farbe des Mützenbands und der zwei Knöpfe vorn an der Jacke, etwa Messing oder Silber.", en: "Colour of the cap band and the two buttons on the front of the jacket, such as brass or silver." } },
    satchelColour: { type: "color", default: "#7a4a2a", label: { de: "Taschenfarbe", en: "Satchel colour" },
      describe: { de: "Farbe der Tasche und ihres Riemens, braunes oder dunkles Leder.", en: "Colour of the satchel and its strap, brown or dark leather." } },
    trousers: { type: "color", default: "#2a2a34", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
  },
  presets: {
    postman: { label: { de: "Briefträger", en: "Postman" }, values: { cap: true } },
    courier: { label: { de: "Bote", en: "Courier" }, values: { satchelColour: "#3a2a1a", uniform: "#5a2a2a", trimColour: "#d8d0c0", letters: false } },
    rural: { label: { de: "Landbriefträger", en: "Rural postman" }, values: { cap: false, build: "stout", uniform: "#4a5a3a", hairColour: "#8a8a88" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "deliver", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), tasche = ramp(p.satchelColour), hose = ramp(p.trousers);
    const BESATZ = hex(p.trimColour);
    const k = p.build === "stout" ? 1 : 0;
    const mitMuetze = p.cap, mitTasche = p.satchel, mitBriefen = p.satchel && p.letters;
    // The letter: 3 × 2 of paper with the stamp in its top-right corner
    const brief = (b: Pixels, x: number, y: number) => { b.rect(x, y, 3, 2, PAPIER); b.set(x + 2, y, MARKE); };
    // The satchel: a leather bag with the envelope edges sticking up out of its open top
    const beutel = (b: Pixels, x: number, y: number, w: number) => {
      b.part(x, y, w, 4, tasche);
      if (mitBriefen) { b.set(x + 1, y - 1, PAPIER); b.rect(x + 2, y - 2, 1, 2, PAPIER); if (w > 3) b.set(x + 3, y - 1, PAPIER); }
    };
    // The cap: crown in the uniform colour, band in the trim colour (rows 4 to 7)
    const muetze = (b: Pixels, x: number, w: number, y: number) => { b.part(x, 4 + y, w, 3, uni, true); b.rect(x, 7 + y, w, 1, BESATZ); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", geben = animation === "deliver";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : geben ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, uni);
      if (mitTasche) {
        // Strap over the near shoulder down to the bag on the far hip, which peeks out behind the body
        b.set(13 + k, 16 + hub, tasche.dark); b.set(13 + k, 17 + hub, tasche.dark);
        b.set(12, 18 + hub, tasche.dark); b.set(11, 19 + hub, tasche.dark); b.set(10, 20 + hub, tasche.dark);
        beutel(b, 7 - k, 21 + hub, 4);
      }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (mitMuetze) {
        muetze(b, 9, 9, hub);
        b.rect(15, 8 + hub, 5, 1, SCHIRM);
        b.part(9, 8 + hub, 1, 3, haar);
      } else {
        b.part(9, 8 + hub, 1, 3, haar);
        b.rect(9, 6 + hub, 9, 2, haar.base);
      }
      const reichen = geben ? [0, 1, 2, 1][f] : 0;
      if (reichen === 1) {
        b.part(11, 16, 2, 3, uni); b.rect(12, 19, 2, 2, uni.dark); b.part(14, 19, 1, 2, haut);
        brief(b, 15, 19);
      } else if (reichen === 2) {
        b.part(11, 16, 2, 2, uni); b.rect(12, 18, 3, 2, uni.dark); b.part(15, 18, 1, 2, haut);
        brief(b, 16, 18);
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, uni); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", geben = animation === "deliver", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : geben ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, uni); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, uni);
      if (!hinten) { b.set(11, 18 + hub, BESATZ); b.set(11, 22 + hub, BESATZ); }
      if (mitTasche) {
        // Strap from the shoulder diagonally across the chest (from behind across the back the other way) to the bag
        for (let i = 0; i <= 7 + 2 * k; i++) {
          const x = 15 + k - i, y = 16 + hub + Math.min(6, Math.round(i * 6 / (7 + 2 * k)));
          b.set(hinten ? W - 1 - x : x, y, tasche.dark);
        }
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (mitMuetze) {
          muetze(b, 7, 10, hub);
          b.rect(8, 8 + hub, 8, 1, SCHIRM);
          b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        } else b.rect(7, 6 + hub, 10, 2, haar.base);
      } else if (mitMuetze) {
        muetze(b, 7, 10, hub); b.rect(7, 8 + hub, 10, 6, haar.base);
      } else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); }
      const stufe = geben ? [0, 1, 2, 1][f] : 0;
      if (stufe && !hinten) {
        // The hand on the right of the image brings the letter up from the hip; the other arm hangs still
        const y = stufe === 1 ? 20 : 17;
        arm(5 - k, 0);
        b.part(17 + k, 16, 2, y - 16, uni); b.rect(15, y, 4 + k, 2, uni.dark); b.part(14, y, 1, 2, haut);
        brief(b, 11, y);
      } else if (stufe) {
        // From behind: the letter is hidden, the right elbow moves out
        arm(5 - k, 0);
        b.part(17 + k, 16, 2, 3, uni); b.part(17 + k, 19, 3, 2, uni);
      } else {
        arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, gehen && f === 0 ? 1 : 0);
      }
      if (mitTasche) beutel(b, hinten ? 16 + k : 3 - k, 22 + hub, 5);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
