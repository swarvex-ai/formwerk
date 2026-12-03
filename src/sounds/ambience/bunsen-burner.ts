import { Biquad, buffer, LOOP_TAIL, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const bunsenBurner = defineSound({
  id: "bunsen-burner", category: "ambience",
  title: { de: "Bunsenbrenner", en: "Bunsen burner" },
  description: {
    de: "Ein brennender Bunsenbrenner als nahtlose Schleife: mit geschlossener Luftzufuhr eine sanfte, gelbe, flackernde Flamme, mit offener ein blaues Rauschen bis zum lauten Fauchen, dazu das Zischen des Gases aus der Düse. Für Labore, Klassenzimmer und Alchemistenstuben.",
    en: "A lit Bunsen burner as a seamless loop: with the air hole shut a soft, yellow, flickering flame, with it open a blue rush up to a loud roar, and the hiss of the gas from the jet. For labs, classrooms and alchemy rooms.",
  },
  params: {
    air: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Luftzufuhr", en: "Air" },
      describe: { de: "Wie weit das Luftloch am Rohr offen ist: 0 zu, eine sanft brausende gelbe Leuchtflamme, 0,5 halb offen, ein weiches blaues Rauschen, 1 ganz offen, die fauchende Flamme mit dem blauen Kegel.", en: "How far the air hole on the barrel is open: 0 shut, a softly breathing yellow flame, 0.5 half open, a soft blue rush, 1 fully open, the roaring flame with the blue cone." } },
    gas: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Gas", en: "Gas" },
      describe: { de: "Wie weit der Gashahn offen ist: 0,2 eine kleine Flamme, 0,5 üblich im Unterricht, 1 voll aufgedreht, lauter und mit mehr Zischen.", en: "How far the gas tap is open: 0.2 a small flame, 0.5 usual in class, 1 turned fully up, louder and with more hiss." } },
    flutter: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Flackern", en: "Flutter" },
      describe: { de: "Wie unruhig die Flamme brennt: 0 ruhig im stillen Raum, 0,3 üblich, 1 im Luftzug, das Rauschen schwillt ständig auf und ab.", en: "How unsteady the flame burns: 0 calm in a still room, 0.3 usual, 1 in a draught, the rush keeps swelling and falling." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    "safety-flame": { label: { de: "Leuchtflamme", en: "Safety flame" }, values: { air: 0, gas: 0.4, flutter: 0.6 } },
    "blue-flame": { label: { de: "Blaue Flamme", en: "Blue flame" }, values: { air: 0.55, gas: 0.5, flutter: 0.25 } },
    roaring: { label: { de: "Fauchende Flamme", en: "Roaring flame" }, values: { air: 1, gas: 1, flutter: 0.15 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    // The wavering of the whole flame (slow) and the grain of the turbulent roar (fast)
    const wanken = smooth(r, laenge, 0.12), korn = smooth(r, laenge, 0.008), ruhe = smooth(r, laenge, 0.4);
    // The roar of the premixed blue flame: broad noise that climbs as more air comes in
    const brausen = new Biquad("lowpass", 250 + 900 * p.air, 0.7), unten = new Biquad("highpass", 70, 0.7), tief = new Biquad("lowpass", 160, 0.7);
    // The lazy yellow flame: a soft, low breath
    const hauch = new Biquad("lowpass", 220 + 120 * p.gas, 0.6);
    // The gas from the jet: a thin hiss
    const zisch = new Biquad("highpass", 3800, 0.7), zischOben = new Biquad("lowpass", 9000, 0.7);
    const menge = 0.4 + 0.6 * p.gas, roar = p.air ** 1.3 * menge * 1.4, gelb = (1 - p.air) ** 1.5 * menge * 0.9;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, n = white(r);
      const schwanken = 1 + p.flutter * 0.9 * (wanken(t) - 0.5) * 2, langsam = 0.75 + 0.5 * ruhe(t);
      const blau = (brausen.run(unten.run(n)) + tief.run(n) * (0.3 + 0.5 * p.gas)) * (0.7 + 0.6 * korn(t) * p.air) * roar;
      const leucht = hauch.run(n) * 2.4 * gelb * langsam;
      const gas = zischOben.run(zisch.run(n)) * (0.02 + 0.08 * p.gas);
      s[i] = (blau + leucht) * Math.max(0.1, schwanken) + gas;
    }
    return s;
  },
});
