import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Where the load lands: a band the rocks make ring, how much of it, and how bright the rest stays
const INTO = {
  chute: { hz: 1250, q: 6, ring: 1.4, top: 6000 },
  bin: { hz: 380, q: 2.5, ring: 1.8, top: 3200 },
  heap: { hz: 900, q: 0.7, ring: 0, top: 2600 },
} as const;

export const oreTip = defineSound({
  id: "ore-tip", category: "impact",
  title: { de: "Erz auskippen", en: "Ore tip" },
  description: {
    de: "Ein Grubenwagen kippt seine Ladung aus: der Riegel schlägt auf, dann rutschen Erz, Kohle oder Geröll polternd in eine eiserne Rutsche, einen Holzbunker oder auf die Halde, zum Schluss kullern die letzten Brocken nach. Für Bergwerke, Steinbrüche und Baustellen.",
    en: "A mine cart tips its load: the latch clanks open, then ore, coal or rubble slides out rumbling into an iron chute, a wooden bin or onto the heap, and the last lumps roll after it. For mines, quarries and building sites.",
  },
  params: {
    seconds: { type: "number", min: 0.6, max: 2.4, step: 0.1, default: 1.2, unit: "s", label: { de: "Dauer", en: "Seconds" },
      describe: { de: "Wie lange die Ladung rutscht: 0,6 s eine Schubkarre, 1,2 s ein Grubenwagen, 2,4 s ein großer Kipper.", en: "How long the load slides: 0.6 s a wheelbarrow, 1.2 s a mine cart, 2.4 s a big tipper." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.45, label: { de: "Brockengröße", en: "Lump size" },
      describe: { de: "Wie groß die Brocken sind: 0 feiner Grus (dichtes, helles Prasseln um 2,6 kHz), 0,45 faustgroßes Erz, 1 kopfgroße Steine (wenige dumpfe Schläge um 900 Hz und tiefes Grollen).", en: "How big the lumps are: 0 fine grit (a dense bright patter around 2.6 kHz), 0.45 fist-sized ore, 1 head-sized rocks (a few dull knocks around 900 Hz and a deep rumble)." } },
    amount: { type: "number", min: 0.2, max: 1, step: 0.05, default: 0.7, label: { de: "Menge", en: "Amount" },
      describe: { de: "Wie voll der Wagen war: 0,2 ein Rest am Boden (einzelne Brocken), 0,7 eine übliche Ladung, 1 bis an den Rand (ein schwerer Schwall).", en: "How full the cart was: 0.2 a rest on the floor (single lumps), 0.7 a usual load, 1 full to the brim (a heavy rush)." } },
    into: { type: "choice", options: ["chute", "bin", "heap"], default: "chute", label: { de: "Ziel", en: "Into" },
      labels: { chute: { de: "Eisenrutsche", en: "Iron chute" }, bin: { de: "Holzbunker", en: "Wooden bin" }, heap: { de: "Halde", en: "Heap" } },
      describe: { de: "Wohinein: eine Eisenrutsche klingt mit (um 1250 Hz), ein Holzbunker dröhnt hohl (um 380 Hz), die Halde schluckt den Klang (dumpf, ohne Nachklang).", en: "Where it goes: an iron chute rings along (around 1250 Hz), a wooden bin booms hollow (around 380 Hz), the heap swallows the sound (dull, no ring)." } },
    latch: { type: "boolean", default: true, label: { de: "Riegel", en: "Latch" },
      describe: { de: "Ob am Anfang der eiserne Riegel des Wagens aufschlägt (ein kurzes Klonk um 900 Hz, 0,12 s vor der Ladung).", en: "Whether the cart's iron latch clanks open first (a short clonk around 900 Hz, 0.12 s before the load)." } },
  },
  presets: {
    "ore-chute": { label: { de: "Erz in die Rutsche", en: "Ore into the chute" }, values: { into: "chute" } },
    "spoil-heap": { label: { de: "Abraum auf die Halde", en: "Spoil onto the heap" }, values: { into: "heap", size: 0.8, amount: 0.9, seconds: 1.6 } },
    "coal-bin": { label: { de: "Kohle in den Bunker", en: "Coal into the bin" }, values: { into: "bin", size: 0.2, latch: false } },
  },
  loop: false, maxSeconds: 3.2,
  build(p, seed) {
    const r = rng(seed);
    const z = INTO[p.into as keyof typeof INTO] ?? INTO.chute;
    const t0 = p.latch ? 0.12 : 0.01, run = p.seconds, tail = 0.4;
    const s = buffer(t0 + run + tail), n = s.length;
    const size = p.size, amt = p.amount;

    // The load in 20 ms slices: rushes in over 0.1 s, slides steady, thins out over the last third to single lumps
    const thin = run / 3, swell = smooth(r, run, 0.2);
    const density = (t: number) => Math.min(1, t / 0.1) * (t < run - thin ? 1 : Math.max(0, (run - t) / thin) ** 2) * (0.85 + 0.3 * swell(t));
    const rate = (60 + 340 * (1 - size)) * (0.3 + 0.7 * amt), hz = 2600 - 1700 * size, korn = 0.001 + 0.004 * size;
    const gain = (2 + 2 * amt) / Math.sqrt(rate * korn * 40);
    let rest = 0;
    for (let t = 0; t < run; t += 0.02) {
      rest += rate * 0.02 * density(t + 0.01);
      const count = Math.floor(rest);
      rest -= count;
      if (count > 0) grains(s, r, { start: t0 + t, seconds: 0.02, count, hz: hz * (0.85 + r() * 0.3), q: 1.3, gain, grain: korn });
    }
    // The rumble under it: low noise that grows with the size of the lumps and the load
    const lp = new LowPass(), grollen = 0.25 + 0.9 * size * amt;
    for (let i = Math.round(t0 * RATE); i < n; i++) {
      const t = i / RATE - t0;
      s[i] += lp.run(white(r), 90 + 160 * (1 - size)) * density(t) * grollen;
    }

    // Where it lands: the chute or the bin rings in its band, the heap swallows the top
    const ring = new Biquad("bandpass", z.hz, z.q), top = new Biquad("lowpass", z.top, 0.7);
    for (let i = 0; i < n; i++) s[i] = top.run(s[i] + ring.run(s[i]) * z.ring);

    // The first load hits: a thump at 60–110 Hz, longer for big lumps
    const stoss = new Osc("sine", 0), dumpf = new LowPass(), lang = 0.05 + 0.1 * size;
    for (let i = 0; i < lang * 6 * RATE; i++) {
      const t = i / RATE, j = Math.round((t0 + 0.06) * RATE) + i;
      if (j >= n) break;
      s[j] += (stoss.next(110 - 50 * size) * 0.9 + dumpf.run(white(r), 400)) * envelope(t, 0.004, lang) * (0.25 + 0.5 * amt);
    }

    // The latch: an iron clonk, three partials, the high ones shortest
    if (p.latch) {
      [1, 2.43, 3.96].forEach((k, m) => {
        const o = new Osc("sine", r()), tau = 0.09 / (1 + m);
        for (let i = 0; i < tau * 7 * RATE; i++) s[i] += o.next(900 * k) * envelope(i / RATE, 0.0006, tau) * (m ? 0.15 : 0.3);
      });
      const hp = new Biquad("highpass", 2500, 0.7);
      for (let i = 0; i < 0.01 * RATE; i++) s[i] += hp.run(white(r)) * envelope(i / RATE, 0.0002, 0.002) * 0.4;
    }

    // The last lumps roll after it, each knock quieter and further apart: their own stream
    const rb = rng(seed + 1), last = 2 + Math.floor(rb() * 3);
    let at = t0 + run - 0.02;
    for (let k = 0; k < last; k++) {
      at += 0.05 + 0.07 * k * (0.7 + rb() * 0.6);
      if (at > t0 + run + tail - 0.08) break;
      grains(s, rb, { start: at, seconds: 0.002, count: 1, hz: hz * (0.8 + rb() * 0.4), q: 2, gain: gain * 1.5 * (1 - k / (last + 1)), grain: korn * 1.5 });
    }

    // The tail falls silent on its own: a raised cosine over the last 20 ms
    const ende = Math.round(0.02 * RATE);
    for (let i = 0; i < ende; i++) s[n - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
