import { Biquad, buffer, envelope, grains, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Per vessel: the body's thump (falling sine from hz), the splash band and the knock of the dasher on the lid.
const GEFAESS = {
  crock: { hz: 95, splash: 700, knock: 620 },
  barrel: { hz: 70, splash: 520, knock: 420 },
  jar: { hz: 170, splash: 1300, knock: 1100 },
} as const;
const TAIL = 0.65;

export const butterChurn = defineSound({
  id: "butter-churn", category: "effects",
  title: { de: "Butterfass", en: "Butter churn" },
  description: {
    de: "Ein Stößel stampft im Butterfass: bei jedem Stoß nach unten ein dumpfer Schlag mit Schwappen der Sahne, beim Hochziehen ein leises Schlürfen und manchmal ein Klopfen des Stiels am Deckel. Für Bauernhöfe, Molkereien, Küchen und Handwerksmenüs.",
    en: "A dasher plunging in a butter churn: each down stroke a dull thump with a slosh of cream, each pull up a soft slurp and now and then the handle knocking the lid. For farms, dairies, kitchens and crafting menus.",
  },
  params: {
    strokes: { type: "integer", min: 2, max: 6, default: 4, label: { de: "Stöße", en: "Strokes" },
      describe: { de: "Wie oft der Stößel nach unten stößt: 2 ein kurzer Griff, 4 üblich, 6 langes Buttern.", en: "How many times the dasher plunges: 2 a short go, 4 usual, 6 a long spell of churning." } },
    tempo: { type: "number", min: 0.3, max: 0.6, step: 0.05, default: 0.45, unit: "s", label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Zeit von einem Stoß zum nächsten: 0,3 s schnell und eilig, 0,45 s gleichmäßig, 0,6 s langsam und schwer.", en: "Time from one stroke to the next: 0.3 s quick and hurried, 0.45 s steady, 0.6 s slow and heavy." } },
    thickness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Wie weit die Butter ist: 0 flüssige Sahne mit langem hellem Schwappen, 0,3 Sahne beim Schlagen, 1 fertige Butter in Buttermilch (kurze dumpfe Plumpser mit klebrigem Schmatzen).", en: "How far the butter has come: 0 thin cream with a long bright slosh, 0.3 cream being whipped, 1 butter formed in buttermilk (short dull plops with a sticky squelch)." } },
    vessel: { type: "choice", options: ["crock", "barrel", "jar"], default: "crock", label: { de: "Gefäß", en: "Vessel" },
      labels: { crock: { de: "Steinguttopf", en: "Crock" }, barrel: { de: "Holzfass", en: "Barrel" }, jar: { de: "Glas", en: "Jar" } },
      describe: { de: "Das Butterfass: Steinguttopf mit Schlag um 95 Hz und Schwappen um 700 Hz, hohes Holzfass tiefer (70 Hz, 520 Hz), kleines Glas heller (170 Hz, 1300 Hz).", en: "The churn: stoneware crock with a thump near 95 Hz and a slosh near 700 Hz, tall wooden barrel lower (70 Hz, 520 Hz), small glass jar brighter (170 Hz, 1300 Hz)." } },
    knock: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Klopfen", en: "Knock" },
      describe: { de: "Wahrscheinlichkeit, dass der Stiel beim Hochziehen an den Deckel klopft: 0 nie, 0,4 manchmal, 1 bei jedem Stoß.", en: "Chance that the handle knocks the lid on the pull up: 0 never, 0.4 sometimes, 1 every stroke." } },
  },
  presets: {
    cream: { label: { de: "Frische Sahne", en: "Fresh cream" }, values: { thickness: 0.05 } },
    "butter-coming": { label: { de: "Butter kommt", en: "Butter coming" }, values: { thickness: 0.85, tempo: 0.55, knock: 0.2 } },
    "farmhouse-barrel": { label: { de: "Holzfass auf dem Hof", en: "Farmhouse barrel" }, values: { vessel: "barrel", strokes: 5, tempo: 0.5, knock: 0.6 } },
    "kitchen-jar": { label: { de: "Glas in der Küche", en: "Kitchen jar" }, values: { vessel: "jar", strokes: 6, tempo: 0.3, knock: 0 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), g = GEFAESS[p.vessel as keyof typeof GEFAESS] ?? GEFAESS.crock, th = p.thickness;
    // The spacing shrinks so that all strokes and the last tail fit in 2.4 s.
    const tempo = Math.min(p.tempo, (2.4 - TAIL) / (p.strokes - 1));
    const s = buffer((p.strokes - 1) * tempo + TAIL), n = s.length;
    for (let k = 0; k < p.strokes; k++) {
      const at = (k + (k > 0 ? (r() - 0.5) * 0.06 : 0)) * tempo + 0.005, start = Math.round(at * RATE), level = 0.8 + 0.2 * r();

      // 1. Down stroke: the dasher hits the cream, a falling sine in the body, 40–60 ms.
      const body = new Osc("sine", r()), f = g.hz * (0.95 + 0.1 * r()), dt = 0.04 + 0.02 * th;
      for (let i = 0; i < 0.25 * RATE && start + i < n; i++) {
        const t = i / RATE;
        s[start + i] += body.next(f * (1 + 0.5 * Math.exp(-t / 0.015))) * envelope(t, 0.003, dt) * 0.6 * level;
      }

      // 2. Slosh: band-passed noise swelling 15 ms and dying away; thin cream is longer, brighter and louder.
      const fc = g.splash * (1.25 - 0.6 * th) * (0.9 + 0.2 * r()), len = 0.2 - 0.13 * th;
      const bp = new Biquad("bandpass", fc, 1.2), lp = new Biquad("lowpass", fc * 2.2, 0.7);
      for (let i = 0; i < (len * 2.5) * RATE && start + i < n; i++) {
        const t = i / RATE, e = envelope(t, 0.015, len / 2.5);
        bp.set(fc * (1 - 0.25 * Math.min(1, t / len)), 1.2);
        s[start + i] += lp.run(bp.run(white(r))) * e * (6 - 3 * th) * level;
      }

      // 3. Squelch: tiny grains after the plunge, more and lower once butter forms.
      const count = Math.round(4 + th * 14 + r() * 4);
      grains(s, r, { start: at + 0.02, seconds: 0.06 + 0.1 * th, count, hz: g.splash * (1.6 - 0.8 * th), q: 3, gain: 0.6 + 0.6 * th, grain: 0.004, shape: "front" });

      // 4. Pull up at half a stroke: a soft slurp, a noise swell with the band rising, louder when thick.
      const up = Math.round((at + tempo * 0.5) * RATE), ul = Math.min(0.12, tempo * 0.35), bu = new Biquad("bandpass", fc, 2);
      for (let i = 0; i < ul * RATE && up + i < n; i++) {
        const t = i / RATE, x = t / ul;
        bu.set(fc * (0.7 + 0.6 * x), 2);
        s[up + i] += bu.run(white(r)) * Math.sin(Math.PI * x) * (0.6 + 0.8 * th) * level;
      }
    }

    // 5. Knocks from their own stream: the handle taps the lid hole at the top of a pull, two partials of wood, 25 ms.
    const rk = rng(seed + 1);
    for (let k = 0; k < p.strokes; k++) {
      const hit = rk() < p.knock, wo = 0.8 + 0.1 * rk(), detune = 0.95 + 0.1 * rk();
      if (!hit) continue;
      const at = Math.round((k + wo) * tempo * RATE), a = new Osc("sine"), b = new Osc("sine"), fk = g.knock * detune;
      for (let i = 0; i < 0.12 * RATE && at + i < n; i++) {
        const e = envelope(i / RATE, 0.001, 0.025);
        s[at + i] += (a.next(fk) + 0.6 * b.next(fk * 2.9)) * e * 0.5;
      }
    }
    return s;
  },
});
