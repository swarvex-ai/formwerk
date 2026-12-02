import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const dartHit = defineSound({
  id: "dart-hit", category: "impact",
  title: { de: "Dartpfeil trifft", en: "Dart hit" },
  description: {
    de: "Ein Dartpfeil zischt heran und schlägt mit einem kurzen, dumpfen Tock in die Scheibe; danach zittert er mit einem leisen Schnarren nach. Von der Sisalscheibe im Pub bis zum Brett aus Holz; auch für Wurfmesser und Pfeile, die in Holz stecken bleiben.",
    en: "A dart hisses in and strikes the board with a short, dull thock, then quivers with a faint buzz. From a sisal board in a pub to a wooden plank; also for throwing knives and arrows that stick in wood.",
  },
  params: {
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Wucht", en: "Force" },
      describe: { de: "Wie hart der Pfeil einschlägt: 0 locker geworfen, ein weiches Tock; 0,6 ein normaler Wurf; 1 mit voller Kraft, ein scharfer Schlag mit hellem Anriss.", en: "How hard the dart strikes: 0 tossed lightly, a soft thock; 0.6 a normal throw; 1 thrown hard, a sharp hit with a bright edge." } },
    board: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Scheibe", en: "Board" },
      describe: { de: "Woraus die Scheibe ist: 0 gepresstes Sisal, ein dumpfer, kurzer Tock um 160 Hz; 0,5 Kork; 1 ein Holzbrett, ein hohles Klopfen um 420 Hz, das kurz nachklingt.", en: "What the board is made of: 0 pressed sisal, a dull, short thock around 160 Hz; 0.5 cork; 1 a wooden plank, a hollow knock around 420 Hz that rings briefly." } },
    wobble: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Nachzittern", en: "Wobble" },
      describe: { de: "Wie lange der steckende Pfeil nachzittert, ein leises Schnarren, das schneller wird und verklingt: 0 gar nicht, 0,5 etwa 0,25 s, 1 etwa 0,5 s.", en: "How long the stuck dart quivers, a faint buzz that speeds up and fades: 0 not at all, 0.5 about 0.25 s, 1 about 0.5 s." } },
    flight: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Flug", en: "Flight" },
      describe: { de: "Wie lange man den Pfeil vor dem Einschlag heranzischen hört: 0 gar nicht, nur der Einschlag; 0,4 etwa 0,1 s; 1 etwa 0,25 s.", en: "How long the dart is heard hissing in before the hit: 0 not at all, only the hit; 0.4 about 0.1 s; 1 about 0.25 s." } },
  },
  presets: {
    bullseye: { label: { de: "Volltreffer", en: "Bullseye" }, values: { force: 0.7, board: 0.1, wobble: 0.6, flight: 0.4 } },
    soft: { label: { de: "Locker geworfen", en: "Soft toss" }, values: { force: 0.2, board: 0, wobble: 0.3, flight: 0.2 } },
    plank: { label: { de: "Holzbrett", en: "Wooden plank" }, values: { force: 0.8, board: 1, wobble: 0.9, flight: 0.6 } },
    knife: { label: { de: "Wurfmesser", en: "Throwing knife" }, values: { force: 1, board: 0.8, wobble: 1, flight: 0.8 } },
  },
  loop: false, maxSeconds: 1.2,
  build(p, seed) {
    const r = rng(seed), vor = p.flight > 0 ? 0.02 + 0.23 * p.flight : 0.005, kraft = 0.4 + 0.6 * p.force;
    const zittern = p.wobble > 0 ? 0.03 + 0.47 * p.wobble : 0, nach = Math.max(0.15 + 0.1 * p.board, 0.04 + zittern + 0.05);
    const s = buffer(vor + nach), at = Math.round(vor * RATE);
    // 1. The flight: a band-passed hiss that swells and rises as the dart comes close
    if (p.flight > 0) {
      const bp = new Biquad("bandpass", 2500, 1.6);
      for (let i = 0; i < at; i++) {
        const x = i / at;
        bp.set(1800 + 2200 * x * x, 1.6);
        s[i] += bp.run(white(r)) * x ** 3 * (0.25 + 0.25 * p.force);
      }
    }
    // 2. The hit: a body thump of the board, a bright tick of the point and a short crunch of the fibres
    const hz = (160 + 260 * p.board) * (0.97 + 0.06 * r()), tau = 0.008 + 0.03 * p.board * p.board;
    const a = new Osc("sine", 0.25), b = new Osc("sine", r()), tick = new Biquad("bandpass", 3000 + 2500 * p.force, 1.2);
    const faser = new LowPass(), faser2 = new LowPass();
    for (let i = 0; at + i < s.length; i++) {
      const t = i / RATE, fall = 1 + 0.25 * Math.exp(-t / 0.004);
      s[at + i] += (a.next(hz * fall) * envelope(t, 0.0008, tau) + b.next(hz * 2.7 * fall) * envelope(t, 0.0005, tau * 0.4) * 0.5 * p.board) * kraft;
      if (t < 0.03) s[at + i] += tick.run(white(r)) * envelope(t, 0.0002, 0.0015 + 0.001 * p.force) * (0.4 + 1.2 * p.force) * kraft;
      if (t < 0.08) s[at + i] += faser2.run(faser.run(white(r), 2200 - 1200 * p.board), 2000) * envelope(t, 0.001, 0.006 + 0.008 * (1 - p.board)) * 2.2 * (1 - 0.6 * p.board) * kraft;
    }
    // 3. The quiver: the flights buzz as the dart swings, 18 Hz rising to 32 Hz, each swing a soft rattle
    if (zittern > 0) {
      const w = new Biquad("bandpass", 1200 + 600 * p.board, 2.5), start = at + Math.round(0.012 * RATE);
      let phase = 0;
      for (let i = 0; start + i < s.length; i++) {
        const t = i / RATE, x = Math.min(1, t / zittern);
        phase += (18 + 14 * x) / RATE;
        const puls = Math.max(0, Math.sin(2 * Math.PI * phase)) ** 4;
        s[start + i] += w.run(white(r)) * puls * Math.exp(-t / (zittern * 0.35)) * 3 * kraft;
      }
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
