import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const keyCutting = defineSound({
  id: "key-cutting", category: "effects",
  title: { de: "Schlüssel nachmachen", en: "Key cutting" },
  description: {
    de: "Ein Schlüssel wird an der Schlüsselmaschine nachgemacht: der Rohling klackt in die Klemme, der Motor läuft summend an, das Fräsrad kreischt und schleift über jeden Einschnitt, auf Wunsch bürstet eine Drahtbürste die Grate ab, dann läuft der Motor aus. Für Schlüsseldienste, Werkstätten, Läden und Spiele.",
    en: "A key is copied on a key-cutting machine: the blank clicks into the clamp, the motor hums up to speed, the cutter wheel screeches and grinds through every cut, if you like a wire brush takes off the burrs, then the motor runs down. For locksmiths, workshops, shops and games.",
  },
  params: {
    cuts: { type: "integer", min: 3, max: 6, default: 5, label: { de: "Einschnitte", en: "Cuts" },
      describe: { de: "Wie viele Einschnitte das Fräsrad nacheinander schleift: 3 ein kleiner Vorhängeschlossschlüssel, 5 ein üblicher Haustürschlüssel, 6 ein langer Sicherheitsschlüssel.", en: "How many cuts the cutter wheel grinds one after the other: 3 a small padlock key, 5 a usual front-door key, 6 a long security key." } },
    depth: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Wie tief die Einschnitte sind: 0 flache Kerben, kurz und leicht; 0,5 üblich; 1 tiefe Kerben, bei denen das Rad länger und lauter schleift und der Motor hörbar einbricht.", en: "How deep the cuts are: 0 shallow notches, short and light; 0.5 usual; 1 deep notches where the wheel grinds longer and louder and the motor audibly drops." } },
    metal: { type: "choice", options: ["brass", "steel"], default: "brass", label: { de: "Metall", en: "Metal" },
      labels: { brass: { de: "Messing", en: "Brass" }, steel: { de: "Stahl", en: "Steel" } },
      describe: { de: "Messing ist weich und schleift rauschend in der Mitte (um 3 kHz), wie bei den meisten Hausschlüsseln; Stahl ist hart und kreischt hell und schneidend (um 6 kHz).", en: "Brass is soft and grinds with a rushing middle (around 3 kHz), like most house keys; steel is hard and screeches bright and sharp (around 6 kHz)." } },
    speed: { type: "number", min: 0.6, max: 1.4, step: 0.05, default: 1, label: { de: "Drehzahl", en: "Motor speed" },
      describe: { de: "Wie schnell der Motor dreht, im Verhältnis zu einer üblichen Maschine: 0,6 eine alte, langsam brummende Maschine; 1 üblich; 1,4 eine schnelle, hoch singende Maschine.", en: "How fast the motor turns, compared with a usual machine: 0.6 an old, slowly humming machine; 1 usual; 1.4 a fast, high-singing machine." } },
    brush: { type: "boolean", default: true, label: { de: "Entgraten", en: "Deburr" },
      describe: { de: "Ob der fertige Schlüssel nach dem Schleifen zweimal kurz an die Drahtbürste gehalten wird, ein raues Schnarren.", en: "Whether the finished key is held twice against the wire brush after cutting, a rough rasp." } },
  },
  presets: {
    "house-key": { label: { de: "Haustürschlüssel", en: "House key" }, values: { cuts: 5, metal: "brass" } },
    "padlock-key": { label: { de: "Vorhängeschloss", en: "Padlock key" }, values: { cuts: 3, depth: 0.3, brush: false } },
    "security-key": { label: { de: "Sicherheitsschlüssel", en: "Security key" }, values: { cuts: 6, depth: 0.8, metal: "steel", speed: 1.2 } },
    "old-machine": { label: { de: "Alte Maschine", en: "Old machine" }, values: { speed: 0.65, depth: 0.7 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), steel = p.metal === "steel";
    // Timeline: clamp, spin-up, one pass per cut, the brush, then the run-down; it always fits in 2.5 s
    const clamp = 0.14, up = 0.22, per = (0.13 + 0.07 * p.depth) * Math.min(1, 5 / p.cuts);
    const start = clamp + up, cutEnd = start + p.cuts * per + 0.05;
    const brushEnd = p.brush ? cutEnd + 0.32 : cutEnd, off = brushEnd + 0.04, L = Math.min(2.5, off + 0.38);
    const s = buffer(L), n = s.length;

    // The clamp: two dull metal clicks as the wing nut tightens on the blank
    const jaw = new Biquad("bandpass", 1500, 5), kick = new Float32Array(n);
    for (const [at, g] of [[0.02, 0.5], [0.09, 0.8]]) {
      const a = Math.round(at * RATE);
      for (let i = 0; i < 0.004 * RATE; i++) kick[a + i] += white(r) * g * (1 - i / (0.004 * RATE));
    }
    for (let i = 0; i < n; i++) s[i] += jaw.run(kick[i]) * 2.2 + kick[i] * 0.1;

    // Load per sample: 0 free running, up to 1 while the wheel is in a cut
    const cut = (t: number) => {
      const k = Math.floor((t - start) / per);
      if (k < 0 || k >= p.cuts) return 0;
      const u = (t - start - k * per) / per;
      return u < 0.15 ? u / 0.15 : u < 0.7 ? 1 : u < 0.85 ? (0.85 - u) / 0.15 : 0;
    };
    // Motor speed: spins up, sags under load, runs down after switching off
    const spin = (t: number) => {
      const on = t < clamp ? 0 : t < start ? 1 - Math.exp(-(t - clamp) / 0.06) : 1;
      const down = t > off ? Math.exp(-(t - off) / 0.13) : 1;
      return on * down * (1 - (0.05 + 0.07 * p.depth) * cut(t));
    };

    // The motor: a hum with overtones, and the whine of the cutter wheel's teeth
    const hum = new Osc("saw"), whine = new Osc("sine"), whine2 = new Osc("sine"), soft = new LowPass();
    const motorHz = 95 * p.speed, teethHz = 1500 * p.speed;
    // The grind: metal noise in the band of the blank, a screech ringing at a tooth overtone, and chips
    const band = new Biquad("bandpass", steel ? 6000 : 3000, steel ? 2.5 : 1.6), screech = new Biquad("bandpass", 1000, 12);
    const chips = new Biquad("highpass", steel ? 5000 : 3500, 0.7), top = new Biquad("lowpass", steel ? 14000 : 7000, 0.7);
    for (let i = Math.round(clamp * RATE); i < n; i++) {
      const t = i / RATE, v = spin(t), c = cut(t), w = white(r);
      if (v < 0.002) continue;
      s[i] += soft.run(hum.next(motorHz * v), 500) * 0.08 * v * v;
      s[i] += (whine.next(teethHz * v) * 0.05 + whine2.next(2 * teethHz * v) * 0.02) * v * v;
      if (c > 0) {
        const grit = r() < 0.004 * (1 + p.depth) ? 4 * white(r) : 0;
        screech.set((steel ? 4 : 2) * teethHz * v, 12);
        s[i] += top.run(band.run(w) * (0.6 + 0.5 * p.depth) + screech.run(w) * (steel ? 1.4 : 0.8) + chips.run(grit) * 0.6) * c;
      } else { top.run(band.run(0) + screech.run(0) + chips.run(0)); }
    }

    // The deburring brush: steel wires flicking the key, two short strokes
    if (p.brush) {
      const wires = new Biquad("highpass", 2500, 0.7), body = new Biquad("bandpass", 4500, 1.2), rb = rng(seed + 1);
      for (const [a, len] of [[cutEnd + 0.03, 0.12], [cutEnd + 0.18, 0.12]]) {
        for (let i = Math.round(a * RATE); i < (a + len) * RATE && i < n; i++) {
          const t = i / RATE - a, flick = 0.5 + 0.5 * Math.sin(2 * Math.PI * motorHz * 0.5 * t);
          const w = white(rb);
          s[i] += (wires.run(w) * 0.5 + body.run(w) * 0.9) * flick * envelope(t, 0.015, 0.07) * Math.min(1, (len - t) / 0.02);
        }
      }
    }
    return s;
  },
});
