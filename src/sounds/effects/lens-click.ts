import { Biquad, buffer, envelope, Osc, RATE, white, type Samples } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The budget (s), the quiet tail after the last sound (s) and the pause between two flips of a comparison (s)
const MAX = 2.4, NACH = 0.2, VERGLEICH = 0.42;

export const lensClick = defineSound({
  id: "lens-click", category: "effects",
  title: { de: "Linsenwechsel", en: "Lens click" },
  description: {
    de: "Beim Augenoptiker: Am Phoropter wird das Rad mit den Gläsern Raste für Raste weitergedreht, jedes Mal ein leises, weiches Klicken mit einem feinen Klingen der Gläser, dann klappt der Hebel zum Vergleich hin und her („eins oder zwei?“); oder Probiergläser mit Metallrand werden in die Messbrille geschoben und rasten ein. Für Optiker, Augenärzte, Labore und Feinmechanik.",
    en: "At the optician's: the lens wheel of a phoropter is turned detent by detent, each a soft click with a faint ring of glass, then the lever flips back and forth to compare (\"one or two?\"); or metal-rimmed trial lenses are slid into a trial frame and snap into place. For opticians, eye doctors, labs and fine mechanics.",
  },
  params: {
    device: { type: "choice", options: ["phoropter", "trial-frame"], default: "phoropter", label: { de: "Gerät", en: "Device" },
      labels: { phoropter: { de: "Phoropter", en: "Phoropter" }, "trial-frame": { de: "Messbrille", en: "Trial frame" } },
      describe: { de: "Womit gemessen wird: Phoropter (ein großes Gerät vor dem Gesicht, ein Rad rastet weich von Glas zu Glas) oder Messbrille (Probiergläser mit Metallrand werden mit einem kurzen Schaben eingeschoben und rasten hell ein).", en: "What is used: phoropter (a large instrument in front of the face, a wheel clicks softly from lens to lens) or trial frame (metal-rimmed trial lenses slide in with a short scrape and snap in brightly)." } },
    steps: { type: "integer", min: 1, max: 8, default: 3, label: { de: "Schritte", en: "Steps" },
      describe: { de: "Wie viele Gläser gewechselt werden: 1 ein einzelner Schritt, 3 üblich, 8 eine lange Suche nach der richtigen Stärke.", en: "How many lenses are changed: 1 a single step, 3 usual, 8 a long search for the right strength." } },
    rate: { type: "number", min: 2, max: 10, step: 0.5, default: 5, label: { de: "Tempo", en: "Pace" },
      describe: { de: "Wie viele Schritte pro Sekunde: 2 langsam und bedächtig, 5 üblich, 10 ein schnelles Durchdrehen (die Messbrille schafft höchstens 3).", en: "How many steps per second: 2 slow and careful, 5 usual, 10 a quick spin (the trial frame manages 3 at most)." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß das Gerät ist: 0 klein und fein (helle Klicks um 4 kHz), 0,4 üblich, 1 ein schweres altes Gerät (tiefere Klicks um 1,6 kHz).", en: "How large the instrument is: 0 small and fine (bright clicks around 4 kHz), 0.4 usual, 1 a heavy old instrument (deeper clicks around 1.6 kHz)." } },
    flips: { type: "integer", min: 0, max: 3, default: 1, label: { de: "Vergleiche", en: "Comparisons" },
      describe: { de: "Wie oft zum Schluss zwischen zwei Gläsern verglichen wird, jedes Mal ein dumpfes Klappen hin und zurück: 0 keinmal, 1 üblich („eins oder zwei?“), 3 ein Kunde, der sich nicht entscheiden kann.", en: "How often two lenses are compared at the end, each time a dull flip there and back: 0 never, 1 usual (\"one or two?\"), 3 a customer who cannot decide." } },
  },
  presets: {
    "eye-test": { label: { de: "Sehtest", en: "Eye test" }, values: { steps: 4, flips: 2 } },
    "trial-lenses": { label: { de: "Probiergläser", en: "Trial lenses" }, values: { device: "trial-frame", steps: 2, rate: 2, flips: 0 } },
    "quick-dial": { label: { de: "Schnell gedreht", en: "Quick dial" }, values: { steps: 8, rate: 10, size: 0.2, flips: 0 } },
    "old-instrument": { label: { de: "Altes Gerät", en: "Old instrument" }, values: { size: 1, rate: 3 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), brille = p.device === "trial-frame", n = Math.round(p.steps), m = Math.round(p.flips);
    const hz = 4000 * 0.4 ** p.size, schritt = 1 / (brille ? Math.min(3, p.rate) : p.rate);
    // Everything in order; a long search is done faster so it fits into the budget
    const lang = 0.03 + n * schritt + m * 2 * VERGLEICH, fast = Math.min(1, (MAX - NACH - 0.05) / lang);
    const s = buffer((lang - (m > 0 ? VERGLEICH - 0.2 : 0)) * fast + NACH);

    // A detent: a short dull tick through a band, and the lens disc rings faintly
    const klick = (at: number, f: number, g: number) => {
      const bp = new Biquad("bandpass", f, 3), k1 = new Osc("sine", r()), k2 = new Osc("sine", r()), a = Math.round(at * RATE);
      for (let i = 0; i < 0.06 * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += (bp.run(white(r)) * 2.2 * envelope(t, 0.0002, 0.0018) + (k1.next(f * 1.9) * 0.05 + k2.next(f * 4.3) * 0.03) * envelope(t, 0.0005, 0.018)) * g;
      }
    };
    // The trial lens slides into its slot: a short metal scrape that rises as it goes in
    const schaben = (at: number, l: number) => {
      const bp = new Biquad("bandpass", hz * 1.1, 1.4), a = Math.round(at * RATE);
      for (let i = 0; i < l * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += bp.run(white(r)) * 0.22 * (t / l) * Math.sin((Math.PI * t) / l) ** 0.5;
      }
    };
    // The lever flips the lenses: a dull thump with a low body and a little rattle
    const klappen = (at: number, g: number) => {
      const bp = new Biquad("bandpass", 650 * (0.8 + 0.4 * (1 - p.size)), 1.2), tief = new Osc("sine"), a = Math.round(at * RATE);
      for (let i = 0; i < 0.12 * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += (bp.run(white(r)) * 1.1 * envelope(t, 0.001, 0.012) + tief.next(190 - 300 * t) * 0.35 * envelope(t, 0.001, 0.025)) * g;
      }
      klick(at + 0.004, hz * 0.7, 0.35 * g);
    };

    let t0 = 0.02;
    for (let k = 0; k < n; k++) {
      const dt = schritt * fast * (0.92 + 0.16 * r());
      if (brille) { schaben(t0, 0.55 * dt); klick(t0 + 0.55 * dt, hz * 1.4 * (0.97 + 0.06 * r()), 1); }
      else klick(t0 + 0.1 * dt, hz * (0.96 + 0.08 * r()), 0.8 + 0.2 * r());
      t0 += dt;
    }
    for (let k = 0; k < m; k++) {
      klappen(t0 + 0.1 * fast, 0.45);
      klappen(t0 + (VERGLEICH + 0.1) * fast, 0.36);
      t0 += 2 * VERGLEICH * fast;
    }
    return s as Samples;
  },
});
