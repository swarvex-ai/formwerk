import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const skateboardIcon = defineIcon({
  id: "skateboard-icon", category: "objects",
  title: { de: "Skateboard", en: "Skateboard" },
  description: {
    de: "Ein Skateboard von der Seite: ein Brett mit hochgebogenen Enden, darunter zwei Achsen und zwei Rollen, wahlweise schräg im Sprung: für Skateparks, Sportgeschäfte, Jugendangebote und Freizeit.",
    en: "A skateboard from the side: a deck with kicked-up ends, two trucks and two wheels below it, tilted in a jump if wanted: for skate parks, sports shops, youth programmes and leisure.",
  },
  params: {
    kicks: { type: "choice", options: ["both", "tail", "none"], default: "both", label: { de: "Enden", en: "Kicks" },
      labels: { both: { de: "Beide", en: "Both" }, tail: { de: "Nur hinten", en: "Tail only" }, none: { de: "Keine", en: "None" } },
      describe: { de: "Welche Enden des Bretts hochgebogen sind: beide beim Street-Board, nur das hintere beim Cruiser, keins beim Longboard.", en: "Which ends of the deck turn up: both on a street board, only the tail on a cruiser, none on a longboard." } },
    kick: { type: "number", min: 15, max: 40, step: 5, default: 30, unit: "°", label: { de: "Biegung", en: "Kick angle" },
      describe: { de: "Wie steil die Enden hochgebogen sind: 15° flach, 30° üblich, 40° steil.", en: "How steeply the ends turn up: 15° flat, 30° usual, 40° steep." } },
    wheels: { type: "number", min: 0.2, max: 0.28, step: 0.02, default: 0.24, label: { de: "Rollen", en: "Wheels" },
      describe: { de: "Durchmesser der Rollen im Verhältnis zur Brettlänge: 0,2 kleine harte Rollen, 0,24 üblich, 0,28 große weiche Rollen wie beim Longboard.", en: "Wheel diameter as a share of the deck length: 0.2 small hard wheels, 0.24 usual, 0.28 large soft wheels as on a longboard." } },
    tilt: { type: "number", min: 0, max: 25, step: 5, default: 0, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit die Spitze rechts angehoben ist: 0° flach auf dem Boden, 15° beim Absprung, 25° steil im Sprung.", en: "How far the nose on the right is raised: 0° flat on the ground, 15° at take-off, 25° steep in a jump." } },
    trucks: { type: "boolean", default: true, label: { de: "Achsen", en: "Trucks" },
      describe: { de: "Zwei Achsen, die die Rollen unter dem Brett halten; ohne sie sitzen die Rollen frei unter dem Brett.", en: "Two trucks that hold the wheels under the deck; without them the wheels sit free below the deck." } },
  },
  presets: {
    street: { label: { de: "Street", en: "Street" }, values: { kicks: "both", kick: 30, wheels: 0.24 } },
    cruiser: { label: { de: "Cruiser", en: "Cruiser" }, values: { kicks: "tail", kick: 25, wheels: 0.28, style: "duotone" } },
    ollie: { label: { de: "Ollie", en: "Ollie" }, values: { kicks: "both", kick: 35, tilt: 20, style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (L: number): Part[] => {
      // Deck along y = 0 from x = -L / 2 (tail) to L / 2 (nose), screen y down; each kick is a sixth of the deck
      const k = L / 6, a = (p.kick * Math.PI) / 180, dx = k * Math.cos(a), dy = k * Math.sin(a);
      const hinten = p.kicks !== "none", vorn = p.kicks === "both";
      const deck: Pt[] = [
        ...(hinten ? [[-L / 2 + k - dx, -dy] as Pt] : []), [-L / 2 + k, 0], [L / 2 - k, 0], ...(vorn ? [[L / 2 - k + dx, -dy] as Pt] : []),
      ];
      if (!hinten) deck[0] = [-L / 2, 0];
      if (!vorn) deck[deck.length - 1] = [L / 2, 0];
      // Wheels below the flat of the deck, as far out as the trucks stay clear of the kicks (a truck reaching under a kick
      // would leave a narrow pocket of paper); with trucks a solid hanger down into the top of each wheel, else free below
      // A truck is wider under the deck than where it sits on the wheel; its sides meet the rim at a right angle or
      // more, so no narrow pocket is left between them either
      const lage = (r: number) => {
        const wy = (p.trucks ? hw + 1.2 : hw + 1.3) + hw + r, u = Math.max(hw, 0.45 * r), uy = wy - Math.sqrt(r * r - u * u), o = u + 0.35 * uy;
        return { r, wy, u, uy, o, wx: L / 2 - k - o };
      };
      // Large wheels on a bold stroke shrink until clear paper stays between them
      let g = lage(Math.max((p.wheels * L) / 2, hw + 0.9));
      while (g.r > hw + 0.9 && 2 * (g.wx - g.r) - w < CLEAR + 0.3) g = lage(g.r - 0.05);
      const { r, wy, u, uy, o, wx } = g;
      const teile: Part[] = [stroke(line(...turn(deck, -p.tilt, [0, 0])))];
      for (const s of [-1, 1]) {
        const c = turn([[s * wx, wy]], -p.tilt, [0, 0])[0];
        teile.push(area(circle(c, r)));
        if (p.trucks) teile.push(dot(polygon(...turn([[s * wx - o, 0], [s * wx + o, 0], [s * wx + u, uy], [s * wx - u, uy]], -p.tilt, [0, 0]))));
      }
      return teile;
    };
    return largest(8, 30, pen, bild);
  },
});
