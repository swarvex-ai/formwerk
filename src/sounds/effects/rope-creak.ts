import { Biquad, buffer, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// What the rope rubs on: resonances as multiples of the base (from the thickness), their sharpness and the fibre crackle
const AUF = {
  post: { modes: [1, 2.3, 4.1], q: 14, fibre: 0.25 },
  block: { modes: [1, 1.9, 3.4, 6.2], q: 22, fibre: 0.15 },
  rope: { modes: [0.8, 1.7], q: 5, fibre: 0.7 },
} as const;

export const ropeCreak = defineSound({
  id: "rope-creak", category: "effects",
  title: { de: "Knarrendes Seil", en: "Rope creak" },
  description: {
    de: "Ein dickes Hanfseil unter Zug knarrt: Es rutscht ruckweise über einen Holzpoller, durch einen Flaschenzug oder reibt an einem anderen Seil, ein tiefes, stockendes Ächzen, das mit der Last anschwillt und höher wird, Mal für Mal. Für Schiffe, Häfen, Seilereien, Hängebrücken, Kräne und Galgen.",
    en: "A thick hemp rope creaking under load: it slips in tiny jerks over a wooden bollard, through a pulley block or against another rope, a low, stuttering groan that swells and rises with the load, time after time. For ships, harbours, ropewalks, rope bridges, cranes and gallows.",
  },
  params: {
    load: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Last", en: "Load" },
      describe: { de: "Wie stark am Seil gezogen wird: 0 ein lockeres, leises Knarzen aus einzelnen Rucken (um 25 pro Sekunde), 0,5 ein festgemachtes Boot im Wind, 1 ein schwer beladener Kran, ein lautes, helles Ächzen (über 100 Rucke pro Sekunde).", en: "How hard the rope is pulled: 0 a slack, quiet creak of separate jerks (about 25 a second), 0.5 a moored boat in the wind, 1 a heavily loaded crane, a loud, bright groan (over 100 jerks a second)." } },
    creaks: { type: "integer", min: 1, max: 4, default: 2, label: { de: "Knarzer", en: "Creaks" },
      describe: { de: "Wie oft das Seil in der Dauer knarrt, jedes Mal ein eigenes An- und Abschwellen: 1 ein einzelnes langes Ächzen, 2 üblich, 4 ein Schiff, das in den Wellen arbeitet.", en: "How many times the rope creaks in the duration, each its own swell: 1 a single long groan, 2 usual, 4 a ship working in the waves." } },
    seconds: { type: "number", min: 0.5, max: 2.3, step: 0.1, default: 1.6, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange das Knarren dauert: 0,5 s ein kurzer Ruck, 1,6 s zwei ruhige Knarzer, 2,3 s ein langes Ächzen.", en: "How long the creaking lasts: 0.5 s a short jerk, 1.6 s two calm creaks, 2.3 s a long groan." } },
    thickness: { type: "number", min: 0.008, max: 0.05, step: 0.002, default: 0.024, unit: "m", label: { de: "Seildicke", en: "Thickness" },
      describe: { de: "Wie dick das Seil ist: 0,008 m eine Wäscheleine (hell, um 900 Hz), 0,024 m eine Festmacherleine (um 550 Hz), 0,05 m eine Ankertrosse (dumpf, um 410 Hz).", en: "How thick the rope is: 0.008 m a clothes line (bright, around 900 Hz), 0.024 m a mooring line (around 550 Hz), 0.05 m an anchor hawser (dull, around 410 Hz)." } },
    over: { type: "choice", options: ["post", "block", "rope"], default: "post", label: { de: "Reibt an", en: "Rubs on" },
      labels: { post: { de: "Holzpoller", en: "Wooden post" }, block: { de: "Flaschenzug", en: "Pulley block" }, rope: { de: "Anderem Seil", en: "Other rope" } },
      describe: { de: "Woran das Seil reibt: ein Holzpoller (ein hohles, holziges Ächzen), ein Flaschenzug (heller, singender, mit einem Quietschen der Rolle) oder ein anderes Seil (weich, faserig, mehr Knistern als Ton).", en: "What the rope rubs on: a wooden post (a hollow, woody groan), a pulley block (brighter and singing, with a squeal of the sheave) or another rope (soft and fibrous, more crackle than tone)." } },
  },
  presets: {
    "moored-boat": { label: { de: "Vertäutes Boot", en: "Moored boat" }, values: { load: 0.35, creaks: 3, seconds: 2.3, thickness: 0.02 } },
    "crane-hoist": { label: { de: "Kran hebt", en: "Crane hoist" }, values: { load: 0.9, creaks: 1, seconds: 1.4, thickness: 0.034, over: "block" } },
    "rope-bridge": { label: { de: "Hängebrücke", en: "Rope bridge" }, values: { load: 0.6, creaks: 2, seconds: 1.2, thickness: 0.03, over: "rope" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), auf = AUF[p.over as keyof typeof AUF], n = p.creaks;
    const s = buffer(p.seconds + 0.2), takt = p.seconds / n;
    // Base resonance from the thickness, a little lower for a heavier load
    const f0 = 550 * Math.sqrt(0.024 / p.thickness) ** 0.86 * (1.08 - 0.12 * p.load);
    const moden = auf.modes.map((m, k) => [new Biquad("bandpass", f0 * m * (0.97 + 0.06 * r()), auf.q), 1 / (1 + 0.6 * k)] as const);
    const faser = new Biquad("bandpass", 2600, 0.9), weich = new LowPass(), stoss = new LowPass(), oben = f0 * auf.modes[auf.modes.length - 1] * 1.3, wanken = smooth(r, p.seconds + 1, 0.07);
    // Each creak: a swell of tension with its own start, length and strength
    const knarzer = Array.from({ length: n }, (_, k) => {
      const len = takt * (0.65 + 0.25 * r()), at = k * takt + (takt - len) * (k ? 0.2 + 0.6 * r() : 0.05);
      return { at, len, a: 0.7 + 0.3 * r() };
    });
    let phase = 0, puls = 0;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE;
      let zug = 0, a = 0;
      for (const k of knarzer) {
        const u = (t - k.at) / k.len;
        if (u > 0 && u < 1) { zug = Math.sin(Math.PI * u) ** 1.3; a = k.a; }
      }
      // Stick and slip: the rope jerks forward at a rate that rises with the load and the swell, never quite evenly
      const rate = (25 + 85 * p.load) * (0.75 + 0.5 * zug) * (0.85 + 0.3 * wanken(t));
      let x = 0;
      if (zug > 0.02) {
        phase += rate / RATE;
        if (phase >= 1) { phase -= 1 + 0.25 * (r() - 0.5); puls = 1; }
        x = puls * (0.6 + 0.4 * r()) * zug * a;
        puls *= 0.35;
      }
      let y = 0;
      const xs = stoss.run(x, oben) * 4;
      for (const [bp, g] of moden) y += bp.run(xs) * g;
      const knister = faser.run(white(r)) * zug * a * auf.fibre * (r() < 0.02 + 0.06 * p.load ? 1.5 : 0.15);
      s[i] = y * (0.5 + 0.6 * p.load) * 6 + weich.run(knister, 2000);
    }
    return s;
  },
});
