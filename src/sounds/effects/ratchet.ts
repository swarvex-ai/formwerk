import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;

export const ratchet = defineSound({
  id: "ratchet", category: "effects",
  title: { de: "Knarre", en: "Ratchet" },
  description: {
    de: "Eine Knarre (Ratschenschlüssel) zieht eine Schraube fest: Beim Zurückschwenken springt die Sperrklinke schnell über die Zähne und rattert, beim Ziehen dreht sich die Schraube mit einem leisen Schaben. Für Werkstätten, Garagen, Baustellen und Reparaturen.",
    en: "A socket wrench tightening a bolt: on the swing back the pawl jumps the teeth in a fast rattle of clicks, on the pull the bolt turns with a soft scrape. For workshops, garages, building sites and repairs.",
  },
  params: {
    swings: { type: "integer", min: 1, max: 8, default: 4, label: { de: "Schwünge", en: "Swings" },
      describe: { de: "Wie oft die Knarre hin und her geht: 1 ein kurzes Nachziehen, 4 üblich, 8 eine lange Schraube.", en: "How many times the wrench swings back and forth: 1 a quick nip, 4 usual, 8 a long bolt." } },
    teeth: { type: "integer", min: 24, max: 90, default: 72, label: { de: "Zähne", en: "Teeth" },
      describe: { de: "Zähne des Zahnrads in der Knarre: 24 grob und langsam klackend, 72 üblich, 90 ein feines, schnelles Schnarren.", en: "Teeth on the gear inside the wrench: 24 coarse, slow clacks, 72 usual, 90 a fine, fast buzz." } },
    arc: { type: "number", min: 20, max: 90, step: 5, default: 45, unit: "°", label: { de: "Schwenkwinkel", en: "Swing angle" },
      describe: { de: "Wie weit die Knarre bei jedem Schwung geschwenkt wird: 20° in einer engen Ecke, 45° üblich, 90° mit viel Platz (doppelt so viele Klicks).", en: "How far the wrench swings each time: 20° in a tight corner, 45° usual, 90° with plenty of room (twice as many clicks)." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe der Knarre: 0 eine kleine Bit-Knarre (helle Klicks um 5,5 kHz), 0,4 eine übliche 3/8-Zoll-Knarre, 1 eine schwere 3/4-Zoll-Knarre für Lkw-Räder (tiefere Klicks um 2,2 kHz).", en: "Size of the wrench: 0 a small bit ratchet (bright clicks around 5.5 kHz), 0.4 a common 3/8 inch wrench, 1 a heavy 3/4 inch wrench for truck wheels (deeper clicks around 2.2 kHz)." } },
    load: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Festigkeit", en: "Load" },
      describe: { de: "Wie schwer die Schraube geht: 0 locker (schnelle Züge, kaum Schaben), 0,5 üblich, 1 fest (langsame Züge, lautes Schaben und Knarzen, die letzten Züge werden kürzer).", en: "How hard the bolt turns: 0 loose (quick pulls, hardly a scrape), 0.5 usual, 1 tight (slow pulls, a loud scrape and creak, the last pulls get shorter)." } },
  },
  presets: {
    mechanic: { label: { de: "Mechaniker", en: "Mechanic" }, values: { swings: 5 } },
    "bit-ratchet": { label: { de: "Bit-Knarre", en: "Bit ratchet" }, values: { swings: 6, teeth: 90, arc: 30, size: 0, load: 0.2 } },
    "truck-wheel": { label: { de: "Lkw-Rad", en: "Truck wheel" }, values: { swings: 3, teeth: 36, arc: 80, size: 1, load: 1 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const hz0 = 5500 * 0.4 ** p.size, clicks = Math.max(2, Math.round((p.teeth * p.arc) / 360));
    // One swing: the swing back with its clicks, then the pull that turns the bolt; the last pulls shorten on a tight bolt
    const back = (p.arc / 360) * 1.4, pull = (p.arc / 360) * (1.6 + 1.6 * p.load);
    const plan: { back: number; pull: number }[] = [];
    for (let k = 0; k < p.swings; k++) {
      const end = p.swings > 1 ? k / (p.swings - 1) : 0;
      plan.push({ back, pull: pull * (1 - 0.5 * p.load * end * end) });
    }
    // Long cranking is done faster, so every swing fits into the budget
    const total = plan.reduce((a, s) => a + s.back + s.pull + 0.04, 0.01), fast = Math.min(1, (MAX - 0.12) / total);
    const s = buffer(total * fast + 0.05);
    // One click: the pawl snapping into the next tooth, a bandpassed tick with a short metal ring
    const click = (at: number, hz: number, g: number) => {
      const bp = new Biquad("bandpass", hz, 4), ring = new Osc("sine", r()), ring2 = new Osc("sine", r());
      const i0 = Math.round(at * RATE), n = Math.round(0.02 * RATE), d = 0.0006 + 0.0012 * p.size;
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const t = i / RATE;
        s[i0 + i] += (bp.run(white(r)) * 3 * envelope(t, 0.0001, d) + (ring.next(hz * 1.02) * 0.4 + ring2.next(hz * 2.71) * 0.2) * envelope(t, 0.0002, d * 2.5)) * g;
      }
    };
    let t0 = 0.01;
    for (const sw of plan) {
      const b = sw.back * fast, w = sw.pull * fast;
      // The swing back: the clicks come fast at first and slow down as the hand stops
      for (let c = 0; c < clicks; c++) {
        const u = c / clicks, at = t0 + b * (u + 0.25 * u * u) / 1.25 + (r() - 0.5) * 0.15 * b / clicks;
        click(at, hz0 * (0.96 + 0.08 * r()), 0.55 + 0.3 * r());
      }
      t0 += b + 0.02 * fast;
      // The pull: the bolt turning under load, a low scrape of the threads and a creak of the socket
      const lp = new LowPass(), bp = new Biquad("bandpass", 700 * 0.6 ** p.size, 2), creak = new Osc("saw", r());
      const i0 = Math.round(t0 * RATE), n = Math.round(w * RATE), cHz = 90 + 60 * r();
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const u = i / n, e = Math.sin(Math.PI * u) ** 0.7;
        s[i0 + i] += (bp.run(white(r)) * 0.25 + lp.run(creak.next(cHz * (1 + 0.1 * Math.sin(17 * u))), 900) * 0.08 * p.load) * e * (0.15 + 0.85 * p.load);
      }
      t0 += w + 0.02 * fast;
    }
    // The tail falls silent on its own: a raised cosine over the last 20 ms
    const ende = Math.round(0.02 * RATE);
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
