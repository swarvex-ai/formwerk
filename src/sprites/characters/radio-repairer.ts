import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const BANK = ramp("#8a6440"), STAHL = hex("#50545c"), GLUT = hex("#f07a2a"), RAUCH = hex("#e4e8e8");

export const radioRepairer = defineSprite({
  id: "radio-repairer", category: "characters",
  title: { de: "Radiomechaniker", en: "Radio repairer" },
  description: {
    de: "Eine Radiomechanikerin oder ein Radiomechaniker im Hemd mit hochgekrempelten Ärmeln oder in einer Strickjacke, mit oder ohne Arbeitsschürze, dazu eine Lupe am Stirnband, eine Brille oder nichts: steht und geht, oder steht an der Werkbank und lötet an einem kleinen Radiochassis mit einer Röhre; die Spitze des Lötkolbens leuchtet beim Antippen auf, danach steigt ein Rauchfaden auf. Statur, Oberteil, Schürze, Augen, Werkbank, dazu Haut-, Haar-, Oberteil-, Hosen- und Schürzenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A radio repairer in a shirt with rolled-up sleeves or in a cardigan, with or without a work apron, with a magnifier on a headband, glasses or nothing: stands and walks, or stands at the workbench soldering at a small radio chassis with a valve; the tip of the soldering iron flashes when it touches, then a wisp of smoke rises. Build, top, apron, eyes, workbench, plus skin, hair, top, trouser and apron colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["shirt", "cardigan"], default: "shirt", label: { de: "Oberteil", en: "Top" },
      labels: { shirt: { de: "Hemd", en: "shirt" }, cardigan: { de: "Strickjacke", en: "cardigan" } },
      describe: { de: "Ein Hemd mit hochgekrempelten Ärmeln, einem hellen Aufschlag am Ellbogen und nackten Unterarmen; oder eine Strickjacke mit langen Ärmeln und Knöpfen über einem hellen Hemdkragen.", en: "A shirt with rolled-up sleeves, a light cuff at the elbow and bare forearms; or a cardigan with long sleeves and buttons over a light shirt collar." } },
    apron: { type: "boolean", default: true, label: { de: "Schürze", en: "Apron" },
      describe: { de: "Eine Arbeitsschürze mit Latz und Nackenband von der Brust bis über die Knie; von hinten nur die Bänder.", en: "A work apron with a bib and a neck strap from the chest to below the knees; from behind only the straps." } },
    eyes: { type: "choice", options: ["magnifier", "glasses", "none"], default: "magnifier", label: { de: "Augen", en: "Eyes" },
      labels: { magnifier: { de: "Stirnlupe", en: "magnifier" }, glasses: { de: "Brille", en: "glasses" }, none: { de: "nichts", en: "none" } },
      describe: { de: "Eine Lupe an einem dunklen Stirnband, heruntergeklappt vor das rechte Auge; eine Brille mit hellen Gläsern; oder nichts vor den Augen.", en: "A magnifier on a dark headband, flipped down in front of the right eye; glasses with light lenses; or nothing in front of the eyes." } },
    bench: { type: "boolean", default: true, label: { de: "Werkbank", en: "Workbench" },
      describe: { de: "Beim Löten eine kleine Werkbank aus Holz vor der Figur, darauf ein Radiochassis aus Blech mit einer Röhre; ausgeschaltet lötet die Figur in der Luft, und das Spiel stellt einen eigenen Tisch davor.", en: "While soldering, a small wooden workbench in front of the figure with a sheet-metal radio chassis with a valve on it; switched off, the figure solders in the air and the game places its own table in front." } },
    skin: { type: "color", default: "#d8a882", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Händen und Unterarmen, von hell bis dunkel.", en: "Skin colour of the face, hands and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#6a5040", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau, etwa #a8a8a4 für Grau.", en: "Colour of the hair: brown, black, blond or grey, such as #a8a8a4 for grey." } },
    topColour: { type: "color", default: "#8ab0d0", label: { de: "Oberteilfarbe", en: "Top colour" },
      describe: { de: "Farbe von Hemd oder Strickjacke: #8ab0d0 Hellblau, #7a8a5a Olivgrün, #8a4a3a Weinrot.", en: "Colour of the shirt or cardigan: #8ab0d0 light blue, #7a8a5a olive, #8a4a3a burgundy." } },
    trousers: { type: "color", default: "#5a4a3a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, etwa Braun, Grau oder Dunkelblau.", en: "Colour of the trousers, such as brown, grey or dark blue." } },
    apronColour: { type: "color", default: "#3e4e5e", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze: #3e4e5e Schiefergrau für Segeltuch, #7a5638 Braun für Leder, #2e5a4a Dunkelgrün.", en: "Colour of the apron: #3e4e5e slate for canvas, #7a5638 brown for leather, #2e5a4a dark green." } },
  },
  presets: {
    "workshop": { label: { de: "Werkstatt", en: "Workshop" }, values: { top: "shirt", apron: true, eyes: "magnifier" } },
    "old-master": { label: { de: "Alter Meister", en: "Old master" }, values: { build: "stout", top: "cardigan", apron: false, eyes: "glasses", topColour: "#7a8a5a", hairColour: "#a8a8a4", trousers: "#4a4a52" } },
    apprentice: { label: { de: "Lehrling", en: "Apprentice" }, values: { top: "shirt", eyes: "none", topColour: "#c8b890", apronColour: "#2e5a4a", skin: "#8a5a3a", hairColour: "#1e1a18", trousers: "#3a4a6a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), ober = ramp(p.topColour), hose = ramp(p.trousers), schuerze = ramp(p.apronColour);
    const AUGE = haar.deep, DUNKEL = STAHL, k = p.build === "stout" ? 1 : 0, hemd = p.top === "shirt", bank = p.bench;
    // A sleeve or arm two pixels thick from (x0, y0) to (x1, y1); rolled sleeves end in a light cuff, then bare skin
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, nackt: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 2, 2, hemd && i > 2 ? nackt : hemd && i === 2 ? ober.light : c);
    };
    // A hanging arm: sleeve from row y, the hand below it
    const armHaengend = (b: Pixels, x: number, y: number, r: Ramp) => {
      if (hemd) { b.part(x, y, 2, 3, r); b.rect(x, y + 3, 2, 1, r.light); b.part(x, y + 4, 2, 3, haut); }
      else { b.part(x, y, 2, 5, r); b.part(x, y + 5, 2, 2, haut); }
    };
    // The soldering iron held in a hand at (x, y): a steel shaft one pixel down and right, the tip below it; it flashes when it touches
    const kolben = (b: Pixels, x: number, y: number, dx: number, an: boolean) => {
      b.set(x, y, DUNKEL); b.set(x + dx, y + 1, STAHL); b.set(x + 2 * dx, y + 2, an ? RAUCH : GLUT);
    };
    // The chassis on row y (its tray), from x0 to x1, with a glass valve two pixels tall at xv and, if room, a 2 × 2 transformer at xt
    const chassis = (b: Pixels, x0: number, x1: number, y: number, xv: number, xt?: number) => {
      b.rect(x0, y, x1 - x0 + 1, 1, STAHL); b.set(x0, y - 1, STAHL);
      b.rect(xv, y - 2, 1, 2, RAUCH);
      if (xt !== undefined) b.rect(xt, y - 2, 2, 2, STAHL);
    };

    // The head from the side, facing right, top at row y
    const kopfSeite = (b: Pixels, y: number) => {
      b.part(9, y, 9, 10, haut, true);
      b.set(17, y + 6, haut.base);
      b.set(15, y + 5, AUGE);
      b.set(11, y + 5, haut.dark);
      b.part(9, y + 2, 1, 4, haar);
      b.rect(9, y, 9, 2, haar.base);
      if (p.eyes === "glasses") { b.rect(11, y + 4, 4, 1, DUNKEL); b.rect(15, y + 4, 2, 2, RAUCH); b.set(15, y + 5, AUGE); }
      else if (p.eyes === "magnifier") { b.rect(9, y + 2, 8, 1, DUNKEL); b.rect(16, y + 3, 1, 3, DUNKEL); b.rect(17, y + 4, 1, 2, RAUCH); }
    };
    // The body from the side; the apron hangs at the front down to the knees
    const rumpfSeite = (b: Pixels, y: number) => {
      b.part(9 - k, y, 6 + 2 * k, 8, ober);
      if (!hemd) b.set(14 + k, y, RAUCH);
      if (p.apron) { b.part(13 + k, y + 1, 2, 11, schuerze); b.rect(12 + k, y, 1, 2, schuerze.dark); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.rect(x, 29, 4, 2, DUNKEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      const hinterArm: Ramp = { ...ober, light: ober.base, base: ober.dark, dark: ober.deep };
      if (!arbeit) {
        rumpfSeite(b, 16 + hub);
        kopfSeite(b, 6 + hub);
        armHaengend(b, 11 + schwung, 16 + hub, ober);
        return b;
      }
      // Soldering: the far hand rests on the bench, the near hand dabs the iron at the chassis; smoke rises after each touch
      const d = f % 2, an = f % 2 === 1;
      if (bank) { b.part(18, 24, 4, 7, BANK); b.part(14, 22, 9, 2, BANK); chassis(b, 17, 22, 21, 19, 21); }
      arm(b, 10, 17, 14, 20, hinterArm.base, haut.dark);
      b.part(14, 20, 2, 2, haut);
      rumpfSeite(b, 16);
      kopfSeite(b, 7);
      arm(b, 11, 17, 14, 17 + d, ober.base, haut.base);
      b.part(15, 17 + d, 2, 2, haut);
      kolben(b, 16, 18 + d, 1, an);
      if (f === 2) { b.rect(19, 17, 1, 2, RAUCH); b.rect(20, 15, 1, 3, RAUCH); }
      if (f === 0) { b.rect(20, 14, 1, 2, RAUCH); b.rect(21, 12, 1, 3, RAUCH); }
      return b;
    };

    // The head from the front or behind, top at row y
    const kopfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7, y, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, y + 7, 2, 1, haut.dark);
        b.set(9, y + 5, AUGE); b.set(14, y + 5, AUGE);
        b.rect(7, y, 10, 2, haar.base); b.set(7, y + 2, haar.base); b.set(16, y + 2, haar.base);
        if (p.eyes === "glasses") { b.rect(8, y + 4, 3, 2, RAUCH); b.rect(13, y + 4, 3, 2, RAUCH); b.rect(11, y + 4, 2, 1, DUNKEL); b.set(7, y + 4, DUNKEL); b.set(16, y + 4, DUNKEL); b.set(9, y + 5, AUGE); b.set(14, y + 5, AUGE); }
        else if (p.eyes === "magnifier") { b.rect(7, y + 2, 10, 1, DUNKEL); b.set(9, y + 3, DUNKEL); b.rect(8, y + 4, 3, 2, RAUCH); b.set(9, y + 5, AUGE); }
      } else {
        b.rect(8, y, 8, 1, haar.base); b.rect(7, y + 1, 10, 5, haar.base);
        if (p.eyes === "magnifier") b.rect(7, y + 2, 10, 1, DUNKEL);
        else if (p.eyes === "glasses") { b.set(7, y + 4, DUNKEL); b.set(16, y + 4, DUNKEL); }
      }
    };
    const rumpfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7 - k, y, 10 + 2 * k, 8, ober);
      if (hinten) { if (p.apron) { b.rect(7 - k, y + 5, 10 + 2 * k, 1, schuerze.base); b.rect(9, y, 1, 5, schuerze.base); b.rect(14, y, 1, 5, schuerze.base); } return; }
      b.rect(10, y, 4, 1, RAUCH);
      if (!hemd) { b.rect(11, y + 1, 2, 7, ober.dark); b.set(11, y + 3, RAUCH); b.set(11, y + 5, RAUCH); }
      if (p.apron) { b.part(8, y + 2, 8, 11, schuerze); b.set(8, y + 1, schuerze.dark); b.set(15, y + 1, schuerze.dark); b.rect(9, y, 1, 2, schuerze.dark); b.rect(14, y, 1, 2, schuerze.dark); }
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const beine = (l: number, r: number) => {
        b.part(8, 24 + l, 4, 5, hose); b.part(12, 24 + r, 4, 5, hose);
        b.rect(8, 29 + l, 4, 2, DUNKEL); b.rect(12, 29 + r, 4, 2, DUNKEL);
      };
      if (!arbeit) {
        beine(links, rechts);
        rumpfVorn(b, 16 + hub, hinten);
        kopfVorn(b, 6 + hub, hinten);
        armHaengend(b, 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0), ober); armHaengend(b, 17 + k, 16 + hub + (gehen && f === 0 ? 1 : 0), ober);
        return b;
      }
      // Soldering: from the front the bench hides the legs; the iron in the figure's right hand (left in the image)
      const dd = f % 2, an = f % 2 === 1;
      const deck = () => { b.part(3, 22, 18, 2, BANK); b.part(5, 24, 14, 7, BANK); };
      if (hinten) {
        if (bank) deck();
        beine(0, 0);
        rumpfVorn(b, 16, true);
        kopfVorn(b, 6, true);
        // From behind only the elbows show beside the back, and the smoke above the head
        b.part(5 - k, 16, 2, 4, hemd ? haut : ober); b.part(17 + k, 16, 2, 4, hemd ? haut : ober);
        if (hemd) { b.part(5 - k, 16, 2, 2, ober); b.part(17 + k, 16, 2, 2, ober); }
        if (f === 2) { b.set(9, 4, RAUCH); b.set(9, 3, RAUCH); b.set(10, 2, RAUCH); }
        return b;
      }
      rumpfVorn(b, 16, false);
      kopfVorn(b, 6, false);
      if (bank) { deck(); chassis(b, 8, 16, 21, 13); }
      arm(b, 17 + k, 16, 15, 18, ober.base, haut.base); b.part(15, 19, 2, 2, haut);
      arm(b, 5 - k, 16, 6, 17 + dd, ober.base, haut.base); b.part(7, 17 + dd, 2, 2, haut);
      kolben(b, 9, 18 + dd, 1, an);
      if (f === 2) { b.rect(12, 17, 1, 2, RAUCH); b.set(13, 17, RAUCH); }
      if (f === 0) { b.rect(13, 16, 1, 2, RAUCH); b.set(12, 16, RAUCH); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
