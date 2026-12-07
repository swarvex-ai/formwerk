import { Biquad, buffer, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Speed of sound in m/s: the pitch drops as the aircraft passes (Doppler)
const SCHALL = 343;

export const flyover = defineSound({
  id: "flyover", category: "ambience",
  title: { de: "Überflug", en: "Flyover" },
  description: {
    de: "Ein Flugzeug fliegt über einen hinweg: es kommt aus der Ferne näher, wird laut, der Ton fällt beim Vorbeiflug ab, und es entfernt sich mit tiefem Rauschen. Ein Düsenflugzeug mit pfeifenden Triebwerken oder ein Propellerflugzeug mit brummendem Propeller. Für Flughäfen, Reisen, Städte und Landschaften.",
    en: "An aircraft passing overhead: it comes closer from far away, grows loud, its pitch drops as it passes and it leaves with a low roar. A jet with whining engines or a propeller plane with a droning propeller. For airports, travel, cities and landscapes.",
  },
  params: {
    kind: { type: "choice", options: ["jet", "propeller"], default: "jet", label: { de: "Antrieb", en: "Kind" },
      labels: { jet: { de: "Düse", en: "Jet" }, propeller: { de: "Propeller", en: "Propeller" } },
      describe: { de: "Was fliegt: Düse (ein Verkehrsflugzeug, Pfeifen der Triebwerke und Rauschen), Propeller (ein kleines Flugzeug, ein brummender Propeller um 80 Hz).", en: "What flies: jet (an airliner, whining engines and a roar), propeller (a small plane, a propeller droning around 80 Hz)." } },
    height: { type: "number", min: 60, max: 1500, step: 10, default: 300, unit: "m", label: { de: "Flughöhe", en: "Height" },
      describe: { de: "Wie hoch es über einen hinwegfliegt: 60 m tief am Ende der Landebahn (laut und plötzlich), 300 m im Anflug, 1500 m hoch, dumpf und gleichmäßig.", en: "How high it passes over you: 60 m low at the end of the runway (loud and sudden), 300 m on approach, 1500 m high, dull and even." } },
    speed: { type: "number", min: 40, max: 150, step: 5, default: 80, unit: "m/s", label: { de: "Geschwindigkeit", en: "Speed" },
      describe: { de: "Wie schnell es fliegt: 40 m/s ein kleines Flugzeug, 80 m/s ein Verkehrsflugzeug im Anflug, 150 m/s ein schneller Tiefflug (der Ton fällt stärker ab).", en: "How fast it flies: 40 m/s a small plane, 80 m/s an airliner on approach, 150 m/s a fast low pass (the pitch drops further)." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß das Flugzeug ist: 0 klein und hell (Pfeifen um 2600 Hz), 0,6 ein Verkehrsflugzeug, 1 ein schweres Großraumflugzeug (tiefer und dröhnender).", en: "How large the aircraft is: 0 small and bright (whine around 2600 Hz), 0.6 an airliner, 1 a heavy wide-body (lower and more booming)." } },
    length: { type: "number", min: 4, max: 12, step: 0.5, default: 8, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange man es hört: 4 s ein kurzer Vorbeiflug, 8 s üblich, 12 s ein langes An- und Abschwellen. Es ist nach etwa 45 % der Länge über einem.", en: "How long you hear it: 4 s a short pass, 8 s usual, 12 s a long swell and fade. It is overhead after about 45 % of the length." } },
  },
  presets: {
    airliner: { label: { de: "Verkehrsflugzeug", en: "Airliner" }, values: { kind: "jet", height: 250, speed: 75, size: 0.8, length: 10 } },
    runway: { label: { de: "Landebahn", en: "Runway" }, values: { kind: "jet", height: 60, speed: 70, size: 0.9, length: 6 } },
    "light-plane": { label: { de: "Sportflugzeug", en: "Light plane" }, values: { kind: "propeller", height: 150, speed: 50, size: 0.3, length: 8 } },
    cruising: { label: { de: "Reiseflughöhe", en: "Cruising" }, values: { kind: "jet", height: 1500, speed: 120, size: 0.7, length: 12 } },
  },
  loop: false, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), s = buffer(p.length), h = p.height, mitte = 0.45 * p.length, duese = p.kind === "jet";
    const rauschen = new Biquad("lowpass", 1000, 0.7), tief = new LowPass(), brumm = new LowPass(), dunkel = new LowPass(), hp = new Biquad("highpass", 35, 0.7);
    const pfeife = new Osc("sine", r()), pfeife2 = new Osc("sine", r()), blatt = new Osc("saw", r()), motor = new Osc("saw", r());
    const zittern = smooth(r, p.length, 0.08);
    const fw = 2600 - 1300 * p.size, fb = 95 - 40 * p.size;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, x = p.speed * (t - mitte), d = Math.hypot(h, x);
      // Nearer is louder; the air takes the highs away with distance; approaching it sounds higher, leaving lower
      const nah = (h / d) ** 1.6, luft = (h / d) ** 1.5 * Math.min(1, 300 / h) ** 0.5, doppler = SCHALL / (SCHALL + (p.speed * x) / d);
      // It comes out of the distance and goes back into it
      const rein = Math.min(1, t / (0.3 * p.length)), raus = Math.min(1, (p.length - t) / (0.35 * p.length));
      const rand = Math.sin((Math.PI / 2) * rein) ** 2 * Math.sin((Math.PI / 2) * raus) ** 2;
      // The roar of the exhaust is strongest behind the aircraft
      const hinten = 0.6 + 0.4 * Math.tanh(x / h);
      let y: number;
      if (duese) {
        const grenze = (500 + 2500 * (1 - p.size)) * luft + 150;
        rauschen.set(grenze, 0.7);
        const roar = dunkel.run(rauschen.run(white(r)), grenze) * 1.6 * (0.8 + 0.4 * zittern(t)) * hinten;
        const whine = (pfeife.next(fw * doppler) + 0.5 * pfeife2.next(1.52 * fw * doppler)) * 0.05 * luft * (1.4 - hinten);
        y = roar + whine + tief.run(white(r), 110) * 2.2 * hinten;
      } else {
        const grenze = (400 + 1200 * (1 - p.size)) * luft + 120;
        rauschen.set(grenze, 0.7);
        const buzz = brumm.run(blatt.next(fb * doppler) + 0.4 * motor.next(0.5 * fb * doppler), 300 + 1500 * luft) * 0.9;
        y = buzz + dunkel.run(rauschen.run(white(r)), grenze) * 0.5 * (0.7 + 0.6 * zittern(t)) + tief.run(white(r), 90) * 0.8 * hinten;
      }
      s[i] = hp.run(y) * nah * rand;
    }
    return s;
  },
});
