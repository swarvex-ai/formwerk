import { Biquad, buffer, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const dentalDrill = defineSound({
  id: "dental-drill", category: "effects",
  title: { de: "Zahnarztbohrer", en: "Dental drill" },
  description: {
    de: "Ein Zahnarztbohrer läuft an, singt hoch und gleichmäßig, sinkt jedes Mal hörbar im Ton, wenn er den Zahn berührt und schleift, und läuft am Ende pfeifend aus. Als schnelle Luftturbine mit Wasserspray oder als tieferer, surrender Mikromotor. Für Zahnarztpraxen, Krankenhäuser und Spiele.",
    en: "A dental drill spins up, sings high and steady, drops audibly in pitch each time it touches the tooth and grinds, and whistles down at the end. As a fast air turbine with water spray or as a lower, buzzing micromotor. For dental surgeries, hospitals and games.",
  },
  params: {
    kind: { type: "choice", options: ["turbine", "micromotor"], default: "turbine", label: { de: "Antrieb", en: "Drive" },
      labels: { turbine: { de: "Luftturbine", en: "Air turbine" }, micromotor: { de: "Mikromotor", en: "Micromotor" } },
      describe: { de: "Luftturbine: das bekannte hohe Pfeifen um 5 kHz mit Luftrauschen. Mikromotor: ein tieferes, surrendes Singen um 600 Hz mit vielen Obertönen, zum Ausbohren und Polieren.", en: "Air turbine: the well-known high whistle around 5 kHz with a rush of air. Micromotor: a lower, buzzing whine around 600 Hz with many overtones, for drilling out and polishing." } },
    speed: { type: "number", min: 0.7, max: 1.3, step: 0.05, default: 1, label: { de: "Drehzahl", en: "Speed" },
      describe: { de: "Drehzahl im Verhältnis zur üblichen, sie hebt oder senkt den Ton: 0,7 langsam zum Polieren, 1 üblich, 1,3 volle Leistung.", en: "Speed relative to the usual one, which raises or lowers the pitch: 0.7 slow for polishing, 1 usual, 1.3 full power." } },
    touches: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Berührungen", en: "Touches" },
      describe: { de: "Wie oft der Bohrer den Zahn berührt: dabei sinkt der Ton um etwa ein Zehntel und ein raues Schleifen kommt dazu. 0 läuft nur leer, 2 üblich, 3 eine lange Behandlung.", en: "How often the drill touches the tooth: each time the pitch drops by about a tenth and a rough grinding joins in. 0 only runs free, 2 usual, 3 a long treatment." } },
    load: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie fest gebohrt wird: 0 leicht, der Ton sinkt kaum und es schleift leise; 1 fest, der Ton sinkt um ein Fünftel und das Schleifen wird laut und körnig.", en: "How hard it drills: 0 light, the pitch hardly drops and it grinds quietly; 1 hard, the pitch drops by a fifth and the grinding gets loud and gritty." } },
    water: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Wasserspray", en: "Water spray" },
      describe: { de: "Wie laut das Kühlwasser zischt, solange der Bohrer läuft: 0 trocken, 0,5 üblich, 1 kräftiges Spray.", en: "How loud the cooling water hisses while the drill runs: 0 dry, 0.5 usual, 1 a strong spray." } },
    seconds: { type: "number", min: 1, max: 2.5, step: 0.05, default: 2, unit: "s", label: { de: "Dauer", en: "Length" },
      describe: { de: "Wie lange der Bohrer läuft, mit Anlaufen und Auslaufen: 1 s ein kurzer Stoß, 2 s üblich, 2,5 s am längsten.", en: "How long the drill runs, spin-up and run-down included: 1 s a short burst, 2 s usual, 2.5 s the longest." } },
  },
  presets: {
    "high-speed": { label: { de: "Turbine", en: "High speed" }, values: { kind: "turbine", touches: 2, load: 0.6 } },
    "slow-speed": { label: { de: "Langsam", en: "Slow speed" }, values: { kind: "micromotor", touches: 1, load: 0.7, water: 0.2 } },
    polish: { label: { de: "Polieren", en: "Polish" }, values: { kind: "micromotor", speed: 0.75, touches: 3, load: 0.2, water: 0, seconds: 2.3 } },
    "waiting-room": { label: { de: "Wartezimmer", en: "Waiting room" }, values: { kind: "turbine", speed: 1.15, touches: 3, load: 0.9, seconds: 2.5 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), turbine = p.kind === "turbine", L = p.seconds;
    const up = turbine ? 0.25 : 0.12, down = turbine ? 0.35 : 0.2, s = buffer(L), n = s.length;
    const f0 = (turbine ? 5200 : 620) * p.speed, drop = 0.06 + 0.14 * p.load;
    // Touches: raised-cosine windows of 0.28 s spread evenly over the steady part
    const mid0 = up + 0.08, mid1 = L - down - 0.05, len = Math.min(0.28, (mid1 - mid0) / Math.max(1, p.touches) - 0.06);
    const at = Array.from({ length: p.touches }, (_, k) => mid0 + ((k + 0.5) * (mid1 - mid0)) / p.touches - len / 2);
    const touch = (t: number) => {
      let w = 0;
      for (const a of at) { const u = (t - a) / len; if (u > 0 && u < 1) w = Math.max(w, Math.sin(Math.PI * u) ** 2); }
      return w;
    };
    const tone = new Osc(turbine ? "sine" : "saw"), h2 = new Osc("sine"), h3 = new Osc("sine"), buzz = new Osc("sine");
    const soft = new LowPass(), air = new Biquad("bandpass", turbine ? 7000 : 2500, 0.6), spray = new Biquad("bandpass", 9000, 0.7);
    const grind = new Biquad("bandpass", 2600, 1.3), wob = smooth(r, L, 0.05);
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      // Spin-up rises from 30 % of the pitch, the run-down falls to 25 %; the level follows the speed
      const spin = t < up ? 0.3 + 0.7 * (1 - Math.exp((-4 * t) / up)) / (1 - Math.exp(-4)) : t > L - down ? 0.25 + 0.75 * ((L - t) / down) ** 1.5 : 1;
      const gate = Math.min(1, t / 0.01, (L - t) / 0.03) * (t > L - down ? ((L - t) / down) ** 0.7 : 1);
      const w = touch(t), f = f0 * spin * (1 - drop * w) * (1 + 0.004 * (wob(t) - 0.5));
      const tonal = turbine
        ? tone.next(f) + 0.3 * h2.next(2 * f) + 0.12 * h3.next(3.01 * f)
        : soft.run(tone.next(f), 3500) * (0.75 + 0.25 * buzz.next(f / 6)) * 1.6;
      const noise = white(r);
      const hiss = air.run(noise) * (turbine ? 0.35 : 0.15) * spin;
      const wet = spray.run(white(r)) * 0.45 * p.water;
      s[i] = (tonal * (0.5 - 0.25 * w * p.load) + hiss + wet) * gate;
    }
    // Grinding on the tooth: a rough band plus gritty grains, louder with pressure
    const g = rng(seed + 1);
    for (const a of at) {
      const a0 = Math.round(a * RATE), m = Math.round(len * RATE);
      for (let j = 0; j < m && a0 + j < n; j++) {
        const u = j / m;
        s[a0 + j] += grind.run(white(g)) * Math.sin(Math.PI * u) ** 2 * (0.5 + 1.1 * p.load);
      }
      grains(s, g, { start: a + len * 0.15, seconds: len * 0.7, count: Math.round(10 + 40 * p.load), hz: 3800, q: 1.2, gain: 0.6 + 1.0 * p.load, grain: 0.0015, shape: "bell" });
    }
    return s;
  },
});
