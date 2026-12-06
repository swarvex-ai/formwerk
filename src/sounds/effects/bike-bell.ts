import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The partials of a small pressed dome as ratios of the main tone. Each sounds twice a few hertz apart, because the
// dome is never perfectly round: that beat is the wobble of a bicycle bell.
const TEILE = [{ k: 1, amp: 1 }, { k: 2.41, amp: 0.45 }, { k: 3.86, amp: 0.28 }, { k: 5.52, amp: 0.14 }];
/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;

export const bikeBell = defineSound({
  id: "bike-bell", category: "effects",
  title: { de: "Fahrradklingel", en: "Bicycle bell" },
  description: {
    de: "Eine Fahrradklingel: Der Daumenhebel lässt den Hammer einmal auf die Schale schlagen („pling“), oder ein Drehwerk lässt ihn schnell hintereinander schlagen („rrring“). Die Schale klingt hell nach und schwebt leicht.",
    en: "A bicycle bell: the thumb lever flicks the hammer once against the dome (\"ding\"), or a rotary bell beats it fast many times (\"brrring\"). The dome rings on brightly with a slight wobble.",
  },
  params: {
    style: { type: "choice", options: ["ding", "rotary"], default: "ding", label: { de: "Art", en: "Style" },
      labels: { ding: { de: "Hebel (pling)", en: "Lever (ding)" }, rotary: { de: "Drehklingel (rrring)", en: "Rotary (brrring)" } },
      describe: { de: "Wie der Hammer schlägt: ein Hebel schlägt einmal je Klingeln, eine Drehklingel schnell 15 bis 30 Mal je Sekunde.", en: "How the hammer strikes: a lever strikes once per ring, a rotary bell 15 to 30 times per second." } },
    rings: { type: "integer", min: 1, max: 4, default: 2, label: { de: "Klingeln", en: "Rings" },
      describe: { de: "Wie oft geklingelt wird: 1 ein kurzer Hinweis, 2 das übliche „pling-pling“, 4 ungeduldig.", en: "How many times the rider rings: 1 a short signal, 2 the usual \"ding-ding\", 4 impatient." } },
    pitch: { type: "number", min: 1500, max: 4500, step: 10, default: 2800, unit: "Hz", label: { de: "Ton", en: "Pitch" },
      describe: { de: "Der Ton der Schale: 4000 Hz eine kleine Kinderklingel, 2800 Hz eine gewöhnliche, 1800 Hz eine große Messingglocke am Hollandrad.", en: "The tone of the dome: 4000 Hz a small child's bell, 2800 Hz an ordinary one, 1800 Hz a big brass bell on a city bike." } },
    ring: { type: "number", min: 0.2, max: 1.5, step: 0.05, default: 0.8, unit: "s", label: { de: "Nachklang", en: "Ring" },
      describe: { de: "Wie lange die Schale nachklingt (bis 60 dB leiser): 0,3 s eine billige Blechklingel, 0,8 s eine Stahlschale, 1,4 s Messing.", en: "How long the dome rings on (to 60 dB down): 0.3 s a cheap tin bell, 0.8 s a steel dome, 1.4 s brass." } },
    speed: { type: "number", min: 15, max: 30, step: 1, default: 22, unit: "Hz", label: { de: "Schläge je Sekunde", en: "Strikes per second" },
      describe: { de: "Nur bei der Drehklingel: wie schnell der Hammer schlägt, 15 gemächlich, 22 gewöhnlich, 30 ein schnelles Schnarren.", en: "Rotary bell only: how fast the hammer beats, 15 leisurely, 22 ordinary, 30 a fast rattle." } },
    brightness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Helligkeit", en: "Brightness" },
      describe: { de: "Wie laut die hohen Obertöne und der Hammerschlag sind: 0,2 weich und rund, 0,5 ausgewogen, 0,9 grell und blechern.", en: "How loud the upper partials and the hammer tick are: 0.2 soft and round, 0.5 balanced, 0.9 harsh and tinny." } },
  },
  presets: {
    classic: { label: { de: "Pling-pling", en: "Ding-ding" }, values: { style: "ding", rings: 2 } },
    rotary: { label: { de: "Drehklingel", en: "Rotary bell" }, values: { style: "rotary", rings: 1, pitch: 2400, ring: 0.9 } },
    child: { label: { de: "Kinderrad", en: "Child's bike" }, values: { rings: 3, pitch: 4000, ring: 0.35, brightness: 0.8 } },
    "city-bike": { label: { de: "Hollandrad", en: "City bike" }, values: { rings: 1, pitch: 1800, ring: 1.4, brightness: 0.25 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), b = p.brightness;
    // A lever ring is one strike, 0.2 s apart; a rotary ring is a burst of 0.35 s, the rings 0.5 s apart
    const zeit: { at: number; amp: number }[] = [];
    for (let i = 0; i < p.rings; i++) {
      if (p.style === "ding") { zeit.push({ at: i * 0.2, amp: 1 - 0.08 * (i % 2) }); continue; }
      const n = Math.max(4, Math.round(0.35 * p.speed));
      for (let j = 0; j < n; j++) zeit.push({ at: i * 0.5 + j / p.speed + (r() - 0.5) * 0.004, amp: 0.55 + 0.45 * r() });
    }
    const letzte = zeit[zeit.length - 1].at, laenge = Math.min(MAX, letzte + p.ring + 0.05), s = buffer(laenge);
    const schweb = TEILE.map(() => 3 + 5 * r());
    for (const { at, amp } of zeit) {
      const start = Math.round(at * RATE);
      TEILE.forEach(({ k, amp: a0 }, q) => {
        const f = p.pitch * k;
        if (f > 16000) return;
        // ring: the time the main tone falls by 60 dB; upper partials die faster, and brightness lifts them
        const tau = p.ring / Math.pow(k, 0.7) / 6.9, a = a0 * (k > 1 ? 0.3 + 1.4 * b : 1) * amp * 0.4;
        const dauer = Math.min(s.length - start, 8 * tau * RATE);
        for (const [hz, w] of [[f, 0.6], [f + schweb[q], 0.4]]) {
          const o = new Osc("sine", r());
          for (let i = 0; i < dauer; i++) s[start + i] += o.next(hz) * envelope(i / RATE, 0.0008, tau) * a * w;
        }
      });
      // The hammer on the steel: one or two milliseconds of bright noise
      const klick = 0.001 + 0.001 * b, hp = new Biquad("highpass", 2500 + 4000 * b, 0.7);
      for (let i = 0; i < klick * 6 * RATE && start + i < s.length; i++) {
        s[start + i] += hp.run(white(r)) * envelope(i / RATE, 0.0002, klick) * (0.15 + 0.6 * b) * amp;
      }
    }
    // Only where the budget ends is the dome damped by a hand instead of cut mid-ring
    const von = laenge < letzte + p.ring + 0.04 ? Math.max(letzte + 0.05, laenge - 0.3) : Infinity, bis = laenge - 0.012;
    for (let i = Math.round(von * RATE); i < s.length; i++) {
      const x = (i / RATE - von) / (bis - von);
      s[i] *= x >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * x);
    }
    return s;
  },
});
