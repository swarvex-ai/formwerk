import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the impact category (tests/core/sounds.test.ts). */
const MAX = 4;
// What sounds after the last hit: nothing, a score bell per hit, or the knocker of a free game against the cabinet
const GLOCKE = ["none", "chime", "knocker"] as const;

export const pinballBumper = defineSound({
  id: "pinball-bumper", category: "impact",
  title: { de: "Flipper-Bumper", en: "Pinball bumper" },
  description: {
    de: "Die Kugel eines Flippers springt zwischen den Pilzen hin und her: bei jedem Treffer ein helles Klicken, der dumpfe Schlag der Spule mit kurzem Brummen und auf Wunsch eine kleine Punkteglocke; zum Schluss kann der Knocker gegen das Gehäuse schlagen. Für Spielhallen, Kneipen und Geschicklichkeitsspiele.",
    en: "The ball of a pinball machine bounces between the bumpers: each hit a bright click, the dull bang of the coil with a short buzz and, if you like, a small score bell; at the end the knocker can bang against the cabinet. For arcades, pubs and games of skill.",
  },
  params: {
    hits: { type: "integer", min: 1, max: 8, default: 3, label: { de: "Treffer", en: "Hits" },
      describe: { de: "Wie oft die Kugel einen Pilz trifft: 1 ein einzelner Treffer, 3 ein kurzes Hin und Her, 8 eine lange Serie zwischen drei Pilzen.", en: "How often the ball hits a bumper: 1 a single hit, 3 a short back and forth, 8 a long run between three bumpers." } },
    gap: { type: "number", min: 0.08, max: 0.4, step: 0.01, default: 0.18, unit: "s", label: { de: "Abstand", en: "Gap" },
      describe: { de: "Wie viel Zeit zwischen zwei Treffern vergeht: 0,08 s ein schnelles Rattern eng stehender Pilze, 0,18 s üblich, 0,4 s die Kugel rollt weit über das Spielfeld.", en: "How much time passes between two hits: 0.08 s a fast rattle of close bumpers, 0.18 s usual, 0.4 s the ball rolls far across the playfield." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Kraft", en: "Force" },
      describe: { de: "Wie kräftig die Spulen schlagen: 0 ein leises, altes Gerät, 0,6 ein üblicher Flipper, 1 laut und hart mit langem Brummen.", en: "How hard the coils strike: 0 a quiet, old machine, 0.6 a usual pinball machine, 1 loud and hard with a long buzz." } },
    bell: { type: "choice", options: ["none", "chime", "knocker"], default: "chime", label: { de: "Glocke", en: "Bell" },
      labels: { none: { de: "keine", en: "none" }, chime: { de: "Punkteglocke", en: "score chime" }, knocker: { de: "Knocker", en: "knocker" } },
      describe: { de: "Was zu den Treffern klingt: keine Glocke, eine kleine Punkteglocke bei jedem Treffer, oder nach dem letzten Treffer der laute Schlag des Knockers gegen das Holzgehäuse (ein Freispiel).", en: "What sounds with the hits: no bell, a small score bell with every hit, or after the last hit the loud bang of the knocker against the wooden cabinet (a free game)." } },
    roll: { type: "boolean", default: true, label: { de: "Rollen", en: "Roll" },
      describe: { de: "Zwischen den Treffern ist leise das Rollen der Stahlkugel über das Spielfeld zu hören.", en: "Between the hits you hear the steel ball rolling quietly over the playfield." } },
  },
  presets: {
    "bumper-frenzy": { label: { de: "Pilz-Gewitter", en: "Bumper frenzy" }, values: { hits: 8, gap: 0.09, force: 0.8 } },
    "free-game": { label: { de: "Freispiel", en: "Free game" }, values: { hits: 2, gap: 0.3, bell: "knocker" } },
    "old-machine": { label: { de: "Altes Gerät", en: "Old machine" }, values: { hits: 4, gap: 0.24, force: 0.2, roll: false } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), kr = p.force, art = GLOCKE.indexOf(p.bell as (typeof GLOCKE)[number]);
    // The hits come at the gap, each a little early or late; the last one is followed by the bell or knocker
    const zeiten: number[] = [];
    let t = 0.02;
    for (let k = 0; k < p.hits; k++) { zeiten.push(t); t += p.gap * (0.85 + 0.3 * r()); }
    const letzter = zeiten[zeiten.length - 1], klopf = letzter + 0.12;
    const tail = art === 2 ? 0.12 + 0.35 : art === 1 ? 0.5 : 0.2;
    const s = buffer(Math.min(MAX, letzter + tail));
    const add = (t0: number, len: number, f: (t: number) => number) => {
      const a = Math.round(t0 * RATE);
      for (let i = 0; i < len * RATE && a + i < s.length; i++) s[a + i] += f(i / RATE);
    };
    // The steel ball rolls over the playfield between the hits: a low rumble with a faint metallic hiss
    if (p.roll && p.hits > 1) {
      const tief = new LowPass(), hell = new Biquad("bandpass", 3000, 1.5), wellig = new Osc("sine", r());
      add(zeiten[0] + 0.01, letzter - zeiten[0], () => (tief.run(white(r), 350) * 0.5 + hell.run(white(r)) * 0.05)
        * (0.75 + 0.25 * wellig.next(23)) * (0.3 + 0.2 * kr));
    }
    for (let k = 0; k < zeiten.length; k++) {
      const t0 = zeiten[k], laut = (0.45 + 0.55 * kr) * (k === 0 ? 1 : 0.75 + 0.25 * r());
      // 1. The ball meets the rubber ring of the bumper: a sharp click with a short rubbery blip
      const klick = new Biquad("bandpass", 3600, 1.3), blip = new Osc("sine", r());
      add(t0, 0.02, (x) => laut * (klick.run(white(r)) * envelope(x, 0.0002, 0.0015) * 2.2 + blip.next(700) * envelope(x, 0.0003, 0.005) * 0.3));
      // 2. The coil fires 4 ms later: a dull thump that sinks in pitch, a mechanical clack and the buzz of the coil
      const thump = new Osc("sine", 0), klack = new Biquad("bandpass", 1600, 1.2), summ = new Osc("saw", r()), summLP = new LowPass();
      const buzz = 0.025 + 0.03 * kr;
      add(t0 + 0.004, 0.2, (x) => laut * (thump.next(95 - 25 * Math.min(1, x / 0.05)) * envelope(x, 0.001, 0.04) * 0.9
        + klack.run(white(r)) * envelope(x, 0.0003, 0.008) * 1.6
        + summLP.run(summ.next(120), 900) * Math.min(1, x / 0.003) * Math.max(0, 1 - x / buzz) * 0.35));
      // 3. The score chime: a small bell with three partials that rings on for a moment
      if (art === 1) {
        const f = 1250 * (0.99 + 0.02 * r()), g1 = new Osc("sine", r()), g2 = new Osc("sine", r()), g3 = new Osc("sine", r());
        add(t0 + 0.008, 0.5, (x) => laut * (g1.next(f) * envelope(x, 0.0005, 0.12) * 0.32
          + g2.next(f * 2.76) * envelope(x, 0.0005, 0.06) * 0.16 + g3.next(f * 5.4) * envelope(x, 0.0005, 0.025) * 0.08));
      }
    }
    // The knocker: a hammer bangs against the inside of the wooden cabinet, a deep boom with a hollow knock
    if (art === 2) {
      const boom = new Osc("sine", 0), dumpf = new LowPass(), holz = new Biquad("bandpass", 700, 3);
      add(klopf, 0.35, (x) => (0.6 + 0.4 * kr) * (boom.next(62) * envelope(x, 0.001, 0.08) * 1.1
        + dumpf.run(white(r), 400) * envelope(x, 0.0005, 0.03) * 1.2 + holz.run(white(r)) * envelope(x, 0.0003, 0.02) * 2.5));
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
