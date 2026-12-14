import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const skateGlide = defineSound({
  id: "skate-glide", category: "movement",
  title: { de: "Schlittschuhlaufen", en: "Skate glide" },
  description: {
    de: "Schlittschuhe auf dem Eis: bei jedem Abstoß knirscht die Kufe kurz, dann gleitet sie mit einem hellen, glatten Zischen; auf Wunsch endet der Lauf mit einem Bremsstopp, bei dem Eisspäne aufstieben, oder mit einem Tippen der Zacke. Auf einem zugefrorenen See klingt das Eis hohl und singt nach. Für Eisbahnen, Eishockey und Wintermärkte.",
    en: "Skates on ice: at every push the blade crunches briefly, then glides with a bright, smooth hiss; if you like, the run ends in a hockey stop that sprays ice shavings, or with a tap of the toe pick. On a frozen lake the ice sounds hollow and sings on. For ice rinks, hockey and winter markets.",
  },
  params: {
    strides: { type: "integer", min: 1, max: 4, default: 2, label: { de: "Schritte", en: "Strides" },
      describe: { de: "Wie oft sich der Läufer abstößt: 1 ein einzelnes langes Gleiten, 2 üblich, 4 ein schneller Antritt.", en: "How often the skater pushes off: 1 one long glide, 2 usual, 4 a quick start." } },
    duration: { type: "number", min: 0.6, max: 1.2, step: 0.05, default: 0.9, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lang alle Schritte zusammen dauern, ohne das Ende: 0,6 s ein kurzes Stück, 0,9 s üblich, 1,2 s ein langes Gleiten.", en: "How long all strides take together, without the ending: 0.6 s a short stretch, 0.9 s usual, 1.2 s a long glide." } },
    speed: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell gelaufen wird: 0 gemütlich (leise, weich), 0,5 zügig, 1 ein Eishockeyspieler im Sprint (laut und scharf).", en: "How fast the skater goes: 0 leisurely (quiet, soft), 0.5 brisk, 1 a hockey player sprinting (loud and sharp)." } },
    ice: { type: "choice", options: ["rink", "lake"], default: "rink", label: { de: "Eis", en: "Ice" },
      labels: { rink: { de: "Eisbahn", en: "Rink" }, lake: { de: "See", en: "Lake" } },
      describe: { de: "Worauf gelaufen wird: Eisbahn (hartes, trockenes Eis auf Beton) oder zugefrorener See (dünneres Eis, das bei jedem Abstoß dumpf wummert und mit einem hellen, fallenden Singen nachklingt).", en: "What the skater is on: rink (hard, dry ice on concrete) or a frozen lake (thinner ice that booms dully at every push and rings on with a bright, falling song)." } },
    ending: { type: "choice", options: ["glide", "stop", "toe"], default: "stop", label: { de: "Ende", en: "Ending" },
      labels: { glide: { de: "ausgleiten", en: "glide out" }, stop: { de: "Bremsstopp", en: "hockey stop" }, toe: { de: "Zacke", en: "toe pick" } },
      describe: { de: "Wie der Lauf endet: ausgleiten (das Zischen wird leiser), Bremsstopp (die Kufen stellen sich quer, ein rauschender Schwall Eisspäne) oder Zacke (ein kurzes, hartes Tippen der Zacke vorn an der Kufe, wie beim Eiskunstlauf).", en: "How the run ends: glide out (the hiss fades), hockey stop (the blades turn across, a rushing spray of ice shavings) or toe pick (a short hard tap of the teeth at the front of the blade, as in figure skating)." } },
  },
  presets: {
    "hockey-sprint": { label: { de: "Eishockey-Sprint", en: "Hockey sprint" }, values: { strides: 4, duration: 0.8, speed: 1, ending: "stop" } },
    "lake-glide": { label: { de: "Über den See", en: "Across the lake" }, values: { strides: 2, duration: 1.2, speed: 0.3, ice: "lake", ending: "glide" } },
    "figure-skater": { label: { de: "Eiskunstlauf", en: "Figure skater" }, values: { strides: 1, duration: 1, speed: 0.4, ending: "toe" } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), r2 = rng(seed + 1), d = p.duration, n = p.strides, v = p.speed, see = p.ice === "lake";
    const aus = p.ending === "stop" ? 0.3 : p.ending === "toe" ? 0.12 : 0.05, s = buffer(d + aus);
    const seg = d / n;
    const add = (t0: number, len: number, f: (t: number) => number) => {
      const a = Math.round(t0 * RATE);
      for (let i = 0; i < len * RATE && a + i < s.length; i++) s[a + i] += f(i / RATE);
    };
    // The glide: a bright, smooth hiss of the steel edge, swelling in after the push and thinning as the skater slows
    const zisch = new Biquad("bandpass", 4200 + 2200 * v, 0.9), weich = new LowPass(), kante = new Biquad("bandpass", 2600 + 600 * v, 22);
    const gleit = (t: number) => {
      const i = Math.min(n - 1, Math.floor(t / seg)), x = (t - i * seg) / seg;
      const last = i === n - 1;
      // Gliding out fades the hiss; for the toe pick the blade lifts off just before the tap
      if (last && p.ending === "glide") return Math.min(1, x / 0.12) * Math.max(0, 1 - x) ** 1.5;
      return Math.min(1, x / 0.12) * (1 - 0.45 * x) * (last && p.ending === "toe" ? Math.min(1, (1 - x) / 0.08) : 1);
    };
    for (let i = 0; i < d * RATE; i++) {
      const t = i / RATE, g = gleit(t), w = white(r);
      s[i] += (weich.run(zisch.run(w), 9000) * 0.55 + kante.run(w) * 0.9) * g * (0.45 + 0.55 * v);
    }
    // The push: the blade bites in sideways, a short crunch of ice with a few grains
    for (let k = 0; k < n; k++) {
      const t0 = k * seg, laut = (0.5 + 0.5 * v) * (k ? 1 : 0.8);
      const biss = new Biquad("bandpass", 3200, 0.7);
      add(t0, 0.06, (t) => biss.run(white(r)) * envelope(t, 0.004, 0.018) * 1.6 * laut);
      grains(s, r, { start: t0, seconds: 0.05, count: 10 + Math.round(14 * v), hz: 5200, q: 1.2, gain: 0.5 * laut, grain: 0.0015, shape: "front" });
      if (see) {
        // Lake ice booms low under the push and sings on with a falling, bright chirp
        const wumm = new Osc("sine", 0), sing = new Osc("sine", r2()), f0 = 1700 + 600 * r2();
        add(t0 + 0.01, 0.25, (t) => wumm.next(95 - 40 * t) * envelope(t, 0.006, 0.06) * 0.3 * laut);
        add(t0 + 0.03 + 0.04 * r2(), 0.3, (t) => sing.next(f0 * Math.exp(-6 * t)) * envelope(t, 0.002, 0.07) * 0.22 * laut);
      }
    }
    if (p.ending === "stop") {
      // The hockey stop: the blades turn across and shave the ice, a rushing spray that swells fast and dies away
      const spray = new Biquad("bandpass", 2800 + 1200 * v, 0.5), hell = new Biquad("highpass", 6000, 0.7), len = 0.18 + 0.08 * v;
      add(d - 0.02, len + 0.06, (t) => {
        const e = Math.min(1, t / 0.03) * Math.max(0, 1 - t / (len + 0.06)) ** 2;
        return (spray.run(white(r)) * 1.5 + hell.run(white(r)) * 0.5) * e * (0.45 + 0.35 * v);
      });
      grains(s, r, { start: d, seconds: len, count: Math.round(60 + 80 * v), hz: 4200, q: 1, gain: 0.6, grain: 0.002, shape: "front" });
    } else if (p.ending === "toe") {
      // The toe pick: a short, hard tap of steel teeth into the ice, a click on a little thud
      const klick = new Biquad("bandpass", 3600, 2.5), tief = new Osc("sine", 0);
      add(d, 0.08, (t) => klick.run(white(r)) * envelope(t, 0.0003, 0.004) * 2.4 + tief.next(180) * envelope(t, 0.001, 0.02) * 0.5);
    }
    // The tail falls silent on its own: a raised cosine over the last 30 ms
    const ende = Math.min(s.length, Math.round(0.03 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
