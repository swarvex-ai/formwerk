import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The partials of a struck brass dome as ratios of the main tone. Each sounds twice a few hertz apart, because the
// dome is never perfectly round: that slow beat is the shimmer of a desk bell left to ring.
const TEILE = [{ k: 1, amp: 1 }, { k: 2.32, amp: 0.5 }, { k: 4.25, amp: 0.3 }, { k: 6.63, amp: 0.15 }, { k: 9.2, amp: 0.07 }];
/** The budget of the ui category (tests/core/sounds.test.ts). */
const MAX = 4;

export const serviceBell = defineSound({
  id: "service-bell", category: "ui",
  title: { de: "Tischklingel", en: "Service bell" },
  description: {
    de: "Eine Tischklingel am Empfang: Die Hand drückt den Knopf, der Hammer schlägt innen an die Messingschale („ding“), der Knopf springt zurück. Sie wird ein- bis viermal angeschlagen und klingt hell und leicht schwebend nach.",
    en: "A service bell on a reception desk: a hand presses the button, the hammer strikes the brass dome from inside (\"ding\") and the button springs back. Struck one to four times, the dome rings on brightly with a slow shimmer.",
  },
  params: {
    strikes: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Schläge", en: "Strikes" },
      describe: { de: "Wie oft gedrückt wird: 1 ein höfliches „ding“, 2 „ding-ding“, 4 ein ungeduldiger Gast.", en: "How often the bell is pressed: 1 a polite \"ding\", 2 \"ding-ding\", 4 an impatient guest." } },
    gap: { type: "number", min: 0.12, max: 0.6, step: 0.01, default: 0.3, unit: "s", label: { de: "Abstand", en: "Gap" },
      describe: { de: "Die Zeit zwischen zwei Schlägen: 0,15 s hastig, 0,3 s gewöhnlich, 0,6 s gemächlich.", en: "The time between two strikes: 0.15 s hasty, 0.3 s ordinary, 0.6 s unhurried." } },
    pitch: { type: "number", min: 1200, max: 3500, step: 10, default: 2300, unit: "Hz", label: { de: "Ton", en: "Pitch" },
      describe: { de: "Der Ton der Schale: 3200 Hz eine kleine Klingel an der Küchendurchreiche, 2300 Hz die übliche Hotelklingel, 1400 Hz eine große alte Messingglocke.", en: "The tone of the dome: 3200 Hz a small bell at a kitchen pass, 2300 Hz the usual hotel bell, 1400 Hz a large old brass bell." } },
    ring: { type: "number", min: 0.4, max: 3, step: 0.05, default: 1.8, unit: "s", label: { de: "Nachklang", en: "Ring" },
      describe: { de: "Wie lange die Schale nachklingt (bis 60 dB leiser): 0,5 s eine billige Blechklingel, 1,8 s vernickeltes Messing, 2,8 s eine schwere Glocke.", en: "How long the dome rings on (to 60 dB down): 0.5 s a cheap tin bell, 1.8 s nickel-plated brass, 2.8 s a heavy bell." } },
    press: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Knopf", en: "Button" },
      describe: { de: "Wie laut der Knopf beim Drücken klackt und beim Loslassen zurückspringt: 0 nicht zu hören, 0,4 leise, 1 ein deutliches Klacken.", en: "How loud the button clacks when pressed and springs back when let go: 0 silent, 0.4 faint, 1 a clear clack." } },
    brightness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Helligkeit", en: "Brightness" },
      describe: { de: "Wie laut die hohen Obertöne und der Hammerschlag sind: 0,2 weich und rund, 0,5 ausgewogen, 0,9 grell und blechern.", en: "How loud the upper partials and the hammer tick are: 0.2 soft and round, 0.5 balanced, 0.9 harsh and tinny." } },
  },
  presets: {
    hotel: { label: { de: "Hotelempfang", en: "Hotel desk" }, values: { strikes: 1 } },
    impatient: { label: { de: "Ungeduldig", en: "Impatient" }, values: { strikes: 4, gap: 0.15, press: 0.7 } },
    "order-up": { label: { de: "Bestellung fertig", en: "Order up" }, values: { strikes: 2, gap: 0.22, pitch: 3200, ring: 1, brightness: 0.7 } },
    "old-brass": { label: { de: "Alte Messingglocke", en: "Old brass bell" }, values: { pitch: 1400, ring: 2.8, brightness: 0.25 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), t = rng(seed + 1), b = p.brightness;
    // A hand never presses quite evenly: each strike lands a few milliseconds early or late, a little harder or softer
    const zeit: { at: number; amp: number }[] = [];
    for (let i = 0; i < p.strikes; i++) zeit.push({ at: 0.02 + i * p.gap + (i ? (t() - 0.5) * 0.03 : 0), amp: 1 - 0.15 * t() });
    const letzte = zeit[zeit.length - 1].at, laenge = Math.min(MAX, letzte + p.ring + 0.1), s = buffer(laenge);
    // A large dome beats slowly, a small one faster
    const schweb = TEILE.map(() => (1 + 2.5 * r()) * p.pitch / 2300);
    for (const { at, amp } of zeit) {
      // The button goes down for 12 ms before the hammer hits, and springs back 90 ms later
      const druck = Math.round((at - 0.012) * RATE), start = Math.round(at * RATE), hoch = Math.round((at + 0.09) * RATE);
      for (const [von, lauter] of [[druck, 1], [hoch, 0.6]]) {
        const bp = new Biquad("bandpass", 900 + 300 * r(), 1.2);
        for (let i = 0; i < 0.03 * RATE && von + i < s.length; i++) {
          s[von + i] += bp.run(white(r)) * envelope(i / RATE, 0.0003, 0.004) * p.press * lauter * 0.5 * amp;
        }
      }
      TEILE.forEach(({ k, amp: a0 }, q) => {
        const f = p.pitch * k;
        if (f > 16000) return;
        // ring: the time the main tone falls by 60 dB; upper partials die faster, and brightness lifts them
        const tau = p.ring / Math.pow(k, 0.8) / 6.9, a = a0 * (k > 1 ? 0.3 + 1.4 * b : 1) * amp * 0.4;
        const dauer = Math.min(s.length - start, 8 * tau * RATE);
        for (const [hz, w] of [[f, 0.65], [f + schweb[q], 0.35]]) {
          const o = new Osc("sine", r());
          for (let i = 0; i < dauer; i++) s[start + i] += o.next(hz) * envelope(i / RATE, 0.0006, tau) * a * w;
        }
      });
      // The hammer on the brass: one or two milliseconds of bright noise
      const klick = 0.001 + 0.001 * b, hp = new Biquad("highpass", 3000 + 4000 * b, 0.7);
      for (let i = 0; i < klick * 6 * RATE && start + i < s.length; i++) {
        s[start + i] += hp.run(white(r)) * envelope(i / RATE, 0.0002, klick) * (0.15 + 0.6 * b) * amp;
      }
    }
    // Only where the budget ends is the dome damped by a hand instead of cut mid-ring
    const von = laenge < letzte + p.ring + 0.09 ? Math.max(letzte + 0.1, laenge - 0.4) : Infinity, bis = laenge - 0.012;
    for (let i = Math.round(von * RATE); i < s.length; i++) {
      const x = (i / RATE - von) / (bis - von);
      s[i] *= x >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * x);
    }
    return s;
  },
});
