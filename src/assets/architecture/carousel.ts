import { BoxGeometry, CapsuleGeometry, CircleGeometry, CylinderGeometry, TorusGeometry } from "three";
import type { BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { roundBoards, rounded, turned } from "../shapes";

export const carousel = defineAsset({
  id: "carousel", category: "architecture",
  title: { de: "Karussell", en: "Carousel" },
  description: {
    de: "Ein Pferdekarussell für Jahrmärkte, Volksfeste und Parks: eine runde Bühne aus Dielen auf einem Holzsockel, in der Mitte eine bemalte Säule, darüber ein gestreiftes Zeltdach mit Behang und einer Messingkugel auf der Spitze. Die Pferde sitzen auf Messingstangen, abwechselnd hoch und tief, mit Sattel, Mähne und Schweif. Bühne, Pferde und Dach drehen sich zusammen um die Mitte (bewegliches Teil „ride“).",
    en: "A horse carousel for fairgrounds, funfairs and parks: a round deck of boards on a wooden base, a painted column in the middle and a striped tent roof with a valance and a brass ball on top. The horses sit on brass poles, alternately high and low, with saddle, mane and tail. Deck, horses and roof turn together about the middle (movable part \"ride\").",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 4, max: 10, step: 0.1, default: 7, unit: "m",
      describe: { de: "Durchmesser der Bühne: 4 m ein kleines Kinderkarussell, 7 m üblich auf dem Jahrmarkt, 10 m ein großes Karussell im Park.", en: "Diameter of the deck: 4 m a small children's carousel, 7 m usual at a fair, 10 m a big carousel in a park." } },
    height: { type: "number", label: { de: "Traufhöhe", en: "Eave height" }, min: 2.4, max: 3.6, step: 0.01, default: 3, unit: "m",
      describe: { de: "Höhe der Dachkante über dem Boden: 2,4 m niedrig, 3 m üblich, 3,6 m hoch und luftig.", en: "Height of the roof edge above the floor: 2.4 m low, 3 m usual, 3.6 m tall and airy." } },
    horses: { type: "integer", label: { de: "Pferde", en: "Horses" }, min: 3, max: 12, default: 8,
      describe: { de: "Anzahl der Pferde im Kreis: 3 wenige, 8 üblich, 12 dicht an dicht. Es stehen nur so viele im Kreis, wie Platz haben: bei 4 m sechs, bei 7 m acht, erst bei 10 m zwölf.", en: "Number of horses in the ring: 3 few, 8 usual, 12 close together. The ring holds only as many as fit: six at 4 m, eight at 7 m, twelve only at 10 m." } },
    stripes: { type: "integer", label: { de: "Dachstreifen", en: "Roof stripes" }, min: 4, max: 12, default: 8,
      describe: { de: "Anzahl der Streifenpaare im Dach, je einer in Dachfarbe und einer in der Zierfarbe: 4 breite Bahnen, 8 üblich, 12 schmale Bahnen.", en: "Number of stripe pairs in the roof, one in the roof colour and one in the accent each: 4 broad panels, 8 usual, 12 narrow panels." } },
    pitch: { type: "number", label: { de: "Dachneigung", en: "Roof pitch" }, min: 15, max: 40, step: 1, default: 26, unit: "°",
      describe: { de: "Neigung des Zeltdachs: 15° flach, 26° üblich, 40° ein steiles Spitzdach.", en: "Slope of the tent roof: 15° flat, 26° usual, 40° a steep pointed roof." } },
    colour: { type: "color", label: { de: "Dachfarbe", en: "Roof colour" }, default: "#f4ecd8",
      describe: { de: "Farbe jedes zweiten Dachstreifens, der Decke und der Säule: #f4ecd8 cremeweiß, #ffe7a0 hellgelb, #e6eef6 hellblau.", en: "Colour of every other roof stripe, the ceiling and the column: #f4ecd8 cream, #ffe7a0 pale yellow, #e6eef6 pale blue." } },
    accent: { type: "color", label: { de: "Zierfarbe", en: "Accent" }, default: "#c8302a",
      describe: { de: "Farbe der übrigen Dachstreifen, der Sättel, Mähnen und Schweife und der Säulenbänder: #c8302a rot, #1f4f9a blau, #2e8a46 grün.", en: "Colour of the other roof stripes, the saddles, manes and tails and the column bands: #c8302a red, #1f4f9a blue, #2e8a46 green." } },
    horseColour: { type: "color", label: { de: "Pferdefarbe", en: "Horse colour" }, default: "#f6f2ea",
      describe: { de: "Farbe der Pferde: #f6f2ea weiß, #3a2a20 Rappe, #a8683a Fuchs.", en: "Colour of the horses: #f6f2ea white, #3a2a20 black, #a8683a chestnut." } },
  },
  presets: {
    fairground: { label: { de: "Jahrmarkt", en: "Fairground" }, values: { diameter: 7, horses: 8 } },
    "grand-carousel": { label: { de: "Großes Karussell", en: "Grand carousel" }, values: { diameter: 10, height: 3.6, horses: 12, stripes: 12, pitch: 32, colour: "#ffe7a0", accent: "#1f4f9a" } },
    "kiddie-ride": { label: { de: "Kinderkarussell", en: "Kiddie ride" }, values: { diameter: 4, height: 2.4, horses: 4, stripes: 5, pitch: 20, colour: "#e6eef6", accent: "#2e8a46", horseColour: "#a8683a" } },
  },
  rig: { ride: { label: { de: "Drehung", en: "Ride" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 40000, drawCalls: 6 },
  build(p) {
    // Six draw calls: the wooden base standing still, and in the turning ride the deck, the horses, the roof colour, the accent and brass
    const holz = material("wood", "#8a6038", 1, undefined, { grain: "level" });
    const farbe = material("paint", p.colour), zier = material("paint", p.accent), pferd = material("paint", p.horseColour);
    const messing = material("metal", "#d0a540");
    const t = new Parts();
    const R = p.diameter / 2, He = p.height, yd = 0.26, rc = 0.11 * R + 0.12, Rc = R + 0.2;
    const rise = Rc * Math.tan((p.pitch * Math.PI) / 180), N = 2 * p.stripes;

    // The base: a low wooden plinth under the deck, standing still
    t.add(holz, turned([[0.001, 0], [R - 0.12, 0], [R - 0.1, 0.02], [R - 0.1, yd - 0.08], [0.001, yd - 0.08]], 48));
    const ride = t.moving("ride", 0, 0, 0);

    // The deck: boards on the plinth with a brass band round the edge
    const boards = Math.round(p.diameter / 0.16);
    ride.add(holz, roundBoards(R, boards, 0.006, 0.08, 6).translate(0, yd, 0));
    ride.add(messing, turned([[R - 0.004, yd - 0.08], [R + 0.012, yd - 0.08], [R + 0.012, yd + 0.004], [R - 0.004, yd + 0.004]], 64));

    // The column: a painted drum from deck to ceiling with an accent band at its foot and its head
    ride.add(farbe, turned([[0.001, yd], [rc, yd], [rc, He], [0.001, He]], 24));
    for (const [y, h] of [[yd, 0.22], [He - 0.3, 0.3]]) ride.add(zier, turned([[rc + 0.025, y], [rc + 0.025, y + h], [0.001, y + h]], 24));

    // The roof: N panels of a cone from the eave to the top, alternately in roof colour and accent, a ceiling under it
    for (let k = 0; k < N; k++) {
      const g = new CylinderGeometry(0.04, Rc, rise, 3, 1, true, (2 * Math.PI * k) / N, (2 * Math.PI) / N).translate(0, He + rise / 2, 0);
      ride.add(k % 2 ? zier : farbe, g);
    }
    ride.add(farbe, new CircleGeometry(Rc, 48).rotateX(Math.PI / 2).translate(0, He, 0));
    ride.add(messing, new TorusGeometry(Rc, 0.03, 6, 64).rotateX(Math.PI / 2).translate(0, He, 0));
    // The finial: a brass ball on a neck at the top
    ride.add(messing, turned([[0.001, 0], [0.06, 0], [0.04, 0.08], [0.1, 0.14], [0.12, 0.22], [0.1, 0.3], [0.04, 0.35], [0.001, 0.36]], 12, 0, He + rise - 0.02));

    // The valance: a flat panel under every stripe in the stripe's colour, its lower edge a row of small half discs
    const vh = 0.18, ch = 2 * Rc * Math.sin(Math.PI / N), rv = Rc * Math.cos(Math.PI / N) - 0.02;
    const sc = Math.max(1, Math.round(ch / 0.26)), rs = ch / (2 * sc);
    for (let k = 0; k < N; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / N, m = k % 2 ? zier : farbe;
      const s = (g: BufferGeometry) => g.rotateY(a).translate(rv * Math.sin(a), 0, rv * Math.cos(a));
      ride.add(m, s(new BoxGeometry(ch, vh, 0.02).translate(0, He - vh / 2, 0)));
      for (let j = 0; j < sc; j++) {
        const x = -ch / 2 + rs * (2 * j + 1);
        ride.add(m, s(new CylinderGeometry(rs, rs, 0.02, 8, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).translate(x, He - vh, 0)));
      }
    }

    // The horses on a ring between column and edge, as many as fit, each facing the way the ride turns
    const rr = (rc + R) / 2 + 0.05, hs = Math.min(1, 0.6 + 0.1 * R);
    const n = Math.max(3, Math.min(p.horses, Math.floor((2 * Math.PI * rr) / (1.45 * hs))));
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * k) / n, yb = yd + (0.95 + (k % 2 ? -0.12 : 0.12)) * hs;
      const s = (g: BufferGeometry) => g.scale(hs, hs, hs).translate(0, yb, 0).rotateY(a).translate(rr * Math.sin(a), 0, rr * Math.cos(a));
      // Built facing +x at the body's centre: body, neck, head, legs, saddle, mane and tail
      const leg = (l: number, x: number, y: number, z: number, tilt: number) => new BoxGeometry(0.07, l, 0.07).translate(0, -l / 2, 0).rotateZ(tilt).translate(x, y, z);
      ride.add(pferd, s(new CapsuleGeometry(0.19, 0.5, 4, 10).rotateZ(Math.PI / 2).scale(1, 1, 0.82)));
      ride.add(pferd, s(rounded(0.18, 0.5, 0.15, 0.05, 0, 0, 0).rotateZ(-0.6).translate(0.38, 0.24, 0)));
      ride.add(pferd, s(rounded(0.38, 0.16, 0.14, 0.05, 0, 0, 0).rotateZ(-0.75).translate(0.62, 0.42, 0)));
      for (const z of [-1, 1]) {
        ride.add(pferd, s(new BoxGeometry(0.04, 0.1, 0.04).rotateZ(0.3).translate(0.5, 0.56, z * 0.04)));
        // Front legs raised forward and folded back at the knee, hind legs stretched back
        const kx = 0.28 + 0.24 * Math.sin(0.9), ky = -0.08 - 0.24 * Math.cos(0.9);
        ride.add(pferd, s(leg(0.24, 0.28, -0.08, z * 0.08, 0.9)));
        ride.add(pferd, s(leg(0.24, kx, ky + 0.03, z * 0.08, -0.45)));
        ride.add(pferd, s(leg(0.52, -0.3, -0.08, z * 0.08, -0.5)));
      }
      ride.add(zier, s(rounded(0.32, 0.06, 0.37, 0.02, -0.04, 0.16, 0)));
      ride.add(zier, s(rounded(0.3, 0.07, 0.05, 0.02, 0, 0, 0).rotateZ(-0.75).translate(0.5, 0.42, 0)));
      ride.add(zier, s(rounded(0.09, 0.36, 0.07, 0.03, 0, -0.18, 0).rotateZ(-0.8).translate(-0.42, 0.1, 0)));
      // The brass pole through the horse from deck to ceiling, with a collar above and below
      const x = rr * Math.sin(a), z = rr * Math.cos(a), y1 = yb - 0.24 * hs, y2 = yb + 0.24 * hs;
      ride.add(messing, turned([[0.022, yd], [0.022, He], [0.001, He]], 10, x, 0, z));
      for (const y of [y1, y2]) ride.add(messing, turned([[0.022, -0.02], [0.04, 0], [0.04, 0.03], [0.022, 0.05]], 10, x, y, z));
    }
    t.cylinder(Rc, He + rise + 0.34);
    return t.group();
  },
});
