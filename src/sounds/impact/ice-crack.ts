import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const iceCrack = defineSound({
  id: "ice-crack", category: "impact",
  title: { de: "Eis knackt", en: "Ice crack" },
  description: {
    de: "Eis bekommt Risse: vom Knistern eines Eiswürfels im Glas über dünnes Eis, das unter dem Fuß splittert, bis zum zugefrorenen See, dessen Risse mit einem fallenden „Piu“ singen.",
    en: "Ice cracks: from an ice cube crackling in a glass over thin ice splintering under a foot to a frozen lake whose cracks sing with a falling \"pew\".",
  },
  params: {
    cracks: { type: "number", min: 1, max: 6, step: 1, default: 3, label: { de: "Risse", en: "Cracks" },
      describe: { de: "Wie viele scharfe Knackse kommen: 1 ein einzelner Riss, 3 üblich, 6 eine Fläche, die nach und nach bricht.", en: "How many sharp cracks there are: 1 a single crack, 3 usual, 6 a sheet breaking bit by bit." } },
    spread: { type: "number", min: 0.2, max: 2.5, step: 0.1, default: 1, unit: "s", label: { de: "Dauer", en: "Spread" },
      describe: { de: "Über wie viel Zeit sich die Risse verteilen: 0,2 s ein kurzer Bruch, 1 s üblich, 2,5 s ein See, der lange arbeitet.", en: "Over how much time the cracks spread: 0.2 s a short break, 1 s usual, 2.5 s a lake that keeps working." } },
    pitch: { type: "number", min: 400, max: 4000, step: 50, default: 1500, unit: "Hz", label: { de: "Helligkeit", en: "Brightness" },
      describe: { de: "Ton des Knacks: 400 Hz dickes Eis, dumpf, 1500 Hz eine Eisdecke, 4000 Hz ein kleiner Eiswürfel.", en: "Tone of the crack: 400 Hz thick ice, dull, 1500 Hz an ice sheet, 4000 Hz a small ice cube." } },
    sing: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Singen", en: "Singing" },
      describe: { de: "Das fallende „Piu“, mit dem ein Riss durch eine große Eisfläche läuft: 0 keins (Pfütze, Eiswürfel), 0,4 leise, 1 ein laut singender See.", en: "The falling \"pew\" of a crack running through a large sheet of ice: 0 none (puddle, ice cube), 0.4 soft, 1 a loudly singing lake." } },
    splinter: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Feines Knistern kleiner Risse nach jedem Knacks: 0 keins, 0,5 üblich, 1 ein dichtes Splittern wie dünnes Eis unter dem Fuß.", en: "Fine crackle of small fractures after every crack: 0 none, 0.5 usual, 1 dense splintering like thin ice under a foot." } },
  },
  presets: {
    "thin-ice": { label: { de: "Dünnes Eis", en: "Thin ice" }, values: { cracks: 4, spread: 0.5, pitch: 2200, sing: 0, splinter: 0.9 } },
    lake: { label: { de: "Zugefrorener See", en: "Frozen lake" }, values: { cracks: 3, spread: 2.2, pitch: 700, sing: 1, splinter: 0.2 } },
    "ice-cube": { label: { de: "Eiswürfel", en: "Ice cube" }, values: { cracks: 5, spread: 1.2, pitch: 3800, sing: 0, splinter: 0.6 } },
  },
  loop: false, maxSeconds: 3.5,
  build(p, seed) {
    const r = rng(seed);
    // The cracks: the first at the start, the others spread out, most of them early
    const times = [0.005];
    for (let k = 1; k < p.cracks; k++) { const u = r(); times.push(0.005 + (0.1 + 0.9 * u * Math.sqrt(u)) * p.spread); }
    // The song of a crack lasts up to 0.6 s on a big sheet, so the sound ends that long after the last crack
    const song = 0.15 + p.sing * 0.45;
    const s = buffer(Math.max(...times) + (p.sing > 0 ? song * 1.6 : 0.3));
    for (const [k, t0] of times.entries()) {
      const at = Math.round(t0 * RATE), loud = (k === 0 ? 1 : 0.55 + 0.4 * r());
      // The snap: a hard click of noise, and the short ring of the ice at its pitch
      const hp = new Biquad("highpass", p.pitch * 0.8, 0.7), ring = new Osc("sine", r()), fRing = p.pitch * (0.9 + r() * 0.2);
      for (let i = 0; i < 0.06 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += hp.run(white(r)) * envelope(t, 0.0002, 0.0025) * 1.6 * loud;
        s[at + i] += ring.next(fRing) * envelope(t, 0.0004, 0.01) * 0.35 * loud;
      }
      // The song: a sine that falls fast from high to low, as the high waves outrun the low ones through the sheet
      if (p.sing > 0) {
        const chirp = new Osc("sine", 0), hi = 2500 + r() * 1500, lo = 120 + r() * 120, d = song * (0.7 + 0.3 * r());
        const boom = new LowPass(), body = new Osc("sine", r());
        for (let i = 0; i < d * 1.6 * RATE && at + i < s.length; i++) {
          const t = i / RATE, f = lo + (hi - lo) * Math.exp(-t / (d * 0.35));
          s[at + i] += chirp.next(f) * envelope(t, 0.003, d * 0.3) * 0.5 * p.sing * loud;
          // A low boom of the whole sheet under it
          s[at + i] += (body.next(55 + lo * 0.2) * 0.6 + boom.run(white(r), 150) * 2) * envelope(t, 0.006, d * 0.35) * 0.4 * p.sing * loud;
        }
      }
      // The crackle: fine fractures running on from the crack
      if (p.splinter > 0) grains(s, r, { start: t0 + 0.002, seconds: 0.05 + p.splinter * 0.2, count: Math.round(4 + p.splinter * 40), hz: p.pitch * 1.8, q: 1.1, gain: 0.5 * loud, grain: 0.0005, shape: "front" });
    }
    // The tail falls silent on its own: a raised cosine over the last 20 ms
    const ende = Math.round(0.02 * RATE);
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
