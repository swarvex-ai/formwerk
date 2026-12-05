import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// What the chisel strikes: the band of the crunch, its sharpness, and how long the chips rattle after each blow
const GROUND = {
  concrete: { hz: 2400, q: 1.2, crunch: 0.006, chips: 3 },
  asphalt: { hz: 1100, q: 0.9, crunch: 0.009, chips: 1 },
  rock: { hz: 3200, q: 2.5, crunch: 0.004, chips: 5 },
} as const;

export const jackhammer = defineSound({
  id: "jackhammer", category: "effects",
  title: { de: "Presslufthammer", en: "Jackhammer" },
  description: {
    de: "Ein Presslufthammer bricht den Boden auf: ein schnelles, hartes Rattern aus Schlägen auf Beton, Asphalt oder Fels, mit zischender Abluft, und am Ende ein Luftstoß, wenn der Arbeiter loslässt.",
    en: "A jackhammer breaking the ground: a fast, hard rattle of blows on concrete, asphalt or rock, with hissing exhaust air, and a puff of air at the end when the worker lets go.",
  },
  params: {
    length: { type: "number", min: 0.6, max: 2, step: 0.1, default: 1.3, unit: "s", label: { de: "Dauer", en: "Length" },
      describe: { de: "Wie lange gehämmert wird, ohne den Luftstoß am Ende: 0,6 s ein kurzer Stoß, 1,3 s üblich, 2 s ein langer Durchgang.", en: "How long it hammers, without the puff at the end: 0.6 s a short burst, 1.3 s usual, 2 s a long run." } },
    rate: { type: "number", min: 15, max: 30, step: 1, default: 22, unit: "Hz", label: { de: "Schläge pro Sekunde", en: "Blows per second" },
      describe: { de: "Wie schnell der Hammer schlägt: 15 ein schwerer Aufbruchhammer, 22 üblich, 30 ein leichter Meißelhammer.", en: "How fast the hammer strikes: 15 a heavy breaker, 22 usual, 30 a light chipping hammer." } },
    body: { type: "number", min: 60, max: 160, step: 5, default: 95, unit: "Hz", label: { de: "Wucht", en: "Weight" },
      describe: { de: "Ton des dumpfen Stoßes in jedem Schlag: 60 Hz ein schwerer 30-kg-Hammer, 95 Hz üblich, 160 Hz ein leichter Hammer.", en: "Tone of the dull thud in every blow: 60 Hz a heavy 30 kg breaker, 95 Hz usual, 160 Hz a light hammer." } },
    ground: { type: "choice", options: ["concrete", "asphalt", "rock"], default: "concrete", label: { de: "Boden", en: "Ground" },
      labels: { concrete: { de: "Beton", en: "Concrete" }, asphalt: { de: "Asphalt", en: "Asphalt" }, rock: { de: "Fels", en: "Rock" } },
      describe: { de: "Was der Meißel trifft: Beton knirscht hell mit Splittern, Asphalt klingt dumpfer und weicher, Fels klirrt scharf und hart.", en: "What the chisel strikes: concrete crunches brightly with chips, asphalt sounds duller and softer, rock rings sharp and hard." } },
    air: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Abluft", en: "Exhaust" },
      describe: { de: "Wie laut die Druckluft zischt, zwischen den Schlägen und im Luftstoß am Ende: 0 ein Elektrohammer ohne Zischen, 0,5 üblich, 1 kräftig.", en: "How loud the compressed air hisses, between the blows and in the puff at the end: 0 an electric hammer with no hiss, 0.5 usual, 1 strong." } },
  },
  presets: {
    "road-works": { label: { de: "Straßenbau", en: "Road works" }, values: { ground: "asphalt", rate: 20 } },
    breaker: { label: { de: "Aufbruchhammer", en: "Breaker" }, values: { length: 1.8, rate: 16, body: 65, ground: "concrete", air: 0.7 } },
    chipping: { label: { de: "Meißelhammer", en: "Chipping hammer" }, values: { length: 0.8, rate: 28, body: 150, ground: "rock", air: 0.3 } },
    electric: { label: { de: "Elektrohammer", en: "Electric" }, values: { rate: 24, air: 0 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), g = GROUND[p.ground as keyof typeof GROUND], step = 1 / p.rate;
    // The hammering, then 0.4 s for the puff of air (0.15 s without air) while the last blow dies away
    const s = buffer(p.length + (p.air > 0 ? 0.4 : 0.15));
    // The blows: the first three come in softer while the piston gets going
    const times: number[] = [];
    for (let t = 0.005; t < p.length; t += step * (0.97 + r() * 0.06)) times.push(t);
    const crunch = new Float32Array(s.length);
    for (const [k, at0] of times.entries()) {
      const at = Math.round(at0 * RATE), loud = Math.min(1, 0.45 + k * 0.2) * (0.85 + 0.15 * r());
      // The steel: a thud that drops in pitch, and a short metallic ring of the chisel
      const thud = new Osc("sine", 0), ring = new Osc("sine", r()), ring2 = new Osc("sine", r());
      const fRing = 1450 * (0.98 + r() * 0.04);
      for (let i = 0; i < 0.12 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += thud.next(p.body * (1 + 0.6 * Math.exp(-t / 0.008))) * envelope(t, 0.0008, 0.022) * 0.9 * loud;
        s[at + i] += (ring.next(fRing) * 0.18 + ring2.next(fRing * 2.63) * 0.1) * envelope(t, 0.0003, 0.012) * loud;
      }
      // The ground: a burst of noise, and a few chips rattling after it
      const n = Math.round(g.crunch * 6 * RATE);
      for (let i = 0; i < n && at + i < s.length; i++) crunch[at + i] += white(r) * envelope(i / RATE, 0.0003, g.crunch) * loud;
      for (let c = 0; c < g.chips; c++) {
        const ct = at + Math.round((0.008 + r() * step * 0.8) * RATE), m = Math.round((0.0006 + r() * 0.001) * RATE), a = 0.25 + 0.35 * r();
        for (let j = 0; j < m * 3 && ct + j < s.length; j++) crunch[ct + j] += white(r) * a * Math.exp(-j / m) * loud;
      }
    }
    const bp = new Biquad("bandpass", g.hz, g.q);
    for (let i = 0; i < s.length; i++) s[i] += bp.run(crunch[i]) * 1.4;
    // The exhaust: hiss that puffs out after every blow, then one longer puff when the trigger is let go
    const hp = new Biquad("highpass", 2500, 0.7), soft = new LowPass(), rumble = new LowPass(), end = p.length;
    let last = 0;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE;
      while (last + 1 < times.length && times[last + 1] <= t) last++;
      const since = t - times[last];
      const running = t < end ? Math.min(1, t / 0.05) : 0;
      const puff = since >= 0 && t < end ? 0.35 + 0.65 * Math.exp(-since / (step * 0.35)) : 0;
      const release = t >= end ? envelope(t - end, 0.01, 0.07) : 0;
      const noise = white(r);
      s[i] += hp.run(noise) * p.air * (running * puff * 0.22 + release * 1.1);
      // A low rumble of the machine under it all
      s[i] += rumble.run(soft.run(noise, 400), 160) * running * 1.2;
    }
    // The tail falls silent on its own: a raised cosine over the last 20 ms
    const ende = Math.round(0.02 * RATE);
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
