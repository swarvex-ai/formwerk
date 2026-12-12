import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { largest } from "../shared";

export const merryGoRound = defineIcon({
  id: "merry-go-round", category: "objects",
  title: { de: "Karussell", en: "Merry-go-round" },
  description: {
    de: "Ein Pferdekarussell von vorn: ein spitzes Zeltdach mit Bogenrand und Spitze, darunter Pferde an Stangen, abwechselnd hoch und tief, auf einer runden Bühne; für Jahrmärkte, Freizeitparks, Kinder, Feste und Spielplätze.",
    en: "A horse carousel seen from the front: a pointed tent roof with a scalloped edge and a finial, horses on poles below, alternately high and low, on a round deck; for fairs, theme parks, children, festivals and playgrounds.",
  },
  params: {
    poles: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Pferde", en: "Horses" },
      describe: { de: "Wie viele Pferde an Stangen man von vorn sieht: 2 ein kleines Kinderkarussell, 3 üblich, 4 ein großes Karussell.", en: "How many horses on poles show from the front: 2 a small kiddie ride, 3 usual, 4 a large carousel." } },
    pitch: { type: "number", min: 20, max: 40, step: 5, default: 30, unit: "°", label: { de: "Dachneigung", en: "Roof pitch" },
      describe: { de: "Neigung des Zeltdachs: 20° flach, 30° üblich, 40° ein steiles Zirkuszelt.", en: "Slope of the tent roof: 20° flat, 30° usual, 40° a steep circus tent." } },
    stagger: { type: "number", min: 0, max: 1, step: 0.25, default: 0.25, label: { de: "Höhenversatz", en: "Stagger" },
      describe: { de: "Wie viel tiefer jedes zweite Pferd reitet, in Pferdehöhen: 0 alle auf einer Höhe, 0,25 üblich, 1 eine ganze Pferdehöhe tiefer auf langen Stangen.", en: "How much lower every other horse rides, in horse heights: 0 all level, 0.25 usual, 1 a whole horse height lower on long poles." } },
    valance: { type: "boolean", default: true, label: { de: "Bogenrand", en: "Scalloped edge" },
      describe: { de: "An: der Dachrand hängt in einem Bogen über jeder Stange. Aus: er endet unten gerade.", en: "On: the edge of the roof hangs in a scallop over each pole. Off: it ends straight at the bottom." } },
  },
  presets: {
    fairground: { label: { de: "Jahrmarkt", en: "Fairground" }, values: { poles: 3, valance: true } },
    "kiddie-ride": { label: { de: "Kinderkarussell", en: "Kiddie ride" }, values: { poles: 2, pitch: 35, stagger: 0 } },
    "grand-carousel": { label: { de: "Großes Karussell", en: "Grand carousel" }, values: { poles: 4, pitch: 20, stagger: 0, valance: false } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, n = p.poles;
    // A horse facing left, its body centred on its pole, (0, 0) the top of its back; y down
    const pferd = (x: number, y: number, f: number): Part =>
      dot(polygon(...([[2.1, 0], [2.1, 3.4], [0.8, 3.4], [0.7, 2.4], [-0.6, 2.4], [-0.9, 3.4], [-2.2, 3.2], [-1.9, 1.5], [-2.2, 0.1], [-3.3, -0.4], [-3.4, -1.5], [-2.2, -2.6], [-1.1, -2.3], [-0.6, 0]] as Pt[])
        .map(([a, b]): Pt => [x + a * f, y + b * f])));
    const bau = (f: number): Part[] => {
      // Poles a horse and a clear margin apart; the roof reaches half a spacing past the outer poles
      const s = Math.max(5.5 * f, 3.4 * f + hw) + 1.1, R = (n * s) / 2, spitze = 1.2 * f, traufe = spitze + R * Math.tan((p.pitch * Math.PI) / 180);
      const rand = traufe + Math.max(1.4 * f, w + 1), bogen = p.valance ? Math.max(0.8 * f, 0.5) : 0;
      // The roof: the tent, its straight sides hanging below the eaves, and the bottom edge in a scallop over each pole
      const kante: Pt[] = [];
      for (let i = n - 1; i >= 0; i--) for (let k = 1; k <= 8; k++) { const u = 1 - k / 8; kante.push([-R + (i + u) * s, rand + bogen * Math.sin(Math.PI * u)]); }
      const teile: Part[] = [area(polygon([0, spitze], [R, traufe], [R, rand], ...kante.slice(0, -1), [-R, rand], [-R, traufe]))];
      teile.push(stroke(line([0, 0], [0, spitze])));
      // The poles from the bottom of their scallop down to the deck; every other horse rides lower by the stagger
      const g = 1.1, oben = rand + bogen + hw + g + 2.6 * f, tief = oben + p.stagger * 6 * f, deck = tief + 3.4 * f + g + hw;
      for (let i = 0; i < n; i++) {
        const x = -R + (i + 0.5) * s;
        teile.push(stroke(line([x, rand + bogen], [x, deck])), pferd(x, i % 2 ? tief : oben, f));
      }
      // The deck: a line a little wider than the roof
      const aus = Math.max(0.6 * f, 0.4);
      teile.push(stroke(line([-R - aus, deck], [R + aus, deck])));
      return teile;
    };
    return largest(0.1, 2, pen, bau);
  },
});
