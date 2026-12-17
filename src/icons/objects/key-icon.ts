import { circle, line, type Pt } from "../../core/vector";
import { area, defineIcon, hole, stroke, type Part } from "../define";
import { CLEAR, fits, largest, turn } from "../shared";

export const keyIcon = defineIcon({
  id: "key-icon", category: "objects",
  title: { de: "Schlüssel", en: "Key" },
  description: {
    de: "Ein Schlüssel für Passwort, Zugang, Anmeldung, Schlüsseldienst und Vermietung: eine runde Reide mit Loch, ein gerader Schaft und ein Bart mit ein bis drei Zähnen.",
    en: "A key for password, access, sign-in, locksmiths and rentals: a round bow with a hole, a straight shaft and a bit with one to three teeth.",
  },
  params: {
    tilt: { type: "number", min: 30, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel des ganzen Schlüssels in Grad: 30 steiler, 45 die übliche Diagonale, 60 flacher, mit der Reide jeweils oben links.", en: "Angle of the whole key in degrees: 30 steeper, 45 the usual diagonal, 60 flatter, the bow always at the top left." } },
    bow: { type: "number", min: 0.18, max: 0.3, step: 0.02, default: 0.24, label: { de: "Reide", en: "Bow" },
      describe: { de: "Radius der Reide als Anteil der Länge: 0,18 ein schlanker Schlüssel mit kleinem Griff, 0,24 üblich, 0,3 ein kurzer mit großem Griff.", en: "Radius of the bow as a share of the length: 0.18 a slim key with a small grip, 0.24 usual, 0.3 a short key with a big grip." } },
    teeth: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Zähne", en: "Teeth" },
      describe: { de: "Zähne am Bart: 1 ein einfacher Bart wie am Truhenschlüssel, 2 üblich, 3 wie am Haustürschlüssel.", en: "Teeth on the bit: 1 a plain bit as on a chest key, 2 usual, 3 as on a front-door key." } },
    depth: { type: "number", min: 0.1, max: 0.2, step: 0.02, default: 0.14, label: { de: "Bart", en: "Bit" },
      describe: { de: "Wie weit die Zähne seitlich abstehen, als Anteil der Länge: 0,1 flach, 0,14 üblich, 0,2 tief wie an einem alten Schlossschlüssel.", en: "How far the teeth stand out to the side, as a share of the length: 0.1 shallow, 0.14 usual, 0.2 deep as on an old castle key." } },
  },
  presets: {
    door: { label: { de: "Haustürschlüssel", en: "Door key" }, values: { teeth: 3, depth: 0.12 } },
    chest: { label: { de: "Truhenschlüssel", en: "Chest key" }, values: { teeth: 1, depth: 0.2, bow: 0.28, tilt: 30 } },
    password: { label: { de: "Passwort", en: "Password" }, values: { tilt: 60, style: "filled" } },
  },
  build(p, pen) {
    // Teeth stand apart with clear paper between their strokes; the hole keeps a clear middle of its own
    const abstand = pen.width + CLEAR + 0.3, loch = (pen.width + 1.2) / 2;
    const key = (L: number, zahl: number): Part[] => {
      // Upright, y down: the bow's centre at the origin, the shaft running down from its rim, the teeth to its right
      const R = Math.max(p.bow * L, loch + pen.width + 1), d = Math.max(p.depth * L, pen.width + 0.5);
      const unten = Math.max(L - R, R + pen.width + 1 + (zahl - 1) * abstand);
      const drehen = (pts: Pt[]) => turn(pts, -p.tilt, [0, 0]);
      // The shaft ends in the last tooth, so the two meet in one corner; the other teeth branch off above it
      const teile: Part[] = [area(circle([0, 0], R)), stroke(line(...drehen([[0, R], [0, unten], [d, unten]])))];
      for (let k = 1; k < zahl; k++) teile.push(stroke(line(...drehen([[0, unten - k * abstand], [k % 2 ? 0.7 * d : d, unten - k * abstand]]))));
      // The hole keeps a rim of clear paper to the outline
      teile.push(hole(circle([0, 0], Math.max(loch, R - pen.width - 1.2))));
      return teile;
    };
    // At the strongest strokes three teeth have no room even on the shortest key: it keeps as many as fit
    let zahl = p.teeth;
    while (zahl > 1 && !fits(key(12, zahl), pen)) zahl--;
    return largest(12, 34, pen, (L) => key(L, zahl));
  },
});
