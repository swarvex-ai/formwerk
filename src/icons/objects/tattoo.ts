import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { largest, turn } from "../shared";

export const tattoo = defineIcon({
  id: "tattoo", category: "objects",
  title: { de: "Tätowiermaschine", en: "Tattoo machine" },
  description: {
    de: "Eine Tätowiermaschine in Stiftform, schräg gehalten: der Körper, darunter der Griff und die Spitze mit der Nadel, auf Wunsch mit Kabel; für Tattoos, Tätowierstudios, Tätowierer und Körperkunst.",
    en: "A pen-style tattoo machine held at a slant: the body, the grip below it and the tip with the needle, with a cord if you like; for tattoos, tattoo studios, tattoo artists and body art.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 60, step: 10, default: 40, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel der Maschine in Grad: 0 steht sie aufrecht mit der Nadel unten, 40 schräg wie in der Hand, 60 stark geneigt.", en: "Angle of the machine in degrees: 0 it stands upright with the needle at the bottom, 40 slanted as in the hand, 60 leaning far." } },
    grip: { type: "number", min: 0.25, max: 0.45, step: 0.05, default: 0.35, label: { de: "Griff", en: "Grip" },
      describe: { de: "Länge des Griffs als Anteil der Maschine: 0,25 kurz unter einem langen Körper, 0,35 üblich, 0,45 ein langer Griff.", en: "Length of the grip as a share of the machine: 0.25 short under a long body, 0.35 usual, 0.45 a long grip." } },
    needle: { type: "number", min: 0.5, max: 2.5, step: 0.5, default: 1.5, label: { de: "Nadel", en: "Needle" },
      describe: { de: "Wie weit die Nadel aus der Spitze ragt, in Rasterpunkten (von 24): 0,5 kaum, 1,5 üblich, 2,5 weit.", en: "How far the needle sticks out of the tip, in grid units (of 24): 0.5 barely, 1.5 usual, 2.5 far." } },
    cord: { type: "boolean", default: true, label: { de: "Kabel", en: "Cord" },
      describe: { de: "An: ein Kabel biegt oben aus dem Körper zur Seite. Aus: eine kabellose Maschine mit Akku.", en: "On: a cord bends out of the top of the body to the side. Off: a cordless machine with a battery." } },
  },
  presets: {
    shader: { label: { de: "Schattiermaschine", en: "Shader" }, values: { grip: 0.25, needle: 1, tilt: 50 } },
    wireless: { label: { de: "Kabellos", en: "Wireless" }, values: { cord: false, grip: 0.3 } },
    liner: { label: { de: "Linienmaschine", en: "Liner" }, values: { needle: 2.5, grip: 0.4, tilt: 30 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
  },
  build(p, pen) {
    const maschine = (L: number): Part[] => {
      // The motor body is wide enough that its outline keeps clear paper inside at every stroke; the grip narrower
      const b = Math.max(pen.width / 2 + 1.25, 0.12 * L), g = Math.max(pen.width / 2 + 0.9, 0.085 * L), f = Math.min(0.9, b * 0.4);
      // Upright, y down: the top of the body at y = 0, the needle at the bottom, turned about the origin
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      // Grip and body at least so long that their openings stay clear at 24 px under a heavy stroke
      const spitze = Math.max(pen.width + 1, 0.14 * L), griff = Math.max(p.grip * L, pen.width + 1.8), koerper = Math.max(L - griff - spitze, pen.width + 2.4);
      const teile: Part[] = [
        area(polygon(...drehen([[-b + f, 0], [b - f, 0], [b, f], [b, koerper], [-b, koerper], [-b, f]]))),
        area(polygon(...drehen([[-g, koerper], [g, koerper], [g, koerper + griff], [-g, koerper + griff]]))),
        // The tip tapers solid to the needle
        dot(polygon(...drehen([[-g + 0.3, koerper + griff - 0.2], [g - 0.3, koerper + griff - 0.2], [0.45, L], [-0.45, L]]))),
        stroke(line(...drehen([[0, L - 0.5], [0, L + p.needle]]))),
      ];
      if (p.cord) {
        // The cord leaves the top and bends away to the side, high enough above the body to keep clear of it
        const c = Math.max(2 * pen.width + 1.5, 0.22 * L);
        teile.push(stroke(line(...drehen([[0, 0], [0, -c * 0.5], [c * 0.4, -c], [c * 1.1, -c]]))));
      }
      return teile;
    };
    return largest(4, 30, pen, maschine);
  },
});
