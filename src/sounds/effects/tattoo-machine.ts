import { Biquad, buffer, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const tattooMachine = defineSound({
  id: "tattoo-machine", category: "effects",
  title: { de: "Tätowiermaschine", en: "Tattoo machine" },
  description: {
    de: "Eine Tätowiermaschine summt in kurzen Stößen, solange der Fußschalter gedrückt ist: als Spulenmaschine mit hartem, schnarrendem Brummen und klirrendem Metall, oder als Rotationsmaschine mit leiserem, glattem Surren. Sticht die Nadel in die Haut, sinkt der Ton ein wenig und es kratzt leise. Für Tattoostudios, Werkstätten und Spiele.",
    en: "A tattoo machine buzzes in short bursts while the foot switch is held: as a coil machine with a hard, rasping buzz and rattling metal, or as a rotary machine with a quieter, smooth whirr. When the needle goes into the skin, the pitch sinks a little and it scratches softly. For tattoo studios, workshops and games.",
  },
  params: {
    kind: { type: "choice", options: ["coil", "rotary"], default: "coil", label: { de: "Bauart", en: "Kind" },
      labels: { coil: { de: "Spulenmaschine", en: "Coil machine" }, rotary: { de: "Rotationsmaschine", en: "Rotary machine" } },
      describe: { de: "Spulenmaschine: zwei Spulen ziehen einen Anker, der gegen eine Schraube schlägt; ein lautes, schnarrendes Brummen mit Klirren. Rotationsmaschine: ein kleiner Motor treibt die Nadel, ein leises, gleichmäßiges Surren.", en: "Coil machine: two coils pull an armature that strikes a contact screw; a loud, rasping buzz with a rattle. Rotary machine: a small motor drives the needle, a quiet, even whirr." } },
    speed: { type: "number", min: 80, max: 160, step: 5, default: 120, unit: "Hz", label: { de: "Takt", en: "Speed" },
      describe: { de: "Wie oft die Nadel in der Sekunde sticht, das ist auch der Grundton des Brummens: 80 Hz langsam zum Schattieren, 120 Hz üblich, 160 Hz schnell für feine Linien.", en: "How many times a second the needle strikes, which is also the pitch of the buzz: 80 Hz slow for shading, 120 Hz usual, 160 Hz fast for fine lines." } },
    bursts: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Stöße", en: "Bursts" },
      describe: { de: "Wie oft der Fußschalter gedrückt wird, mit kurzen Pausen dazwischen: 1 ein einzelner Zug, 3 üblich, 4 eine Folge kurzer Striche.", en: "How many times the foot switch is pressed, with short pauses between: 1 a single pass, 3 usual, 4 a run of short strokes." } },
    burst: { type: "number", min: 0.2, max: 0.8, step: 0.05, default: 0.45, unit: "s", label: { de: "Stoßlänge", en: "Burst length" },
      describe: { de: "Wie lange die Maschine bei jedem Druck läuft: 0,2 s ein kurzes Antippen, 0,45 s üblich, 0,8 s eine lange Linie. Bei vielen Stößen wird sie gekürzt, damit alles in 2,5 s passt.", en: "How long the machine runs at each press: 0.2 s a short tap, 0.45 s usual, 0.8 s a long line. With many bursts it is shortened so that everything fits in 2.5 s." } },
    load: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Haut", en: "Skin" },
      describe: { de: "Wie stark die Nadel in der Haut arbeitet: 0 läuft frei in der Luft; 0,5 üblich, der Ton sinkt etwas und es kratzt leise; 1 fest, der Ton sinkt hörbar und das Kratzen wird deutlich.", en: "How hard the needle works in the skin: 0 runs free in the air; 0.5 usual, the pitch sinks a little and it scratches softly; 1 hard, the pitch sinks audibly and the scratching gets clear." } },
    pedal: { type: "boolean", default: true, label: { de: "Fußschalter", en: "Foot switch" },
      describe: { de: "Ob vor jedem Stoß der Fußschalter dumpf klickt.", en: "Whether the foot switch clicks dully before each burst." } },
  },
  presets: {
    lining: { label: { de: "Linien", en: "Lining" }, values: { kind: "coil", speed: 145, bursts: 2, burst: 0.7, load: 0.6 } },
    shading: { label: { de: "Schattieren", en: "Shading" }, values: { kind: "coil", speed: 90, bursts: 4, burst: 0.35, load: 0.4 } },
    rotary: { label: { de: "Rotation", en: "Rotary" }, values: { kind: "rotary", speed: 130, bursts: 3, load: 0.5 } },
    "test-run": { label: { de: "Probelauf", en: "Test run" }, values: { bursts: 1, burst: 0.6, load: 0, pedal: false } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), coil = p.kind === "coil", gap = 0.16, lead = p.pedal ? 0.06 : 0.01, tail = 0.2;
    // Bursts shrink so that all of them, the pauses and the tail fit in 2.5 s
    const len = Math.min(p.burst, (2.5 - lead - tail - gap * (p.bursts - 1)) / p.bursts);
    const L = lead + p.bursts * len + gap * (p.bursts - 1) + tail, s = buffer(L), n = s.length;
    const at = Array.from({ length: p.bursts }, (_, k) => lead + k * (len + gap));
    const hum = new Osc(coil ? "square" : "saw"), h2 = new Osc("sine"), whine = new Osc("sine");
    const soft = new LowPass(), ring1 = new Biquad("bandpass", 2400, 6), ring2 = new Biquad("bandpass", 5300, 5);
    const scratch = new Biquad("bandpass", 3600, 1.4), thud = new Biquad("bandpass", 420, 1.2);
    const wob = smooth(r, L, 0.04);
    let phase = 0, kick = 0;
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      let on = 0, w = 0, spin = 0;
      for (const a of at) {
        const u = t - a;
        if (u < 0 || u > len + 0.08) continue;
        // Coil starts at once a little slow; the rotary spins up over 80 ms and runs down over 60 ms
        const rise = coil ? Math.min(1, u / 0.005) : Math.min(1, u / 0.08);
        const fall = u < len ? 1 : coil ? Math.exp(-(u - len) / 0.012) : Math.max(0, 1 - (u - len) / 0.06);
        on = Math.max(on, rise * fall);
        spin = Math.max(spin, coil ? 0.88 + 0.12 * Math.min(1, u / 0.03) : 0.4 + 0.6 * rise * (u < len ? 1 : fall));
        const v = (u / len - 0.15) / 0.7;
        if (v > 0 && v < 1) w = Math.max(w, Math.sin(Math.PI * v) ** 2 * p.load);
      }
      const f = p.speed * spin * (1 - 0.09 * w) * (1 + 0.006 * (wob(t) - 0.5));
      phase += f / RATE;
      // Each needle stroke: the armature strikes the screw (coil) or the cam ticks (rotary)
      if (phase >= 1) { phase -= 1; kick = on * (coil ? 1 : 0.15) * (0.85 + 0.3 * r()); } else kick *= 0.3;
      const metal = ring1.run(kick) * 2.2 + ring2.run(kick) * 1.4;
      const body = coil
        ? soft.run(hum.next(f), 1800) * 0.45 + 0.15 * h2.next(2 * f)
        : soft.run(hum.next(f), 900) * 0.3 + 0.12 * h2.next(2 * f) + 0.04 * whine.next(7 * f);
      const skin = scratch.run(white(r)) * w * (0.25 + 0.35 * Math.max(0, Math.sin(2 * Math.PI * phase))) * 0.9;
      s[i] = (body + metal) * on * (1 - 0.15 * w) + skin * on;
    }
    // Foot switch: a dull click just before each burst
    if (p.pedal) for (const a of at) {
      const a0 = Math.round((a - 0.045) * RATE), m = Math.round(0.03 * RATE);
      for (let j = 0; j < m && a0 + j < n; j++) s[a0 + j] += thud.run(white(r)) * Math.exp(-j / (0.006 * RATE)) * 1.6;
    }
    return s;
  },
});
