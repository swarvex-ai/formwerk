import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The modes of a rod clamped at one end, as ratios of the tone heard (the second mode is the pitch): 1 : 6.27 : 17.55 : 34.39.
const GONG = [
  { k: 0.16, amp: 0.25 }, { k: 1, amp: 1 }, { k: 2.8, amp: 0.45 }, { k: 5.49, amp: 0.2 },
];
/** The longest the sound gets (the impact category budget). */
const MAX = 4;
/** Seconds between two strokes. */
const ABSTAND = 1.1;
/** How long the strike train whirrs before each stroke. */
const SURREN = 0.25;

export const clockStrike = defineSound({
  id: "clock-strike", category: "impact",
  title: { de: "Uhrschlag", en: "Clock strike" },
  description: {
    de: "Eine Uhr schlägt die Stunde auf einem aufgerollten Stahlgong: vor jedem Schlag surrt kurz das Uhrwerk, dann trifft der Hammer auf den Gong, der metallisch nachschwingt und leicht schwebt. Eine Standuhr, eine Kaminuhr oder eine Reiseuhr.",
    en: "A clock strikes the hour on a coiled steel gong: before each stroke the strike train whirrs briefly, then the hammer hits the gong, which rings on with a metallic, slightly beating tone. A longcase, a mantel or a carriage clock.",
  },
  params: {
    pitch: { type: "number", min: 150, max: 700, step: 1, default: 300, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Der Ton, den man hört: 220 Hz eine Standuhr, 420 Hz eine Kaminuhr, 650 Hz eine kleine Reiseuhr.", en: "The tone you hear: 220 Hz a longcase clock, 420 Hz a mantel clock, 650 Hz a small carriage clock." } },
    strikes: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Schläge", en: "Strikes" },
      describe: { de: "Wie viele Schläge die Uhr schlägt: 1 für ein Uhr oder die halbe Stunde, 3 für drei Uhr.", en: "How many strokes the clock strikes: 1 for one o'clock or the half hour, 3 for three o'clock." } },
    ring: { type: "number", min: 0.8, max: 3.5, step: 0.05, default: 2.5, unit: "s", label: { de: "Nachklang", en: "Ring" },
      describe: { de: "Wie lange ein Schlag nachklingt (bis 60 dB leiser): 1 s eine kleine Uhr, 3,5 s eine Standuhr.", en: "How long each stroke rings (to 60 dB down): 1 s a small clock, 3.5 s a longcase clock." } },
    whirr: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Surren", en: "Whirr" },
      describe: { de: "Wie laut das Uhrwerk vor jedem Schlag surrt: 0 gar nicht.", en: "How loud the strike train whirrs before each stroke: 0 none." } },
    hammer: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Hammer", en: "Hammer" },
      describe: { de: "Wie hart der Hammer ist: 0 ein lederner Hammer (weich und dumpf), 1 blanker Stahl (heller Klick, laute Obertöne).", en: "How hard the hammer is: 0 a leather-faced hammer (soft and dark), 1 bare steel (bright click, loud upper partials)." } },
  },
  presets: {
    longcase: { label: { de: "Standuhr", en: "Longcase clock" }, values: { pitch: 220, ring: 3.5, strikes: 1, hammer: 0.3 } },
    mantel: { label: { de: "Kaminuhr", en: "Mantel clock" }, values: { pitch: 420, ring: 1.8, strikes: 2, hammer: 0.6 } },
    carriage: { label: { de: "Reiseuhr", en: "Carriage clock" }, values: { pitch: 650, ring: 1, strikes: 3, whirr: 0.3, hammer: 0.8 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const t0 = p.whirr > 0 ? SURREN + 0.05 : 0.02;
    const zeit = Array.from({ length: p.strikes }, (_, i) => t0 + i * ABSTAND);
    const letzte = zeit[zeit.length - 1];
    const laenge = Math.min(MAX, letzte + p.ring + 0.06), s = buffer(laenge);
    // The strike train: the fly fan whirrs in the 0.25 s before each stroke, band-passed around 900 Hz with a 45 Hz flutter
    if (p.whirr > 0) {
      const fade = 0.03;
      for (const at of zeit) {
        const bp = new Biquad("bandpass", 900, 2);
        const von = Math.max(0, at - SURREN);
        for (let i = Math.round(von * RATE), ende = Math.round(at * RATE); i < ende && i < s.length; i++) {
          const t = i / RATE, rel = t - von;
          let env = 1;
          if (rel < fade) env = rel / fade;
          else if (rel > SURREN - fade) env = (SURREN - rel) / fade;
          const flutter = 0.6 + 0.4 * Math.sin(2 * Math.PI * 45 * t);
          s[i] += bp.run(white(r)) * flutter * env * (0.5 * p.whirr);
        }
      }
    }
    // Each stroke: the gong's partials and the hammer click, new objects per stroke and partial
    for (const at of zeit) {
      const start = Math.round(at * RATE);
      const detune = 1 + (r() * 2 - 1) * 0.004;
      for (const { k, amp } of GONG) {
        const f = p.pitch * k * detune;
        if (f < 40 || f > 15000) continue;
        const tau = p.ring / Math.sqrt(Math.max(k, 0.5)) / 6.9;
        const a = amp * (k > 1 ? 0.3 + 1.2 * p.hammer : 1) * 0.45;
        const dauer = Math.min(s.length - start, 8 * tau * RATE);
        for (const b of [1, 1.002 + r() * 0.003]) {
          const o = new Osc("sine", r());
          for (let i = 0; i < dauer; i++) s[start + i] += o.next(f * b) * envelope(i / RATE, 0.001, tau) * (a / 2);
        }
      }
      const klick = 0.002 + 0.002 * p.hammer;
      const hp = new Biquad("bandpass", 1500 + 3000 * p.hammer, 1.5);
      for (let i = 0; i < klick * 6 * RATE && start + i < s.length; i++) {
        s[start + i] += hp.run(white(r)) * envelope(i / RATE, 0.0003, klick) * (0.4 + 1.2 * p.hammer);
      }
    }
    // Only where the budget cuts the last ring is the gong damped; every ring that fits runs to its own end
    const von = laenge < letzte + p.ring + 0.05 ? Math.max(letzte + 0.05, laenge - 0.3) : Infinity, bis = laenge - 0.012;
    for (let i = Math.round(von * RATE); i < s.length; i++) {
      const x = (i / RATE - von) / (bis - von);
      s[i] *= x >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * x);
    }
    return s;
  },
});
