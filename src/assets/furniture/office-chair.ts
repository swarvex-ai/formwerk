import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const officeChair = defineAsset({
  id: "office-chair", category: "furniture",
  title: { de: "Bürostuhl", en: "Office chair" },
  description: { de: "Ein Drehstuhl für Büro und Schreibtisch: ein Fußkreuz mit fünf Armen und Doppelrollen, eine Gasfeder, ein gepolsterter Sitz mit Mechanik und Hebel, eine Rückenlehne auf einem Träger, wahlweise Armlehnen und Kopfstütze; Sitz und Lehne drehen sich auf der Säule (bewegliches Teil „seat“).", en: "A swivel chair for the office and the desk: a five-star base with twin-wheel castors, a gas lift, an upholstered seat with a mechanism and a lever, a backrest on a support, optional armrests and a headrest; the seat and back turn on the column (movable part \"seat\")." },
  params: {
    seatHeight: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.4, max: 0.55, step: 0.01, default: 0.47, unit: "m",
      describe: { de: "Höhe der Sitzfläche über dem Boden, so weit die Gasfeder ausgefahren ist: 0,47 m am Schreibtisch, 0,4 m ganz unten, 0,55 m ganz oben.", en: "Height of the seat above the floor, as far as the gas lift is raised: 0.47 m at a desk, 0.4 m all the way down, 0.55 m all the way up." } },
    seatWidth: { type: "number", label: { de: "Sitzbreite", en: "Seat width" }, min: 0.44, max: 0.54, step: 0.01, default: 0.48, unit: "m",
      describe: { de: "Breite des Sitzpolsters: 0,48 m üblich, 0,44 m schmal, 0,54 m breit wie bei einem Chefsessel.", en: "Width of the seat cushion: 0.48 m usual, 0.44 m narrow, 0.54 m wide as on an executive chair." } },
    backHeight: { type: "number", label: { de: "Lehnenhöhe", en: "Back height" }, min: 0.35, max: 0.72, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Höhe des Rückenpolsters ohne Kopfstütze: 0,5 m üblich, 0,38 m bei einem Schreibmaschinenstuhl, 0,7 m bei einem Chefsessel.", en: "Height of the back cushion without the headrest: 0.5 m usual, 0.38 m on a typist's chair, 0.7 m on an executive chair." } },
    base: { type: "choice", label: { de: "Fußkreuz", en: "Base" }, options: ["plastic", "chrome"], default: "plastic",
      labels: { plastic: { de: "Kunststoff", en: "Plastic" }, chrome: { de: "Chrom", en: "Chrome" } },
      describe: { de: "Material des Fußkreuzes mit fünf Armen: schwarzer Kunststoff wie bei den meisten Bürostühlen, oder Chrom wie bei einem Chefsessel.", en: "Material of the five-star base: black plastic as on most office chairs, or chrome as on an executive chair." } },
    arms: { type: "boolean", label: { de: "Armlehnen", en: "Armrests" }, default: true,
      describe: { de: "An: zwei Armlehnen auf Stützen unter dem Sitz, etwa 21 cm über der Sitzfläche. Aus: keine.", en: "On: two armrests on posts under the seat, about 21 cm above the seat. Off: none." } },
    headrest: { type: "boolean", label: { de: "Kopfstütze", en: "Headrest" }, default: false,
      describe: { de: "An: ein schmales Polster über der Rückenlehne, auf dem verlängerten Träger. Aus: keins.", en: "On: a narrow cushion above the backrest, on the extended support. Off: none." } },
    colour: { type: "color", label: { de: "Bezug", en: "Upholstery" }, default: "#2e3a4a",
      describe: { de: "Farbe des Stoffbezugs: #2e3a4a Blaugrau, #1c1c1c Schwarz, #7a2e2a Weinrot, #3f6e4a Grün.", en: "Colour of the fabric cover: #2e3a4a blue-grey, #1c1c1c black, #7a2e2a wine red, #3f6e4a green." } },
  },
  presets: {
    office: { label: { de: "Büro", en: "Office" }, values: { base: "plastic", arms: true, headrest: false, colour: "#2e3a4a" } },
    executive: { label: { de: "Chefsessel", en: "Executive" }, values: { seatWidth: 0.54, backHeight: 0.7, base: "chrome", headrest: true, colour: "#1c1c1c" } },
    typist: { label: { de: "Schreibmaschinenstuhl", en: "Typist" }, values: { seatWidth: 0.44, backHeight: 0.38, arms: false, colour: "#3f6e4a" } },
  },
  rig: { seat: { label: { de: "Sitz", en: "Seat" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    // Four draw calls: plastic and chrome standing, fabric and plastic turning with the seat
    const plastik = material("plastic", "#1e1f22", 1, 600), chrom = material("metal", "#c8ccd0", 1, 2000), stoff = material("paint", p.colour, 1, 250);
    const fuss = p.base === "chrome" ? chrom : plastik;
    const t = new Parts();
    const S = p.seatHeight, W = p.seatWidth, D = 0.47, R = 0.33, ct = 0.08;
    // Base: a hub and five spokes, each with a twin-wheel castor at its tip
    t.add(fuss, turned([[0.001, 0.075], [0.045, 0.075], [0.05, 0.1], [0.045, 0.14], [0.001, 0.14]], 20));
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 5 + (i * 2 * Math.PI) / 5, sx = Math.sin(a), sz = Math.cos(a);
      t.add(fuss, rounded(0.045, 0.035, R - 0.02, 0.01, 0, 0.0975, (R - 0.02) / 2 + 0.02, 2).rotateY(a));
      t.add(plastik, new CylinderGeometry(0.008, 0.008, 0.03, 8).translate(R * sx, 0.067, R * sz));
      t.add(plastik, rounded(0.03, 0.022, 0.04, 0.008, 0, 0.045, 0.012, 1).rotateY(a).translate(R * sx, 0, R * sz));
      for (const s of [-1, 1]) t.add(plastik, new CylinderGeometry(0.025, 0.025, 0.012, 12).rotateZ(Math.PI / 2).translate(s * 0.012, 0.025, 0.018).rotateY(a).translate(R * sx, 0, R * sz));
    }
    // Gas lift: a plastic shroud on the hub, the chrome piston up to the mechanism
    const mBot = S - ct - 0.06, shroud = Math.min(0.28, mBot - 0.06);
    t.add(plastik, turned([[0.001, 0.13], [0.032, 0.13], [0.03, shroud], [0.02, shroud + 0.008], [0.001, shroud + 0.008]], 16));
    t.add(chrom, turned([[0.001, shroud], [0.015, shroud], [0.015, mBot + 0.005], [0.001, mBot + 0.005]], 12));
    // Everything above the column turns about it
    const top = t.moving("seat", 0, mBot, 0);
    top.add(plastik, rounded(0.2, 0.04, 0.22, 0.01, 0, mBot + 0.02, -0.01, 1));
    top.add(plastik, rounded(W / 2 - 0.06, 0.012, 0.035, 0.005, (W / 2 + 0.12) / 2, mBot + 0.025, 0.07, 1));
    top.add(plastik, rounded(W - 0.04, 0.025, D - 0.04, 0.008, 0, S - ct - 0.0075, 0.02, 1));
    top.add(stoff, rounded(W, ct, D, 0.03, 0, S - ct / 2, 0.02, 3));
    // Backrest: a support from the mechanism back and up, the cushion on it leaning back a little
    const zb = -D / 2 + 0.02 - 0.035, yb = S - 0.125, tilt = 0.1, bh = p.backHeight;
    top.add(plastik, rounded(0.06, 0.03, -0.04 - zb, 0.01, 0, yb, (zb - 0.06 - 0.1) / 2, 1));
    const spine = (p.headrest ? 0.2 + bh + 0.1 : 0.2 + bh * 0.6);
    top.add(plastik, rounded(0.06, spine, 0.025, 0.01, 0, spine / 2, -0.045, 1).rotateX(-tilt).translate(0, yb - 0.015, zb));
    top.add(stoff, rounded(W - 0.02, bh, 0.07, 0.03, 0, 0.2 + bh / 2, 0, 3).rotateX(-tilt).translate(0, yb, zb));
    if (p.headrest) top.add(stoff, rounded(0.28, 0.13, 0.07, 0.03, 0, 0.2 + bh + 0.1, 0, 3).rotateX(-tilt).translate(0, yb, zb));
    // Armrests: a bracket under the seat out to the side, a post up and a pad on top
    if (p.arms) {
      const ax = W / 2 + 0.035, ay = S + 0.21;
      for (const s of [-1, 1]) {
        top.add(plastik, rounded(ax - 0.08, 0.025, 0.06, 0.008, s * (ax + 0.08) / 2, S - ct - 0.03, -0.02, 1));
        top.add(plastik, rounded(0.035, ay - (S - ct - 0.04), 0.06, 0.01, s * ax, (ay + S - ct - 0.04) / 2, -0.02, 1));
        top.add(plastik, rounded(0.075, 0.03, 0.26, 0.012, s * ax, ay, 0, 2));
      }
    }
    return t.group();
  },
});
