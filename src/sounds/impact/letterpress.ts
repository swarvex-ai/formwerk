import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const letterpress = defineSound({
  id: "letterpress", category: "impact",
  title: { de: "Handpresse", en: "Letterpress" },
  description: {
    de: "Ein Bogen wird auf einer eisernen Handpresse gedruckt: das Fundament mit der Form rumpelt unter den Tiegel, der Bengel wird mit einem kurzen Knarren gezogen, der Tiegel drückt mit einem schweren, dumpfen Schlag und einem Klirren des Eisens auf das Papier, der Bengel schlägt zurück, das Fundament rollt wieder heraus und der Bogen wird abgezogen. Für Druckereien, Zeitungsredaktionen, Werkstätten und Geschichtsspiele.",
    en: "A sheet printed on an iron hand press: the bed with the type rumbles in under the platen, the bar is pulled with a short creak, the platen comes down on the paper with a heavy dull thump and a clank of iron, the bar swings back, the bed rolls out again and the sheet is peeled off. For print shops, newspaper offices, workshops and history games.",
  },
  params: {
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß die Presse ist: 0 eine kleine Tischpresse (heller Schlag um 140 Hz, kurzes Rollen), 0,6 eine übliche Handpresse, 1 eine große eiserne Presse (tiefer Schlag um 60 Hz, langes Rumpeln).", en: "How big the press is: 0 a small tabletop press (brighter thump around 140 Hz, short roll), 0.6 a usual hand press, 1 a large iron press (deep thump around 60 Hz, long rumble)." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie kräftig der Bengel gezogen wird: 0 ein leichter Probeabzug, 0,6 üblich, 1 mit ganzer Kraft (lauterer Schlag, längeres Klirren).", en: "How hard the bar is pulled: 0 a light proof, 0.6 usual, 1 with full strength (louder thump, longer clank)." } },
    tempo: { type: "number", min: 0.7, max: 1.5, step: 0.05, default: 1, label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Wie zügig der Drucker arbeitet: 0,7 bedächtig, 1 üblich, 1,5 eilig.", en: "How briskly the printer works: 0.7 careful, 1 usual, 1.5 in a hurry." } },
    roll: { type: "boolean", default: true, label: { de: "Fundament fahren", en: "Roll the bed" },
      describe: { de: "Ob das Fundament vor dem Druck mit der Kurbel hinein- und danach wieder herausrumpelt. Ohne: nur Ziehen, Schlag und Zurückschlagen.", en: "Whether the bed rumbles in on the crank before the pull and out again after it. Without: only the pull, the thump and the bar swinging back." } },
    peel: { type: "boolean", default: true, label: { de: "Bogen abziehen", en: "Peel the sheet" },
      describe: { de: "Ob am Ende der bedruckte Bogen mit einem Rascheln vom Satz abgezogen wird.", en: "Whether the printed sheet is peeled off the type with a rustle at the end." } },
  },
  presets: {
    "hand-press": { label: { de: "Handpresse", en: "Hand press" }, values: { size: 0.6 } },
    "proof-press": { label: { de: "Tischpresse", en: "Proof press" }, values: { size: 0.15, force: 0.35, tempo: 1.3 } },
    "iron-press": { label: { de: "Eiserne Presse", en: "Iron press" }, values: { size: 0.95, force: 0.85, tempo: 0.8 } },
    pull: { label: { de: "Nur Abzug", en: "Pull only" }, values: { roll: false, peel: false } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), q = 1 / p.tempo;
    const rollLen = (0.35 + 0.3 * p.size) * q;
    const tIn = 0.02, tPull = tIn + (p.roll ? rollLen + 0.08 * q : 0);
    const tHit = tPull + 0.16 * q, tBack = tHit + 0.32 * q;
    const tOut = tBack + 0.12 * q, tPeel = tOut + (p.roll ? rollLen + 0.06 * q : 0.05);
    const s = buffer(Math.max(tHit + 0.9, tBack + 0.17, tPeel + (p.peel ? 0.3 : 0)) + 0.05), n = s.length;
    const add = (t0: number, len: number, f: (t: number, u: number) => number) => {
      const a = Math.round(t0 * RATE), m = Math.round(len * RATE);
      for (let i = 0; i < m && a + i < n; i++) s[a + i] += f(i / RATE, i / m);
    };
    // 1. The bed rolls on its rails: a low wooden rumble with the crank's girth straps ticking, a knock at the stop
    const rumble = (t0: number, dir: number) => {
      const lp = new LowPass(), bp = new Biquad("bandpass", 220 - 90 * p.size, 1.1);
      const tick = 7 + 3 * dir;
      add(t0, rollLen, (t, u) => {
        const w = Math.min(1, u / 0.15, (1 - u) / 0.1);
        const rib = 0.65 + 0.35 * Math.max(0, Math.sin(2 * Math.PI * tick * t * p.tempo)) ** 2;
        return bp.run(lp.run(white(r), 900)) * w * rib * 1.6;
      });
      const stop = new Osc("sine", 0);
      const hz = 330 - 120 * p.size;
      add(t0 + rollLen - 0.01, 0.12, (t) => stop.next(hz) * envelope(t, 0.001, 0.025) * 0.35);
    };
    if (p.roll) rumble(tIn, 0);
    // 2. The bar is pulled: an iron-on-iron creak sliding down
    const creak = new Biquad("bandpass", 760, 6);
    add(tPull, 0.15 * q, (t, u) => creak.set(760 - 240 * u, 6).run(white(r)) * Math.sin(Math.PI * u) * (0.6 + 0.3 * Math.sin(2 * Math.PI * 38 * t)) * 0.9);
    // 3. The platen: a heavy two-mode thump, a paper-and-tympan slap and a clank of iron partials
    const hz = 140 - 80 * p.size, g = 0.55 + 0.6 * p.force;
    const a = new Osc("sine", 0.25), b = new Osc("sine", r()), slap = new Biquad("bandpass", 1300, 0.9);
    const ring = [1150, 1730, 2680, 3910].map((f) => ({ o: new Osc("sine", r()), f: f * (1.15 - 0.3 * p.size) * (0.98 + 0.04 * r()) }));
    const tauRing = 0.08 + 0.14 * p.force;
    add(tHit, 0.9, (t) => {
      const fall = 1 + 0.15 * Math.exp(-t / 0.015);
      let v = a.next(hz * fall) * envelope(t, 0.002, 0.07 + 0.06 * p.size) + b.next(hz * 2.3 * fall) * envelope(t, 0.001, 0.035) * 0.5;
      if (t < 0.04) v += slap.run(white(r)) * envelope(t, 0.0005, 0.006) * 0.8;
      let c = 0;
      for (const [k, x] of ring.entries()) c += x.o.next(x.f) * Math.exp(-t / (tauRing / (1 + 0.4 * k))) / (1 + k);
      return (v + c * 0.22 * envelope(t, 0.001, 1)) * g;
    });
    // 4. The bar swings back against its stop: a wooden knock with a short bright clack
    const knock = new Osc("sine", 0), clack = new Biquad("bandpass", 2300, 1.5);
    add(tBack, 0.15, (t) => knock.next(420) * envelope(t, 0.001, 0.02) * 0.4 + (t < 0.02 ? clack.run(white(r)) * envelope(t, 0.0005, 0.003) * 0.6 : 0));
    // 5. The bed rolls out again
    if (p.roll) rumble(tOut, 1);
    // 6. The sheet is peeled off the type: a rising paper rustle on its own stream
    if (p.peel) {
      const d = rng(seed + 1), hp = new Biquad("bandpass", 3500, 0.9);
      add(tPeel, 0.28, (t, u) => hp.set(2800 + 2200 * u, 0.9).run(white(d)) * Math.sin(Math.PI * u) ** 1.5 * (0.5 + 0.5 * d()) * 0.45);
    }
    return s;
  },
});
