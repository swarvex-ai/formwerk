import { Biquad, buffer, envelope, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The tool: centre of the bristle hiss, its width, how loud it sits, how much a stroke ends in a flick, how fast the
// teeth of a curry comb ripple (0: a brush, no ripple)
const WERKZEUG = {
  body: { band: 1700, q: 0.9, laut: 0.8, schnipp: 0.25, zahn: 0 },
  dandy: { band: 3800, q: 1.1, laut: 1, schnipp: 1, zahn: 0 },
  curry: { band: 900, q: 1.3, laut: 1, schnipp: 0, zahn: 38 },
} as const;

// The effects budget is 2.5 s: grooming wished longer holds as many strokes as fit into it.
const LAENGSTE = 2.45;

export const grooming = defineSound({
  id: "grooming", category: "effects",
  title: { de: "Pferd striegeln", en: "Grooming a horse" },
  description: {
    de: "Ein Pferd wird geputzt: lange Bürstenstriche mit dem Strich über das Fell, mit der Kardätsche weich, mit der Wurzelbürste kratzig und am Ende jedes Strichs ausgeschnippt, mit dem Gummistriegel in kleinen rubbelnden Kreisen; auf Wunsch zum Schluss zwei dumpfe Klopfer, wenn die Bürste am Striegel ausgeklopft wird. Für Ställe, Reiterhöfe, Bauernhof- und Tierpflegespiele.",
    en: "A horse being groomed: long brush strokes along the coat, soft with the body brush, scratchy with the dandy brush and flicked out at the end of each stroke, in small rubbing circles with the rubber curry comb; optionally two dull knocks at the end as the brush is knocked clean on the comb. For stables, riding schools, farm and animal care games.",
  },
  params: {
    seconds: { type: "number", min: 0.6, max: 2.5, step: 0.1, default: 1.6, unit: "s", label: { de: "Putzzeit", en: "Grooming time" },
      describe: { de: "Wie lange geputzt wird: 0,6 s ein, zwei Striche, 1,6 s eine kurze Folge, 2,5 s eine lange; die Klopfer am Schluss gehen von dieser Zeit ab.", en: "How long the grooming goes on: 0.6 s one or two strokes, 1.6 s a short run, 2.5 s a long one; the knocks at the end come out of this time." } },
    speed: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tempo", en: "Speed" },
      describe: { de: "Striche pro Sekunde: 0 ruhige, lange Striche (etwa 1,2), 0,5 zügiges Putzen (etwa 2,2), 1 schnelles Bürsten (etwa 3,5); der Striegel kreist entsprechend schneller.", en: "Strokes per second: 0 calm, long strokes (about 1.2), 0.5 brisk grooming (about 2.2), 1 fast brushing (about 3.5); the curry comb circles faster to match." } },
    tool: { type: "choice", options: ["body", "dandy", "curry"], default: "body", label: { de: "Werkzeug", en: "Tool" },
      labels: { body: { de: "Kardätsche", en: "Body brush" }, dandy: { de: "Wurzelbürste", en: "Dandy brush" }, curry: { de: "Gummistriegel", en: "Curry comb" } },
      describe: { de: "Womit geputzt wird: Kardätsche ein weiches, volles Streichen um 1,7 kHz; Wurzelbürste ein helles, kratziges Bürsten um 4 kHz, das am Ende jedes Strichs hochschnippt; Gummistriegel ein tiefes, rubbelndes Reiben um 900 Hz in kleinen Kreisen, die Zähne rattern leise.", en: "What is used: body brush a soft, full swish around 1.7 kHz; dandy brush a bright, scratchy brushing around 4 kHz that flicks up at the end of each stroke; curry comb a low, rubbing scrub around 900 Hz in small circles, its teeth rattling faintly." } },
    coat: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Fell", en: "Coat" },
      describe: { de: "Wie dicht das Fell ist: 0 ein glattes, kurzes Sommerfell, heller und leiser; 0,4 üblich; 1 ein dickes, zotteliges Winterfell, tiefer, voller und körniger.", en: "How thick the coat is: 0 a sleek, short summer coat, brighter and quieter; 0.4 usual; 1 a thick, shaggy winter coat, lower, fuller and grainier." } },
    knock: { type: "boolean", default: false, label: { de: "Ausklopfen", en: "Knock clean" },
      describe: { de: "Ob die Bürste zum Schluss zweimal am Striegel ausgeklopft wird: zwei kurze, dumpfe Holzklopfer um 300 Hz.", en: "Whether the brush is knocked twice on the curry comb at the end: two short, dull wooden knocks around 300 Hz." } },
  },
  presets: {
    "body-brush": { label: { de: "Mit der Kardätsche", en: "Body brush" }, values: { tool: "body", speed: 0.35, coat: 0.3 } },
    "dandy-flick": { label: { de: "Wurzelbürste mit Schwung", en: "Flicking the dandy brush" }, values: { tool: "dandy", speed: 0.7, seconds: 1.4 } },
    "curry-comb": { label: { de: "Striegeln im Kreis", en: "Curry comb circles" }, values: { tool: "curry", speed: 0.5, coat: 0.6 } },
    "winter-coat": { label: { de: "Winterfell ausbürsten", en: "Brushing out a winter coat" }, values: { tool: "dandy", coat: 1, speed: 0.45, seconds: 2.4, knock: true } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), w = WERKZEUG[p.tool as keyof typeof WERKZEUG], fell = p.coat;
    const ende = Math.min(p.seconds, LAENGSTE), s = buffer(ende);
    const zyklus = 1 / (1.2 + 2.3 * p.speed);
    // the coat: hair lying in tufts makes the hiss wobble, coarser and deeper in a winter coat
    const buesche = smooth(r, ende + 0.05, 0.012 + 0.02 * fell), tiefe = 0.25 + 0.55 * fell;
    const klopfZeit = p.knock ? 0.3 : 0;
    // 1. The strokes: noise through two band-passes of the tool's band (lower and wider in a thick coat), pressing in
    // quickly, held along the body, and lifted off. A brush that flicks lifts with a rising, brighter whisk.
    // The curry comb instead rubs in circles: its pressure swells twice per turn and its teeth ripple the hiss.
    const hzBasis = w.band * (1.15 - 0.4 * fell), laut = w.laut * (0.75 + 0.35 * fell);
    let zeit = 0.01, n = 0;
    for (;;) {
      const len = Math.min(Math.max(0.16, zyklus * (0.75 + 0.15 * r())), ende - klopfZeit - 0.02 - zeit);
      if (len < 0.12) break;
      const hz = hzBasis * (0.92 + 0.16 * r()), amp = laut * (0.8 + 0.3 * r());
      const bp = new Biquad("bandpass", hz, w.q), paar = new Biquad("bandpass", hz, w.q), oben = new Biquad("lowpass", hz * 1.9);
      const pelz = new Biquad("lowpass", 500 + 300 * (1 - fell)), pelz2 = new Biquad("lowpass", 500 + 300 * (1 - fell));
      const zahn = new Osc("sine", r()), dreh = r() * Math.PI;
      const sb = new Biquad("bandpass", hz * 1.4, 1.2), sb2 = new Biquad("bandpass", hz * 1.4, 1.2);
      const an = 0.02 + 0.01 * r(), schnipp = w.schnipp * len * 0.3, aus = 0.03 + 0.02 * r() + schnipp;
      const a = Math.round(zeit * RATE), m = Math.round(len * RATE);
      for (let j = 0; j < m && a + j < s.length; j++) {
        const u = j / RATE, x = u / len, hue = Math.min(1, u / an, (len - u) / aus);
        if (hue <= 0) continue;
        let druck = w.zahn ? 0.55 + 0.45 * Math.sin(dreh + 4 * Math.PI * x) ** 2 : 0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, x * 1.3));
        if (w.zahn) druck *= 0.8 + 0.2 * zahn.next(w.zahn * (0.9 + 0.4 * p.speed));
        let y = oben.run(bp.run(paar.run(white(r)))) * (1 - tiefe + tiefe * 2 * buesche(zeit + u));
        // a thick coat adds a soft, low rub under the bristles
        y += pelz2.run(pelz.run(white(r))) * (0.15 + 0.5 * fell);
        // the flick: as the brush leaves the coat, a brighter whisk rises over the fading stroke
        if (schnipp && len - u < schnipp + 0.03) {
          const v = 1 - (len - u) / (schnipp + 0.03);
          y += sb2.run(sb.run(white(r))) * Math.sin(Math.PI * v) * w.schnipp * 1.3;
        }
        s[a + j] += y * hue * druck * amp;
      }
      // a short lift between strokes, a longer one every few strokes as the hand moves on along the horse
      const luecke = ++n % 4 === 0 ? 0.1 + 0.08 * r() : zyklus * (0.1 + 0.1 * r()) * (w.zahn ? 0.3 : 1);
      zeit += len + luecke;
    }
    // 2. The knocks: the back of the brush knocked twice on the comb, a dull wooden thud with a short click on top
    if (p.knock) {
      let k0 = ende - klopfZeit + 0.02;
      for (let k = 0; k < 2; k++) {
        const holz = new Osc("sine", r()), holz2 = new Osc("sine", r()), klick = new Biquad("bandpass", 2200, 2), f = 290 * (0.94 + 0.12 * r());
        const at = Math.round(k0 * RATE);
        for (let i = 0; i < 0.1 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += (holz.next(f) + 0.5 * holz2.next(f * 2.3)) * envelope(t, 0.001, 0.025) * 0.9 + klick.run(white(r)) * envelope(t, 0.0005, 0.004) * 0.8;
        }
        k0 += 0.11 + 0.03 * r();
      }
    }
    return s;
  },
});
