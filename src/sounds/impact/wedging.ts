import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const wedging = defineSound({
  id: "wedging", category: "impact",
  title: { de: "Ton schlagen", en: "Wedging clay" },
  description: {
    de: "Ein Töpfer bereitet einen Klumpen Ton vor: ein Draht zieht zischend durch den Ton und schnalzt frei, dann klatschen die Hälften schwer und nass auf die Werkbank, und der Ton schmatzt beim Hochheben. Für Töpfereien, Werkstätten und Handwerksspiele.",
    en: "A potter wedging a lump of clay: a wire hisses through the clay and twangs free, then the halves slam heavy and wet onto the bench, and the clay squelches as it is lifted. For potteries, workshops and craft games.",
  },
  params: {
    slams: { type: "integer", min: 1, max: 5, default: 3, label: { de: "Schläge", en: "Slams" },
      describe: { de: "Wie oft der Ton auf die Bank geschlagen wird: 1 ein einzelner Schlag, 3 üblich, 5 gründliches Schlagen.", en: "How many times the clay is slammed on the bench: 1 a single slam, 3 usual, 5 thorough wedging." } },
    weight: { type: "number", min: 1, max: 6, step: 0.5, default: 3, label: { de: "Gewicht (kg)", en: "Weight (kg)" },
      describe: { de: "Wie schwer der Klumpen ist: 1 kg ein kleiner Batzen (heller, kurzer Schlag), 3 kg üblich für eine Schüssel, 6 kg ein großer Block (tiefer, dröhnender Schlag).", en: "How heavy the lump is: 1 kg a small ball (brighter, short slam), 3 kg usual for a bowl, 6 kg a big block (deep, booming slam)." } },
    wetness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Nässe", en: "Wetness" },
      describe: { de: "Wie nass der Ton ist: 0 fester, lederharter Ton (dumpfer Schlag, kein Schmatzen), 0,5 frischer Ton, 1 weicher, nasser Ton (lautes Klatschen und langes Schmatzen beim Hochheben).", en: "How wet the clay is: 0 stiff, leather-hard clay (dull slam, no squelch), 0.5 fresh clay, 1 soft, wet clay (loud smack and a long squelch when lifted)." } },
    spacing: { type: "number", min: 0.45, max: 0.9, step: 0.05, default: 0.65, unit: "s", label: { de: "Abstand", en: "Spacing" },
      describe: { de: "Zeit von einem Schlag zum nächsten: 0,45 s schnell, 0,65 s üblich, 0,9 s langsam und schwer. Bei vielen Schlägen rücken sie enger, damit alles in 4 s passt.", en: "Time from one slam to the next: 0.45 s fast, 0.65 s usual, 0.9 s slow and heavy. With many slams they move closer so that all fits in 4 s." } },
    wire: { type: "boolean", default: true, label: { de: "Draht", en: "Wire" },
      describe: { de: "Zuerst wird der Klumpen mit dem Schneidedraht geteilt: ein raues Zischen durch den Ton, am Ende ein kurzes Schnalzen des Drahts.", en: "First the lump is cut with the cutting wire: a rough hiss through the clay, at the end a short twang of the wire." } },
  },
  presets: {
    wedging: { label: { de: "Ton schlagen", en: "Wedging" }, values: { slams: 3, wire: true } },
    "single-slam": { label: { de: "Einzelner Schlag", en: "Single slam" }, values: { slams: 1, wire: false } },
    "big-block": { label: { de: "Großer Block", en: "Big block" }, values: { weight: 6, spacing: 0.85, slams: 2 } },
    "soft-clay": { label: { de: "Weicher Ton", en: "Soft clay" }, values: { wetness: 0.95, weight: 2 } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), w = p.wetness, kg = p.weight;
    // The wire takes 0.45 s, the last slam rings out for 0.55 s; the spacing shrinks so that all fits in 3.9 s.
    const cutLen = p.wire ? 0.45 : 0, tail = 0.55;
    const spacing = p.slams > 1 ? Math.min(p.spacing, (3.9 - tail - cutLen - 0.02) / (p.slams - 1)) : 0;
    const s = buffer(cutLen + 0.02 + (p.slams - 1) * spacing + tail);
    // The cutting wire: a gritty band rising through the clay, then a short twang as it comes free
    if (p.wire) {
      const bp = new Biquad("bandpass", 1800, 1.2), n = Math.round(0.32 * RATE);
      for (let i = 0; i < n; i++) {
        const u = i / n;
        bp.set(1700 + 1400 * u, 1.2);
        s[i] += bp.run(white(r)) * Math.min(1, u / 0.15) * (0.4 + 0.15 * u) * (1 - 0.3 * w);
      }
      grains(s, r, { start: 0.01, seconds: 0.3, count: 40, hz: 2600, q: 2, gain: 0.6, grain: 0.0012 });
      const a = n, f = 880 + r() * 60;
      for (let i = 0; i < 0.12 * RATE && a + i < s.length; i++) {
        const t = i / RATE, e = envelope(t, 0.001, 0.035);
        s[a + i] += (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * f * 2.7 * t)) * e * 0.22;
      }
    }
    // The slams: a heavy thud and low body (deeper for a heavier lump), a wet smack on top, a squelch as it is lifted
    for (let k = 0; k < p.slams; k++) {
      const at = cutLen + 0.02 + k * spacing + (k > 0 ? (r() - 0.5) * 0.05 : 0), start = Math.round(at * RATE);
      const level = 0.85 + 0.15 * r(), last = k === p.slams - 1;
      const lp = new LowPass(), body = new Osc("sine", r()), f = 110 - 8 * kg + r() * 10, hold = 0.035 + 0.008 * kg;
      const smack = new Biquad("bandpass", 1100 - 60 * kg + r() * 200, 0.8);
      for (let i = 0; i < 0.35 * RATE && start + i < s.length; i++) {
        const t = i / RATE;
        s[start + i] += lp.run(white(r), 240 - 15 * kg) * envelope(t, 0.002, hold) * 2.6 * level;
        s[start + i] += body.next(f * (1 + 0.35 * Math.exp(-t / 0.015))) * envelope(t, 0.002, hold * 1.3) * 0.9 * level;
        s[start + i] += smack.run(white(r)) * envelope(t, 0.0005, 0.006 + 0.01 * w) * (0.5 + 0.9 * w) * level;
      }
      // Lifting the clay off the bench pulls a sticky squelch (own stream, so wetness shifts nothing else)
      const count = Math.round(w * 22);
      if (!last && count > 0) {
        const r2 = rng(seed + 1 + k);
        grains(s, r2, { start: at + 0.16 + 0.04 * r2(), seconds: 0.06 + 0.16 * w, count, hz: 700 + 600 * r2(), q: 2.2, gain: 2.5, grain: 0.003, shape: "front" });
      }
    }
    return s;
  },
});
