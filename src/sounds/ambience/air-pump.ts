import { Biquad, buffer, envelope, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const airPump = defineSound({
  id: "air-pump", category: "ambience",
  title: { de: "Aquarienpumpe", en: "Air pump" },
  description: {
    de: "Eine Luftpumpe am Aquarium als nahtlose Schleife: das Summen der schwingenden Membran, das leise Pusten der Luft durch die Ventile und ein Strom kleiner Blasen, die im Becken aufsteigen und an der Oberfläche platzen.",
    en: "An aquarium air pump as a seamless loop: the hum of the vibrating membrane, the soft puff of air through the valves and a stream of small bubbles that rise in the tank and pop at the surface.",
  },
  params: {
    pitch: { type: "number", min: 40, max: 130, step: 1, default: 50, unit: "Hz", label: { de: "Grundton", en: "Pitch" },
      describe: { de: "Wie schnell die Membran schwingt: 50 oder 60 Hz wie das Stromnetz, 100 oder 120 Hz bei Pumpen mit zwei Hüben je Netzschwingung.", en: "How fast the membrane vibrates: 50 or 60 Hz like the mains, 100 or 120 Hz for pumps with two strokes per mains cycle." } },
    hum: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Summen", en: "Hum" },
      describe: { de: "Wie laut die Pumpe selbst ist: 0 kaum zu hören (gedämmt oder im Schrank), 0,4 eine übliche Pumpe neben dem Becken, 1 eine billige Pumpe, die auf dem Regal schnarrt.", en: "How loud the pump itself is: 0 barely heard (damped or in a cabinet), 0.4 a usual pump next to the tank, 1 a cheap pump rattling on the shelf." } },
    flow: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Luftmenge", en: "Flow" },
      describe: { de: "Wie viel Luft ins Wasser strömt: 0 ein paar Blasen in der Sekunde, 0,5 ein ruhiger Strom, 1 ein dichtes Sprudeln.", en: "How much air flows into the water: 0 a few bubbles a second, 0.5 a steady stream, 1 a dense fizz." } },
    bubble: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Blasengröße", en: "Bubble size" },
      describe: { de: "Größe der Blasen: 0 ein feiner Ausströmerstein (viele winzige, hohe Blasen), 1 ein offener Schlauch (wenige große, tiefe Blubber).", en: "Size of the bubbles: 0 a fine air stone (many tiny high bubbles), 1 an open tube (few big, deep blobs)." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist kurz, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is short, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    aquarium: { label: { de: "Aquarium", en: "Aquarium" }, values: { pitch: 50, hum: 0.4, flow: 0.5, bubble: 0.3 } },
    "nano-tank": { label: { de: "Kleines Becken", en: "Nano tank" }, values: { pitch: 100, hum: 0.15, flow: 0.25, bubble: 0.1 } },
    "old-pump": { label: { de: "Alte Pumpe", en: "Old pump" }, values: { pitch: 50, hum: 1, flow: 0.7, bubble: 0.6 } },
    "bubble-tube": { label: { de: "Sprudelschlauch", en: "Bubble tube" }, values: { pitch: 60, hum: 0.25, flow: 0.3, bubble: 1 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), L = p.seconds, laenge = L + LOOP_TAIL, s = buffer(laenge), n = s.length;
    // Every tone completes whole cycles in the loop, so it folds onto itself without a beat at the seam
    const ganz = (hz: number) => Math.max(1, Math.round(hz * L)) / L;
    const f = ganz(p.pitch);

    // The bubbles: short sines whose pitch rises as they pop; small ones come often and high, big ones rarely and low
    const blasen = buffer(laenge), proSekunde = (3 + 30 * p.flow) * (1.6 - 1.1 * p.bubble);
    const abstand = 1 / proSekunde;
    for (let t0 = 0.02 + r() * abstand; t0 < laenge - 0.1; t0 += abstand * (0.4 + 1.2 * r())) {
      // Never right at the loop's seam (the end of the loop runs on into its start there)
      if (Math.abs(t0 - L) < 0.06) continue;
      const at = Math.round(t0 * RATE), f0 = (1900 - 1450 * p.bubble) * (0.75 + 0.5 * r()), f1 = f0 * (1.4 + 0.5 * r());
      const dauer = 0.01 + 0.035 * p.bubble + 0.015 * r(), laut = (0.35 + 0.65 * r()) * (0.6 + 0.6 * p.bubble), o = new Osc("sine");
      for (let i = 0, m = Math.round(dauer * 3 * RATE); i < m && at + i < n; i++) {
        const t = i / RATE;
        blasen[at + i] += o.next(f0 + (f1 - f0) * Math.min(1, t / dauer)) * envelope(t, 0.001, dauer * 0.5) * laut;
      }
    }

    // The pump: the membrane's hum with a few overtones, rasping when loud; the air puffs through the valves once per stroke
    const obertoene = Array.from({ length: 8 }, (_, k) => [k + 2, r()] as const);
    const ventil = new Biquad("bandpass", 700, 0.9), weich = new Biquad("lowpass", 1800, 0.7), wasser = new Biquad("bandpass", 3200, 0.6);
    const flackern = smooth(r, laenge, 0.5);
    for (let i = 0; i < n; i++) {
      const t = i / RATE, w = 2 * Math.PI * t;
      let ton = Math.sin(w * f);
      for (const [k, a] of obertoene) if (f * k < 3000) ton += Math.sin(w * f * k + a * 6) * (0.2 + 0.8 * p.hum) * (0.8 / k) * (0.5 + a);
      ton = weich.run(Math.tanh(ton * (1 + 2 * p.hum)));
      const puff = ventil.run(white(r)) * Math.pow(Math.abs(Math.sin(w * f * 0.5)), 4);
      // The surface: a faint, flickering fizz where the stream breaks through, stronger with more air
      const fizz = wasser.run(white(r)) * 0.12 * p.flow * (0.6 + 0.8 * flackern(t));
      s[i] = (0.05 + 0.35 * p.hum) * (ton * 0.8 + puff * 0.9) + blasen[i] * 0.5 + fizz;
    }
    return s;
  },
});
