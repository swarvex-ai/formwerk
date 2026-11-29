import { Biquad, buffer, envelope, LOOP_TAIL, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// cut: level of the grass swish, hz: its band centre, dec: its decay after each blade pass
const GRASS = { short: { cut: 0.35, hz: 3200, dec: 0.006 }, long: { cut: 1, hz: 2200, dec: 0.015 } };
const RAD = 0.11; // wheel radius in metres
const GANG = 5; // reel turns per wheel turn

export const reelMower = defineSound({
  id: "reel-mower", category: "ambience",
  title: { de: "Spindelmäher", en: "Reel mower" },
  description: {
    de: "Ein handgeschobener Spindelmäher als nahtlose Schleife: jedes Messer der drehenden Spindel streift das feste Untermesser, langsam einzelne Klicks, im Schritttempo ein metallisches Surren; darunter das geschnittene Gras und das dumpfe Rollen der Räder auf dem Rasen – für Gärten, Parks, Vorstädte und Bauernhöfe.",
    en: "A hand-pushed reel mower as a seamless loop: each blade of the turning reel snicks past the fixed bed knife, single clicks when slow, a metallic whirr at walking pace; under it the cut grass and the low rumble of the wheels on the turf – for gardens, parks, suburbs and farms.",
  },
  params: {
    speed: { type: "number", min: 0.5, max: 1.8, step: 0.05, default: 1.1, unit: "m/s", label: { de: "Geschwindigkeit", en: "Speed" },
      describe: { de: "Wie schnell der Mäher geschoben wird: 0,5 m/s langsam mit einzelnen Klicks, 1,1 m/s normales Gehtempo mit Surren, 1,8 m/s zügig.", en: "Walking speed of the mower: 0.5 m/s slow with single clicks, 1.1 m/s normal pace with a whirr, 1.8 m/s brisk." } },
    blades: { type: "integer", min: 4, max: 7, default: 5, label: { de: "Messer", en: "Blades" },
      describe: { de: "Anzahl der Messer auf der Spindel: 4 bei einfachen Mähern, 5 üblich, 7 bei Feinschnitt; mehr Messer geben ein feineres, höheres Surren.", en: "Blades on the reel: 4 on simple mowers, 5 usual, 7 for a fine cut; more blades give a finer, higher whirr." } },
    grass: { type: "choice", options: ["short", "long"], default: "short", label: { de: "Gras", en: "Grass" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Ein gemähter Rasen gibt ein leichtes Rascheln, langes Gras ein lauteres, volleres und dunkleres Rascheln unter jedem Schnitt.", en: "A mown lawn gives a light swish; long grass a louder, fuller and darker swish under every pass." } },
    push: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Schübe", en: "Push" },
      describe: { de: "Wie stark das Tempo mit den Schüben an- und abschwillt: 0 gleichmäßig, 0,5 ein normales Schieben, 1 kräftige Stöße.", en: "How much the speed swells and sags with the push strokes: 0 even, 0.5 normal pushing, 1 strong surges." } },
    seconds: { type: "number", min: 4, max: 10, step: 1, default: 6, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist kurz, 6 bis 10 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is short, 6 to 10 s repeat less noticeably." } },
  },
  presets: {
    lawn: { label: { de: "Rasen", en: "Lawn" }, values: { grass: "short" } },
    meadow: { label: { de: "Wiese", en: "Meadow" }, values: { grass: "long", speed: 0.8, push: 0.8 } },
    "quick-trim": { label: { de: "Schnell nachschneiden", en: "Quick trim" }, values: { speed: 1.6, blades: 7, push: 0.2 } },
  },
  loop: true, maxSeconds: 10,
  build(p, seed) {
    const r = rng(seed), g = GRASS[p.grass];
    const s = buffer(p.seconds + LOOP_TAIL), n = s.length;
    // Push strokes: the speed swells and sags; drawn from its own stream before the loop
    const wogen = smooth(rng(seed + 1), p.seconds + LOOP_TAIL, 0.6);
    const tempo = (t: number) => p.speed * (1 - 0.35 * p.push + 0.7 * p.push * wogen(t));
    const zisch = new Biquad("bandpass", 3800, 1.5), klang = new Biquad("bandpass", 2900, 14);
    const halm = new Biquad("bandpass", g.hz, 1.1), rollen = new LowPass();
    let phase = 0, seit = 1;
    // Filled over the whole buffer (loop + tail) so the tail is the genuine continuation of the loop
    for (let i = 0; i < n; i++) {
      const t = i / RATE, v = tempo(t);
      // A blade passes the bed knife: a snick of noise with a metallic ring
      phase += (v / (2 * Math.PI * RAD)) * GANG * p.blades / RATE;
      if (phase >= 1) { phase -= 1; seit = 0; }
      const tt = seit / RATE;
      seit++;
      const pass = envelope(tt, 0.0003, 0.003), x = white(r);
      s[i] += zisch.run(x) * pass * 0.5 + klang.run(x) * pass * 1.2;
      // The grass cut under every pass
      s[i] += halm.run(white(r)) * envelope(tt, 0.001, g.dec) * g.cut * 0.6 * (0.6 + 0.4 * v / p.speed);
      // The wheels on the turf
      s[i] += rollen.run(white(r), 180) * 0.45 * (0.5 + 0.5 * v / p.speed);
    }
    // Now and then a twig clicks between the blades; own stream, so grass and speed leave the times alone
    const e = rng(seed + 2), k = new Biquad("bandpass", 1800, 3);
    const zweige = Math.round(p.seconds * 0.5);
    for (let z = 0; z < zweige; z++) {
      const at = Math.round(e() * p.seconds * RATE), a = 0.4 + 0.4 * e();
      for (let i = 0; i < 0.04 * RATE && at + i < n; i++) s[at + i] += k.run(white(e)) * envelope(i / RATE, 0.0005, 0.006) * a;
    }
    return s;
  },
});
