import { hex, Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const REIFEN = hex("#2a2a2e"), STAHL = hex("#b8bcc4");

export const cyclist = defineSprite({
  id: "cyclist", category: "characters",
  title: { de: "Radfahrer", en: "Cyclist" },
  description: {
    de: "Eine Radfahrerin oder ein Radfahrer im Trikot auf einem Fahrrad mit zwei Speichenrädern, mit Helm, Mütze oder ohne, auf Wunsch mit Korb vorn oder Tasche hinten; beim Gehen tritt die Figur in die Pedale und die Räder drehen sich, bei der Arbeit fährt sie im Wiegetritt aus dem Sattel: Rahmen, Kopfbedeckung, Gepäck, dazu Haut-, Haar-, Trikot-, Hosen-, Helm- und Rahmenfarbe. 24 × 32 Pixel pro Bild, Räder auf der untersten Zeile.",
    en: "A cyclist in a jersey on a bicycle with two spoked wheels, with a helmet, a cap or bare-headed, with a front basket or a rear bag if you like; walking, the figure pedals and the wheels turn, at work it rides out of the saddle: frame, headwear, luggage, plus skin, hair, jersey, trouser, helmet and frame colours. 24 × 32 pixels per frame, wheels on the bottom row.",
  },
  params: {
    frame: { type: "choice", options: ["diamond", "step-through"], default: "diamond", label: { de: "Rahmen", en: "Frame" },
      labels: { diamond: { de: "Diamant", en: "diamond" }, "step-through": { de: "Tiefeinsteiger", en: "step-through" } },
      describe: { de: "Ein Diamantrahmen mit Oberrohr vom Sattel zum Lenker, oder ein Tiefeinsteiger mit einem tief gebogenen Rohr statt Oberrohr, wie bei vielen Stadträdern.", en: "A diamond frame with a top tube from the saddle to the bars, or a step-through frame with one low curved tube instead of a top tube, as on many town bikes." } },
    hat: { type: "choice", options: ["helmet", "cap", "none"], default: "helmet", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { helmet: { de: "Helm", en: "helmet" }, cap: { de: "Mütze", en: "cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Fahrradhelm mit Lüftungsschlitzen, der den Hinterkopf deckt, eine flache Radmütze mit kurzem Schirm, oder keine, dann sieht man die Haare.", en: "A bike helmet with vents that covers the back of the head, a flat cycling cap with a short peak, or none, so the hair shows." } },
    luggage: { type: "choice", options: ["none", "basket", "pannier"], default: "none", label: { de: "Gepäck", en: "Luggage" },
      labels: { none: { de: "keins", en: "none" }, basket: { de: "Korb", en: "basket" }, pannier: { de: "Packtasche", en: "pannier" } },
      describe: { de: "Kein Gepäck, ein Weidenkorb vorn am Lenker oder eine Packtasche hinten am Gepäckträger.", en: "No luggage, a wicker basket on the front of the handlebars or a pannier bag on the rear rack." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel.", en: "Skin colour of the face, arms and legs, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare unter Helm oder Mütze: braun, schwarz, blond oder grau.", en: "Colour of the hair under the helmet or cap: brown, black, blond or grey." } },
    jersey: { type: "color", default: "#2a8a5a", label: { de: "Trikot", en: "Jersey" },
      describe: { de: "Farbe des Trikots mit kurzen Ärmeln: #2a8a5a grün, #e8c020 gelb, #c83a3a rot.", en: "Colour of the short-sleeved jersey: #2a8a5a green, #e8c020 yellow, #c83a3a red." } },
    trousers: { type: "color", default: "#2a2a34", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der kurzen Radhose: #2a2a34 schwarz, #34384c dunkelblau; die Schuhe sind schwarz.", en: "Colour of the cycling shorts: #2a2a34 black, #34384c dark blue; the shoes are black." } },
    helmetColour: { type: "color", default: "#e8e4dc", label: { de: "Helmfarbe", en: "Helmet colour" },
      describe: { de: "Farbe von Helm oder Mütze und der Packtasche: #e8e4dc weiß, #2a6ab0 blau, #e86a20 orange.", en: "Colour of the helmet or cap and of the pannier: #e8e4dc white, #2a6ab0 blue, #e86a20 orange." } },
    bikeColour: { type: "color", default: "#c83a3a", label: { de: "Rahmenfarbe", en: "Frame colour" },
      describe: { de: "Farbe des Fahrradrahmens: #c83a3a rot, #2a6ab0 blau, #3a7a4a grün; Reifen, Sattel und Griffe sind schwarz.", en: "Colour of the bicycle frame: #c83a3a red, #2a6ab0 blue, #3a7a4a green; tyres, saddle and grips are black." } },
  },
  presets: {
    commuter: { label: { de: "Pendlerin", en: "Commuter" }, values: { frame: "step-through", luggage: "basket", jersey: "#e8c020", trousers: "#34384c", helmetColour: "#2a6ab0", bikeColour: "#3a7a4a" } },
    racer: { label: { de: "Rennfahrer", en: "Racer" }, values: { jersey: "#c83a3a", helmetColour: "#2a2a34", bikeColour: "#2a6ab0" } },
    courier: { label: { de: "Kurier", en: "Courier" }, values: { hat: "cap", luggage: "pannier", jersey: "#2a2a34", trousers: "#5a4a3a", helmetColour: "#e86a20", hairColour: "#2a2622", skin: "#8a5a3a", bikeColour: "#e8c020" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), trikot = ramp(p.jersey), hose = ramp(p.trousers), helm = ramp(p.helmetColour), rad = ramp(p.bikeColour);
    const AUGE = REIFEN, SCHUH = REIFEN, KORB = haar.base;
    // A line one pixel wide from x0, y0 to x1, y1
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
    };
    // A limb two pixels thick from x0, y0 to x1, y1
    const glied = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 2, 2, c);
    };
    // A wheel seen from the side around cx, 26: a round tyre nine pixels across, a hub and a spoke line that turns by
    // 45 degrees per step
    const RING = ["..xxxxx..", ".x.....x.", "x.......x", "x.......x", "x.......x", "x.......x", "x.......x", ".x.....x.", "..xxxxx.."];
    const SPEICHEN = [[0, 1], [1, 1], [1, 0], [1, -1]];
    const rad9 = (b: Pixels, cx: number, schritt: number) => {
      RING.forEach((z, j) => [...z].forEach((c, i) => { if (c === "x") b.set(cx - 4 + i, 22 + j, REIFEN); }));
      const [dx, dy] = SPEICHEN[schritt & 3];
      for (const s of [-3, -2, -1, 1, 2, 3]) b.set(cx + dx * s, 26 + dy * s, STAHL);
      b.set(cx, 26, rad.dark);
    };
    // The headwear on a head whose left column is x and width w, its top row at y + 2, the eyes below row y + 4; seite: seen
    // from the side facing right, hinten: from behind
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hat === "helmet") {
        // A shell one row above the head down to the brow, two dark vents, and the chin strap in front of the ear
        b.part(x - (seite ? 1 : 0), 1 + y, w + (seite ? 1 : 0), 4, helm, true);
        b.rect(x - (seite ? 1 : 0), 4 + y, w + (seite ? 1 : 0), 1, helm.dark);
        if (seite) { b.rect(x + 1, 2 + y, 2, 1, AUGE); b.rect(x + 4, 2 + y, 2, 1, AUGE); b.rect(x + 1, 5 + y, 1, 3, AUGE); }
        else {
          b.rect(x + 2, 2 + y, 1, 2, AUGE); b.rect(x + w - 3, 2 + y, 1, 2, AUGE);
          if (!hinten) { b.rect(x, 5 + y, 1, 3, AUGE); b.rect(x + w - 1, 5 + y, 1, 3, AUGE); }
        }
      } else if (p.hat === "cap") {
        // A flat cap on the hair with its short peak to the front
        b.part(x, 1 + y, w, 3, helm, true);
        b.rect(x, 4 + y, w, 1, haar.base);
        if (seite) b.rect(x + w - 2, 3 + y, 3, 1, helm.dark);
        else if (!hinten) b.rect(x + 1, 4 + y, w - 2, 1, helm.dark);
      } else b.part(x, 2 + y, w, 3, haar, true);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), tritt = animation !== "idle", stehen = animation === "work";
      const schritt = tritt ? f : 0, hub = animation === "idle" && f === 1 ? 1 : stehen ? [0, 1, 0, 1][f] : 0;
      // Rear wheel at x 6, front wheel at x 17, the crank at 10, 26
      rad9(b, 6, schritt); rad9(b, 17, schritt + 2);
      if (p.luggage === "pannier") { b.rect(3, 18, 6, 1, rad.dark); b.part(3, 19, 5, 5, helm); }
      // A leg from the hip to its pedal: the thigh in the shorts, the knee bent forward, the bare shin and a shoe
      const pedal = (k: number) => [[12, 26], [10, 28], [8, 26], [10, 24]][(schritt + k) & 3];
      const hx = stehen ? 10 : 8, hy = (stehen ? 15 : 17) + hub;
      const bein = (k: number, fern: boolean) => {
        const [px, py] = pedal(k), dx = px - hx, dy = py - 1 - hy, d = Math.hypot(dx, dy), L = 6;
        const a = Math.min(d / 2, L), h = Math.sqrt(L * L - a * a), kx = Math.round(hx + dx / d * a + dy / d * h), ky = Math.round(hy + dy / d * a - dx / d * h);
        glied(b, hx, hy, kx, ky, fern ? hose.dark : hose.base);
        glied(b, kx, ky + 1, px, py - 2, fern ? haut.dark : haut.base);
        b.rect(px - 1, py - 1, 3, 1, SCHUH);
      };
      bein(2, true);
      // The frame: chain stay, seat stay, seat tube, down tube, top tube or the low step-through tube, fork and bars
      const R = rad.base;
      linie(b, 6, 26, 10, 26, rad.dark); linie(b, 6, 26, 9, 20, R); linie(b, 10, 26, 9, 20, R);
      if (p.frame === "diamond") { linie(b, 9, 20, 15, 20, R); linie(b, 10, 26, 15, 21, R); }
      else { linie(b, 10, 26, 12, 24, R); linie(b, 12, 24, 15, 21, R); linie(b, 11, 25, 15, 22, R); }
      linie(b, 15, 19, 17, 26, R); b.set(15, 18, R);
      b.rect(14, 17, 3, 1, STAHL); b.set(16, 17, REIFEN);
      b.rect(7, 19, 4, 1, REIFEN);
      if (p.luggage === "basket") { b.part(17, 15, 5, 4, { ...haar, base: KORB }); b.rect(17, 16, 5, 1, haar.dark); }
      // The body leans forward from the saddle to the shoulders, the head sits above the bars
      const sx = stehen ? 14 : 13, sy = (stehen ? 10 : 11) + hub;
      for (let y = sy; y <= hy; y++) {
        const x = Math.round(hx + (sx - hx) * (hy - y) / (hy - sy)) - 2;
        b.rect(x, y, 4, 1, y === sy ? trikot.light : trikot.base); b.set(x, y, trikot.dark);
      }
      b.part(hx - 2, hy - 1, 4, 3, hose);
      b.part(sx - 2, sy - 7, 7, 7, haut, true);
      b.part(sx - 2, sy - 5, 2, 3, haar);
      b.set(sx + 5, sy - 3, haut.base);
      b.set(sx + 3, sy - 4, AUGE);
      kopf(b, sx - 2, 7, sy - 9, true, false);
      bein(0, false);
      // The near arm: a short sleeve, then the bare forearm reaching to the grip
      b.rect(sx - 1, sy + 1, 2, 2, trikot.dark);
      linie(b, sx, sy + 3, 15, 16, haut.base); linie(b, sx - 1, sy + 3, 14, 16, haut.dark);
      b.set(15, 17, haut.base);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), hinten = d === "up", tritt = animation !== "idle", stehen = animation === "work";
      const hub = animation === "idle" && f === 1 ? 1 : stehen ? [0, 1, 0, 1][f] : 0;
      const sitz = stehen ? -1 : 0, wiege = stehen ? [0, 1, 0, -1][f] : 0;
      // The wheel end on: a tyre two pixels wide, the mudguard-free fork or stays beside it
      b.rect(11, 21, 2, 10, REIFEN);
      b.rect(10, 20, 1, 6, rad.base); b.rect(13, 20, 1, 6, rad.dark);
      if (hinten && p.luggage === "pannier") { b.part(13, 17, 4, 6, helm); b.rect(10, 17, 4, 1, rad.dark); }
      const by = 11 + sitz + hub, lenker = 19;
      // Legs to the pedals, one up and one down while pedalling
      const ph = tritt ? [[24, 27], [26, 26], [27, 24], [26, 26]][f] : [26, 26];
      for (const [s, py] of [[-1, ph[0]], [1, ph[1]]] as const) {
        const x = s < 0 ? 8 + wiege : 14 + wiege;
        b.part(x, by + 8, 2, py - by - 12, hose);
        b.rect(x, py - 4, 2, 3, haut.base);
        b.rect(x - (s < 0 ? 1 : 0), py - 1, 3, 1, SCHUH);
      }
      // Body, then the bars across in front of it with both hands
      b.part(7 + wiege, by, 10, 8, trikot);
      if (!hinten) b.rect(11 + wiege, by + 1, 2, 3, trikot.light);
      b.part(8 + wiege, by + 6, 8, 3, hose);
      b.part(7 + wiege, by - 8, 10, 9, haut, true);
      if (!hinten) {
        b.rect(11 + wiege, by - 2, 2, 1, haut.dark);
        b.set(9 + wiege, by - 4, AUGE); b.set(14 + wiege, by - 4, AUGE);
      } else b.rect(7 + wiege, by - 6, 10, 5, haar.base);
      kopf(b, 7 + wiege, 10, by - 10, false, hinten);
      if (!hinten && p.luggage === "basket") { b.part(8, lenker + 1, 8, 4, { ...haar, base: KORB }); b.rect(8, lenker + 2, 8, 1, haar.dark); }
      b.rect(5, lenker, 14, 1, STAHL); b.rect(4, lenker, 2, 2, REIFEN); b.rect(18, lenker, 2, 2, REIFEN);
      for (const s of [-1, 1]) {
        const x = s < 0 ? 5 + wiege : 17 + wiege;
        b.part(x, by, 2, 3, trikot);
        glied(b, x, by + 3, s < 0 ? 4 : 18, lenker - 2, haut.base);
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
