import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const stitch = defineSound({
  id: "stitch", category: "effects",
  title: { de: "Lederstich", en: "Leather stitch" },
  description: {
    de: "Ein Schuster oder Sattler näht Leder von Hand: die Ahle knirscht durch das Leder, der gewachste Faden zieht quietschend durch das Loch, und der Stich wird mit einem dumpfen Ruck festgezogen. Für Schusterwerkstätten, Sattlereien und Handwerksspiele.",
    en: "A cobbler or saddler stitching leather by hand: the awl crunches through the leather, the waxed thread squeaks as it is drawn through the hole, and the stitch is pulled tight with a dull tug. For cobblers' shops, saddlers and craft games.",
  },
  params: {
    stitches: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Stiche", en: "Stitches" },
      describe: { de: "Stiche in Folge: 1 ein einzelner Stich, 3 eine kurze Naht. Bei vielen Stichen wird der Zug kürzer, damit alles in 2,4 s passt.", en: "Stitches in a row: 1 a single stitch, 3 a short seam. With many stitches the pull gets shorter so that all fits in 2.4 s." } },
    thickness: { type: "number", min: 1, max: 6, step: 0.5, default: 3, label: { de: "Lederstärke (mm)", en: "Leather thickness (mm)" },
      describe: { de: "Wie dick das Leder ist: 1 mm Handschuhleder (kurzes, helles Knistern), 3 mm Schuhoberleder, 6 mm Sattel- oder Sohlenleder (langes, tiefes Knirschen und ein Plopp, wenn die Ahle durch ist).", en: "How thick the leather is: 1 mm glove leather (short, bright crackle), 3 mm shoe upper, 6 mm saddle or sole leather (long, deep crunch and a pop when the awl is through)." } },
    pull: { type: "number", min: 0.15, max: 0.6, step: 0.05, default: 0.35, unit: "s", label: { de: "Zug", en: "Pull" },
      describe: { de: "Wie lange der Faden durch das Loch gezogen wird: 0,15 s ein kurzer Ruck, 0,35 s ein Armzug, 0,6 s ein langer Faden.", en: "How long the thread is drawn through the hole: 0.15 s a short tug, 0.35 s an arm's length, 0.6 s a long thread." } },
    wax: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Wachs", en: "Wax" },
      describe: { de: "Wie stark der Faden gewachst ist: 0 ein glatter Faden (nur ein Rauschen), 0,6 ein gewachster Leinenfaden (deutliches Quietschen um 1,2 kHz), 1 ein dick gewachster Pechdraht (lautes, ruckelndes Quietschen).", en: "How heavily the thread is waxed: 0 a smooth thread (only a hiss), 0.6 a waxed linen thread (a clear squeak around 1.2 kHz), 1 a thickly waxed pitch thread (a loud, juddering squeak)." } },
    method: { type: "choice", options: ["single", "saddle"], default: "saddle", label: { de: "Stichart", en: "Stitch" },
      labels: { single: { de: "Eine Nadel", en: "One needle" }, saddle: { de: "Sattlerstich (zwei Nadeln)", en: "Saddle stitch (two needles)" } },
      describe: { de: "Mit einer Nadel wird der Faden einmal pro Loch durchgezogen, beim Sattlerstich mit zwei Nadeln zweimal, von jeder Seite einmal, der zweite Zug etwas kürzer.", en: "With one needle the thread is drawn through each hole once; the saddle stitch with two needles draws it twice, once from each side, the second pull a little shorter." } },
  },
  presets: {
    shoe: { label: { de: "Schuh", en: "Shoe" }, values: { stitches: 2 } },
    saddle: { label: { de: "Sattel", en: "Saddle" }, values: { stitches: 1, thickness: 6, pull: 0.5, wax: 0.9 } },
    glove: { label: { de: "Handschuh", en: "Glove" }, values: { stitches: 3, thickness: 1, wax: 0.1, method: "single" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), mm = p.thickness, w = p.wax, nadeln = p.method === "single" ? 1 : 2;
    // Per stitch: the awl, a pause, the pulls, the tug and a pause; the pull shrinks so that all fits in 2.4 s
    const ahle = 0.03 + 0.012 * mm, fest = 0.12, pause = 0.12;
    const zug = Math.min(p.pull, ((2.4 - 0.06) / p.stitches - ahle - 0.06 - fest - pause) / nadeln - 0.05);
    const proStich = ahle + 0.06 + nadeln * (zug + 0.05) + fest + pause;
    const s = buffer(p.stitches * proStich + 0.06);
    for (let k = 0; k < p.stitches; k++) {
      let at = 0.02 + k * proStich + (k > 0 ? (r() - 0.5) * 0.03 : 0);
      // The awl: a crunch band (deeper in thick leather) roughened every 2–5 ms, then a pop when it breaks through
      const bp = new Biquad("bandpass", 2600 - 220 * mm + 200 * r(), 1.6), n = Math.round(ahle * RATE);
      let rau = 1, naechster = 0;
      for (let i = 0; i < n; i++) {
        if (i >= naechster) { rau = 0.2 + 0.8 * r(); naechster = i + Math.round((0.002 + 0.003 * r()) * RATE); }
        const u = i / n;
        s[Math.round(at * RATE) + i] += bp.run(white(r)) * rau * Math.min(1, u / 0.2) * (0.6 + 0.4 * u) * 0.9;
      }
      const pop = Math.round((at + ahle) * RATE), plopp = new Osc("sine", r()), fp = 300 - 25 * mm;
      for (let i = 0; i < 0.06 * RATE && pop + i < s.length; i++) {
        const t = i / RATE;
        s[pop + i] += plopp.next(fp * (1 + 0.5 * Math.exp(-t / 0.004))) * envelope(t, 0.0005, 0.008) * (0.15 + 0.07 * mm);
      }
      at += ahle + 0.06;
      // The pulls: thread friction sweeping 900 → 1600 Hz; wax adds a stick-slip squeak (sine flutter, no gate)
      for (let z = 0; z < nadeln; z++) {
        const lang = zug * (z === 0 ? 1 : 0.8) * (0.92 + 0.16 * r()), m = Math.round(lang * RATE), i0 = Math.round(at * RATE);
        const reib = new Biquad("bandpass", 900, 1.4), quietsch = new Osc("sine", r()), flatter = new Osc("sine", r());
        const fq = 1100 + 250 * r(), ruck = 35 + 25 * r(), lp = new LowPass();
        for (let i = 0; i < m && i0 + i < s.length; i++) {
          const u = i / m, t = i / RATE;
          reib.set(900 + 700 * u, 1.4);
          const huelle = Math.min(1, u / 0.15) * Math.min(1, (1 - u) / 0.1);
          const fl = 0.5 + 0.5 * flatter.next(ruck * (1 + 0.3 * u));
          s[i0 + i] += reib.run(white(r)) * huelle * (0.35 - 0.12 * w) * (1 - 0.6 * w + 0.6 * w * fl);
          s[i0 + i] += lp.run(quietsch.next(fq * (1 + 0.06 * u) * (1 + 0.01 * fl)), 4000) * huelle * fl * fl * 0.22 * w * Math.min(1, t / 0.02);
        }
        at += lang + 0.05;
      }
      // The tug: a dull leather thump and a short creak as the stitch seats
      const ruckAt = Math.round(at * RATE), dumpf = new LowPass(), koerper = new Osc("sine", r()), fk = 150 + 20 * r();
      for (let i = 0; i < 0.12 * RATE && ruckAt + i < s.length; i++) {
        const t = i / RATE;
        s[ruckAt + i] += dumpf.run(white(r), 400) * envelope(t, 0.002, 0.012) * 1.4;
        s[ruckAt + i] += koerper.next(fk) * envelope(t, 0.002, 0.02) * 0.45;
      }
      grains(s, rng(seed + 1 + k), { start: at + 0.005, seconds: 0.05, count: 8, hz: 650, q: 2, gain: 0.8, grain: 0.0015, shape: "front" });
    }
    return s;
  },
});
