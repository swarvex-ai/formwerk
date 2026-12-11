import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The impact budget is 4 s: more chops than fit at the chosen pace are left out.
const LAENGSTE = 3.6;

export const axeChop = defineSound({
  id: "axe-chop", category: "impact",
  title: { de: "Axthieb", en: "Axe chop" },
  description: {
    de: "Eine Axt schlägt in Holz: ein dumpfer, satter Hieb mit dem hellen Biss der Schneide, am Baumstamm mit nachklingendem Stamm, auf dem Hackklotz zum Schluss das Krachen, wenn das Scheit aufspringt, und die zwei Hälften, die zu Boden fallen. Auf Wunsch mit dem Zischen des Ausholens vor jedem Hieb. Für Holzfäller, Wald, Bauernhof, Lager und Überlebensspiele.",
    en: "An axe biting into wood: a dull, full chop with the bright bite of the blade, on a tree trunk with the trunk ringing on, on a chopping block ending in the crack as the log splits open and the two halves falling to the ground. Optionally with the swish of the swing before each chop. For lumberjacks, forests, farms, camps and survival games.",
  },
  params: {
    target: { type: "choice", options: ["tree", "block"], default: "tree", label: { de: "Ziel", en: "Target" },
      labels: { tree: { de: "Baumstamm", en: "Tree trunk" }, block: { de: "Hackklotz", en: "Chopping block" } },
      describe: { de: "Worauf gehackt wird: Baumstamm ein tiefer Hieb, der Stamm klingt kurz nach; Hackklotz ein trockener, kürzerer Hieb, beim letzten springt das Scheit krachend auf und die Hälften fallen.", en: "What is chopped: tree trunk a deep chop, the trunk rings on briefly; chopping block a dry, shorter chop, at the last one the log cracks open and the halves fall." } },
    chops: { type: "number", min: 1, max: 5, step: 1, default: 3, label: { de: "Hiebe", en: "Chops" },
      describe: { de: "Wie viele Hiebe: 1 ein einzelner Schlag, 3 eine kurze Folge, 5 ein Holzfäller bei der Arbeit; was bei diesem Takt nicht in 3,6 s passt, entfällt.", en: "How many chops: 1 a single blow, 3 a short run, 5 a lumberjack at work; whatever does not fit into 3.6 s at this pace is left out." } },
    pace: { type: "number", min: 0.5, max: 1.4, step: 0.05, default: 0.85, unit: "s", label: { de: "Takt", en: "Pace" },
      describe: { de: "Zeit von Hieb zu Hieb: 0,5 s hastiges Anfeuerholz-Hacken, 0,85 s ein ruhiger Rhythmus, 1,4 s weit ausgeholte Hiebe an einem dicken Stamm.", en: "Time from chop to chop: 0.5 s hasty kindling chopping, 0.85 s a steady rhythm, 1.4 s wide swings at a thick trunk." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Holzstärke", en: "Wood size" },
      describe: { de: "Wie dick das Holz ist: 0 ein dünner Ast oder Anfeuerholz, hell um 400 Hz; 0,6 ein Scheit oder junger Baum; 1 ein mächtiger Stamm, tief um 130 Hz und länger nachklingend.", en: "How thick the wood is: 0 a thin branch or kindling, bright around 400 Hz; 0.6 a log or young tree; 1 a mighty trunk, deep around 130 Hz and ringing on longer." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Wucht", en: "Force" },
      describe: { de: "Wie kräftig geschlagen wird: 0 ein leichter Hieb, die Schneide beißt kaum; 0,7 ein kräftiger Schlag; 1 ein voller Schwung mit lautem, hartem Biss.", en: "How hard the blow is: 0 a light chop, the blade barely bites; 0.7 a strong blow; 1 a full swing with a loud, hard bite." } },
    swing: { type: "boolean", default: true, label: { de: "Ausholen", en: "Swing" },
      describe: { de: "Ob vor jedem Hieb das Zischen der Axt durch die Luft zu hören ist, ein kurzes, ansteigendes Rauschen.", en: "Whether the swish of the axe through the air is heard before each chop, a short rising whoosh." } },
  },
  presets: {
    "felling-a-tree": { label: { de: "Baum fällen", en: "Felling a tree" }, values: { target: "tree", chops: 4, pace: 0.95, size: 0.9, force: 0.85 } },
    "splitting-logs": { label: { de: "Holz spalten", en: "Splitting logs" }, values: { target: "block", chops: 1, size: 0.55, force: 0.9 } },
    kindling: { label: { de: "Anfeuerholz hacken", en: "Chopping kindling" }, values: { target: "block", chops: 3, pace: 0.55, size: 0.1, force: 0.45, swing: false } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), baum = p.target === "tree", vorlauf = p.swing ? 0.16 : 0.01;
    // the halves of a split log need about 0.5 s to fall and settle; a thick trunk rings on for up to 0.5 s
    const nachlauf = baum ? 0.3 + 0.2 * p.size : 0.6;
    const n = Math.max(1, Math.min(Math.round(p.chops), Math.floor((LAENGSTE - vorlauf - nachlauf) / p.pace) + 1));
    const s = buffer(vorlauf + (n - 1) * p.pace + nachlauf);
    // the wood's own pitch: a thin branch rings high, a thick trunk low; a block is drier and damps faster
    const f0 = 400 - 270 * p.size, tau = baum ? 0.035 + 0.05 * p.size : 0.02 + 0.025 * p.size;
    for (let k = 0; k < n; k++) {
      const hieb = vorlauf + k * p.pace + 0.03 * (r() - 0.5) * (k ? 1 : 0), a = Math.round(hieb * RATE);
      const kraft = (0.55 + 0.45 * p.force) * (0.88 + 0.12 * r()), letzter = k === n - 1;
      // 1. The swing: noise through a band-pass sweeping up from 300 to 1100 Hz in the last 0.14 s before the blow
      if (p.swing) {
        const bp = new Biquad("bandpass", 300, 1.4), lang = 0.14;
        for (let j = 0; j < lang * RATE; j++) {
          const x = j / (lang * RATE), i = a - Math.round(lang * RATE) + j;
          if (i < 0) continue;
          bp.set(300 + 800 * x * x, 1.4);
          s[i] += bp.run(white(r)) * Math.sin(Math.PI * Math.min(1, x * 1.15)) ** 2 * 0.8 * (0.5 + 0.5 * p.force);
        }
      }
      // 2. The bite: a short bright crack of the edge cutting the fibres, harder with more force
      const biss = new Biquad("highpass", 1800 + 1400 * p.force, 0.8), kling = new Osc("sine", r()), hzKling = 2400 + 600 * r();
      for (let j = 0; j < 0.03 * RATE && a + j < s.length; j++) {
        const t = j / RATE;
        s[a + j] += biss.run(white(r)) * envelope(t, 0.0003, 0.004 + 0.003 * p.force) * 1.6 * kraft;
        s[a + j] += kling.next(hzKling) * envelope(t, 0.0005, 0.006) * 0.12 * kraft;
      }
      // 3. The body: the wood's modes and a low, damped thud of the blow, slightly falling as the edge sinks in
      const m1 = new Osc("sine", 0.25), m2 = new Osc("sine", r()), m3 = new Osc("sine", r()), dumpf = new LowPass();
      const hz = f0 * (0.95 + 0.1 * r()), laengs = tau * 7;
      for (let j = 0; j < laengs * RATE && a + j < s.length; j++) {
        const t = j / RATE, fall = 1 + 0.08 * Math.exp(-t / 0.01);
        s[a + j] += (m1.next(hz * fall) * envelope(t, 0.0015, tau) + m2.next(hz * 2.31 * fall) * envelope(t, 0.001, tau * 0.45) * 0.45
          + m3.next(hz * 3.93 * fall) * envelope(t, 0.001, tau * 0.25) * 0.25) * 0.9 * kraft;
        s[a + j] += dumpf.run(white(r), 220 + 200 * (1 - p.size)) * envelope(t, 0.001, 0.025 + 0.02 * p.size) * 2.2 * kraft;
      }
      // 4. On the block the last chop splits the log: a dry crack a moment after the blow, then the two halves land
      if (!baum && letzter) {
        const riss = Math.round((hieb + 0.035) * RATE), hp = new Biquad("bandpass", 1500 + 900 * (1 - p.size), 0.7);
        for (let j = 0; j < 0.05 * RATE && riss + j < s.length; j++) s[riss + j] += hp.run(white(r)) * envelope(j / RATE, 0.0006, 0.009) * 1.3 * kraft;
        for (const [nach, laut] of [[0.2 + 0.04 * r(), 0.8], [0.29 + 0.05 * r(), 0.65], [0.37 + 0.04 * r(), 0.3]]) {
          const b = Math.round((hieb + nach) * RATE), o = new Osc("sine", r()), lp = new LowPass(), hzS = f0 * (1.1 + 0.3 * r());
          for (let j = 0; j < 0.12 * RATE && b + j < s.length; j++) {
            const t = j / RATE;
            s[b + j] += (o.next(hzS) * 0.6 + lp.run(white(r), 450)) * envelope(t, 0.0008, 0.018) * laut * kraft;
          }
        }
      }
    }
    return s;
  },
});
