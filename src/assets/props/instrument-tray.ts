import { BoxGeometry, CylinderGeometry, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const instrumentTray = defineAsset({
  id: "instrument-tray", category: "props",
  title: { de: "Instrumententisch", en: "Instrument tray" },
  description: {
    de: "Ein Instrumententisch für Zahnarztpraxen, Arztpraxen und Labore: ein flaches Edelstahltablett mit Rand auf einer Säule, die auf einem Fünfstern mit Rollen oder einem schweren runden Fuß steht. Auf dem Tablett liegen Mundspiegel, Sonden und Pinzetten nebeneinander, daneben eine runde Schale mit Watterollen.",
    en: "An instrument tray stand for dental surgeries, doctors' practices and labs: a flat stainless steel tray with a rim on a column that stands on a five-star base with casters or a heavy round foot. Mouth mirrors, probes and tweezers lie side by side on the tray, next to a round dish with cotton rolls.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.7, max: 1.1, step: 0.05, default: 0.9, unit: "m",
      describe: { de: "Höhe des Tablettrands über dem Boden: 0,75 m neben einem niedrigen Behandlungsstuhl, 0,9 m üblich, 1,05 m im Stehen am OP-Tisch.", en: "Height of the tray rim above the floor: 0.75 m beside a low treatment chair, 0.9 m usual, 1.05 m standing at an operating table." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.3, max: 0.5, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Breite des Tabletts von links nach rechts: 0,3 m ein kleines Tablett, 0,4 m üblich beim Zahnarzt, 0,5 m für Operationsbesteck.", en: "Width of the tray from left to right: 0.3 m a small tray, 0.4 m usual at the dentist, 0.5 m for surgical instruments." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.2, max: 0.36, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Tiefe des Tabletts von vorn nach hinten, die Instrumente liegen in dieser Richtung: 0,2 m schmal, 0,28 m üblich, 0,36 m tief.", en: "Depth of the tray from front to back, the direction the instruments lie in: 0.2 m narrow, 0.28 m usual, 0.36 m deep." } },
    instruments: { type: "integer", label: { de: "Instrumente", en: "Instruments" }, min: 0, max: 8, default: 5,
      describe: { de: "Wie viele Instrumente nebeneinander auf dem Tablett liegen, der Reihe nach Spiegel, Sonde, Pinzette und Doppelsonde: 0 ein leeres Tablett, 3 für eine Kontrolle, 5 üblich, 8 für eine Behandlung.", en: "How many instruments lie side by side on the tray, in turn mirror, probe, tweezers and double probe: 0 an empty tray, 3 for a check-up, 5 usual, 8 for a treatment." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["casters", "disc"], default: "casters",
      labels: { casters: { de: "Rollen", en: "Casters" }, disc: { de: "Teller", en: "Disc" } },
      describe: { de: "Worauf die Säule steht: ein Fünfstern mit Rollen, der sich verschieben lässt, oder ein schwerer, runder Fuß, der fest steht.", en: "What the column stands on: a five-star base with casters that can be pushed about, or a heavy round foot that stays put." } },
    dish: { type: "boolean", label: { de: "Schale", en: "Dish" }, default: true,
      describe: { de: "An: rechts auf dem Tablett steht eine runde Edelstahlschale mit drei Watterollen, die Instrumente rücken nach links. Aus: nur Instrumente.", en: "On: a round stainless steel dish with three cotton rolls stands on the right of the tray and the instruments move to the left. Off: instruments only." } },
    colour: { type: "color", label: { de: "Lack", en: "Paint" }, default: "#e8e6e0",
      describe: { de: "Farbe von Fuß und Säule: #e8e6e0 Praxisweiß, #3c78a8 Blau, #2a2c30 Anthrazit.", en: "Colour of the base and the column: #e8e6e0 surgery white, #3c78a8 blue, #2a2c30 anthracite." } },
  },
  presets: {
    dentist: { label: { de: "Zahnarzt", en: "Dentist" }, values: { height: 0.9, width: 0.4, depth: 0.28, instruments: 5, base: "casters", dish: true } },
    surgery: { label: { de: "Operationssaal", en: "Operating theatre" }, values: { height: 1.05, width: 0.5, depth: 0.36, instruments: 8, dish: false, colour: "#c4c8cc" } },
    "check-up": { label: { de: "Kontrolle", en: "Check-up" }, values: { height: 0.75, width: 0.3, depth: 0.22, instruments: 3, base: "disc", colour: "#3c78a8" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 3000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: steel (tray, collar, instruments, dish), the painted base and column, black plastic (casters, knob),
    // cotton. The tray and the column are sheet and tube drawn solid: effective densities for their mass
    const stahl = material("metal", "#c4c8cc", 4, 2500), lack = material("paint", p.colour, 1, 2000);
    const kunststoff = material("plastic", "#26282b", 1, 1200), watte = material("plastic", "#f4f2ec", 1, 300, { plain: true });
    const t = new Parts();
    const W = p.width, D = p.depth, yB = p.height - 0.02, boden = 0.003;

    // Base: five legs with casters, or a heavy turned disc
    let yS: number;
    if (p.base === "casters") {
      const R = Math.max(0.22, 0.6 * W), yL = 0.06, hL = 0.03;
      yS = yL + hL;
      t.add(lack, new CylinderGeometry(0.04, 0.045, hL + 0.01, 20).translate(0, yL + (hL + 0.01) / 2, 0));
      for (let k = 0; k < 5; k++) {
        const w = Math.PI / 2 + (k * 2 * Math.PI) / 5, c = Math.cos(w), s = Math.sin(w);
        // A leg from the hub out to the caster, lying along its own direction
        t.add(lack, new BoxGeometry(R - 0.03, hL, 0.04).translate((R - 0.03) / 2 + 0.03, yL + hL / 2, 0).rotateY(-w));
        // Caster: a swivel block under the leg's end and a wheel across it
        const x = (R - 0.02) * c, z = (R - 0.02) * s;
        t.add(kunststoff, new BoxGeometry(0.032, 0.026, 0.032).rotateY(-w).translate(x, 0.047, z));
        t.add(kunststoff, new CylinderGeometry(0.025, 0.025, 0.022, 14).rotateZ(Math.PI / 2).rotateY(-w).translate(x, 0.025, z));
      }
    } else {
      const Rd = Math.max(0.17, 0.45 * W);
      yS = 0.045;
      t.add(lack, turned([[0, 0], [Rd, 0], [Rd, 0.012], [Rd - 0.025, 0.035], [0.045, yS], [0, yS]], 40));
    }

    // Column up to the tray holder, with a steel clamp collar and its black knob part way up
    const yH = yB - 0.012;
    t.post(lack, 0.018, yH - yS, 0, yS, 0, 16);
    const yC = yS + 0.45 * (yH - yS);
    t.add(stahl, turned([[0.018, 0], [0.024, 0.004], [0.024, 0.046], [0.018, 0.05]], 20, 0, yC, 0));
    t.add(kunststoff, new CylinderGeometry(0.006, 0.006, 0.03, 10).rotateX(Math.PI / 2).translate(0, yC + 0.025, 0.036));
    t.add(kunststoff, new CylinderGeometry(0.014, 0.014, 0.01, 14).rotateX(Math.PI / 2).translate(0, yC + 0.025, 0.054));
    t.add(lack, new BoxGeometry(0.14, 0.012, 0.11).translate(0, yH + 0.006, 0));

    // Tray: a thin floor and four rim walls of sheet steel
    const r = 0.0025, h = p.height - yB;
    t.add(stahl, new BoxGeometry(W, boden, D).translate(0, yB + boden / 2, 0));
    for (const s of [-1, 1]) {
      t.add(stahl, new BoxGeometry(W, h, r).translate(0, yB + h / 2, s * (D / 2 - r / 2)));
      t.add(stahl, new BoxGeometry(r, h, D - 2 * r).translate(s * (W / 2 - r / 2), yB + h / 2, 0));
    }
    const yF = yB + boden;

    // Dish on the right with cotton rolls lying in it
    const rD = Math.min(0.05, D / 2 - 0.03);
    const xD = W / 2 - 0.02 - rD;
    if (p.dish) {
      const hD = 0.028;
      t.add(stahl, turned([[0, 0], [rD * 0.7, 0], [rD, hD], [rD + 0.002, hD], [rD - 0.003, hD], [rD * 0.7 - 0.003, 0.003], [0, 0.003]], 28, xD, yF, 0));
      for (let k = 0; k < 3; k++) {
        t.add(watte, new CylinderGeometry(0.005, 0.005, 0.034, 10).rotateZ(Math.PI / 2).rotateY(0.5 - k * 0.5).translate(xD + (k - 1) * 0.011, yF + 0.0085, (k - 1) * 0.006));
      }
    }

    // Instruments lying front to back, evenly spaced over the free part of the tray, each turned a little by the seed
    const n = p.instruments, z = rng(seed), x0 = -W / 2 + 0.03, x1 = (p.dish ? xD - rD - 0.015 : W / 2 - 0.03);
    const L = Math.min(0.16, D - 0.06), rh = 0.0045;
    for (let i = 0; i < n; i++) {
      const x = n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), dreh = (z() - 0.5) * 0.08;
      const g: BufferGeometry[] = [];
      const art = i % 4;
      if (art === 2) {
        // Tweezers: two flat arms meeting at the back, opening slightly towards the front
        for (const s of [-1, 1]) g.push(new BoxGeometry(0.003, 0.0016, L).rotateY(s * 0.025).translate(s * 0.002, 0.0008, 0));
      } else {
        g.push(new CylinderGeometry(rh, rh, L - 0.03, 8).rotateX(Math.PI / 2).translate(0, rh, -0.01));
        // Shank to the working end at the front
        g.push(new CylinderGeometry(0.0013, 0.0018, 0.03, 6).rotateX(Math.PI / 2).translate(0, rh, L / 2 - 0.01));
        // Mirror: a disc tilted up towards the shank, its front edge on the tray
        if (art === 0) g.push(new CylinderGeometry(0.009, 0.009, 0.0018, 16).rotateX(0.45).translate(0, 0.0047, L / 2 + 0.012));
        else {
          g.push(new CylinderGeometry(0.0008, 0.0012, 0.012, 6).rotateX(Math.PI / 2 + 0.3).translate(0, rh - 0.0015, L / 2 + 0.01));
          if (art === 3) g.push(new CylinderGeometry(0.0013, 0.0018, 0.02, 6).rotateX(Math.PI / 2).translate(0, rh, -L / 2 - 0.004));
        }
      }
      for (const geo of g) t.add(stahl, geo.rotateY(dreh).translate(x, yF, 0));
    }
    return t.group();
  },
});
