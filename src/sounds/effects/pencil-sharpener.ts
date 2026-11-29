import { Biquad, buffer, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const pencilSharpener = defineSound({
  id: "pencil-sharpener", category: "effects",
  title: { de: "Bleistift spitzen", en: "Pencil sharpener" },
  description: {
    de: "Ein Bleistift wird gespitzt: im Handspitzer gedreht, mit rauem Schaben der Klinge durch das Holz, oder in der Kurbelspitzmaschine, mit dem schnellen Rattern der Fräse und einem Klicken bei jeder Umdrehung. Am Ende wird der Stift herausgezogen. Für Klassenzimmer, Büros, Zeichen- und Schreib-Apps.",
    en: "A pencil being sharpened: turned in a hand sharpener, with the rough scrape of the blade through the wood, or in a crank sharpener, with the fast rattle of the cutter and a click on every turn. At the end the pencil is pulled out. For classrooms, offices, drawing and writing apps.",
  },
  params: {
    kind: { type: "choice", options: ["hand", "crank"], default: "hand", label: { de: "Spitzer", en: "Sharpener" },
      labels: { hand: { de: "Handspitzer", en: "Hand sharpener" }, crank: { de: "Kurbelspitzer", en: "Crank sharpener" } },
      describe: { de: "Handspitzer: einzelne Drehungen mit Schaben der Klinge (Band um 2-5 kHz). Kurbelspitzer: schnelles Rattern der Fräse (etwa 40 Schläge pro Drehung) und ein Klicken des Getriebes bei jeder Kurbeldrehung.", en: "Hand sharpener: single twists with the blade scraping (band around 2-5 kHz). Crank sharpener: the fast rattle of the cutter (about 40 hits per turn) and a gear click on every turn of the crank." } },
    turns: { type: "integer", min: 2, max: 8, default: 4, label: { de: "Drehungen", en: "Turns" },
      describe: { de: "Wie viele Drehungen: 2 kurz nachspitzen, 4 üblich, 8 einen stumpfen Stift ganz neu spitzen. Bei langsamem Tempo werden sie verkürzt, damit alles in 2,5 s passt.", en: "How many turns: 2 a quick touch-up, 4 usual, 8 a blunt pencil sharpened from scratch. At slow tempos they are shortened so everything fits in 2.5 s." } },
    tempo: { type: "number", min: 1.5, max: 5, step: 0.1, default: 2.5, label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Drehungen pro Sekunde: 1,5 bedächtig, 2,5 üblich mit der Hand, 4-5 flott an der Kurbel.", en: "Turns per second: 1.5 careful, 2.5 usual by hand, 4-5 brisk on a crank." } },
    wood: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Holzhärte", en: "Wood hardness" },
      describe: { de: "Wie hart das Holz ist: 0 weiches Zedernholz, dumpf und leise, 0,5 üblich, 1 hartes Holz oder ein Buntstift, heller und körniger.", en: "How hard the wood is: 0 soft cedar, dull and quiet, 0.5 usual, 1 hard wood or a coloured pencil, brighter and grittier." } },
    finish: { type: "boolean", default: true, label: { de: "Herausziehen", en: "Pull out" },
      describe: { de: "Am Ende wird der Stift mit einem kurzen Reiben und einem leisen Klopfen herausgezogen.", en: "At the end the pencil is pulled out with a short rub and a soft tap." } },
  },
  presets: {
    pencil: { label: { de: "Bleistift", en: "Pencil" }, values: { kind: "hand" } },
    classroom: { label: { de: "Klassenzimmer", en: "Classroom" }, values: { kind: "crank", turns: 6, tempo: 4 } },
    crayon: { label: { de: "Buntstift", en: "Coloured pencil" }, values: { wood: 0.9, turns: 3, tempo: 2 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), crank = p.kind === "crank";
    // Turns start `per` apart and overlap slightly; the pull-out takes the last 0.25 s.
    const room = 2.3 - (p.finish ? 0.25 : 0);
    const per = Math.min(1 / p.tempo, room / (p.turns + 0.1)), len = per * (crank ? 1.08 : 0.85);
    const end = (p.turns - 1) * per + len, tail = 0.06;
    const s = buffer(end + (p.finish ? 0.25 : 0) + tail), n = s.length;
    const lo = 1800 + 1200 * p.wood, hi = lo * 1.9;
    const bp = new Biquad("bandpass", lo, 1.2), body = new Biquad("bandpass", 700, 1.5), lp = new LowPass();
    // Hand: the blade bites in 10 times a second; crank: the cutter's teeth hit 40 times per turn.
    const teeth = crank ? 40 / per : 10;
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      let env = 0, sweep = 0;
      for (let k = 0; k < p.turns; k++) {
        const u = (t - k * per) / len;
        if (u < 0 || u >= 1) continue;
        const w = crank ? Math.min(1, 12 * u, 12 * (1 - u)) * (0.7 + 0.3 * Math.cos(2 * Math.PI * u)) : Math.sin(Math.PI * u) ** 0.7 * (k % 2 ? 0.85 : 1);
        env += w; sweep += w * u;
      }
      if (env === 0) continue;
      const f = lo + (hi - lo) * Math.min(1, sweep / env) * (crank ? 0.3 : 1);
      const teethMod = crank ? 0.35 + 0.65 * Math.max(0, Math.sin(2 * Math.PI * teeth * t)) ** 3 : 0.6 + 0.4 * Math.max(0, Math.sin(2 * Math.PI * teeth * t + 2 * r()));
      const w = white(r);
      const scrape = bp.set(f, 1.2).run(w) * (0.6 + 0.6 * p.wood);
      const knock = body.run(lp.run(w, 2000)) * (crank ? 1.2 : 0.4);
      s[i] = (scrape * 1.5 + knock) * env * teethMod;
    }
    let peak = 0;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(s[i]));
    // Clicks on their own stream: the crank's gear click at every turn, the hand sharpener's grit in hard wood.
    const c = rng(seed + 1), hp = new Biquad("highpass", 3500, 0.8);
    const click = (at: number, ms: number, amp: number, f?: Biquad) => {
      const m = Math.max(2, Math.round(ms * RATE * 0.4)), len = Math.round(ms * RATE);
      const k = new Float32Array(len).map((_, j) => (f ?? hp).run(white(c)) * Math.exp(-j / m));
      let cp = 0;
      for (const v of k) cp = Math.max(cp, Math.abs(v));
      const a0 = Math.round(at * RATE);
      for (let j = 0; j < len && a0 + j < n; j++) s[a0 + j] += (k[j] / (cp || 1)) * amp;
    };
    for (let k = 0; k < p.turns; k++) {
      if (crank) click(k * per + 0.02, 0.004, peak * 0.9);
      const grits = Math.round(p.wood * 6);
      for (let g = 0; g < grits; g++) click(k * per + c() * len, 0.0015 + 0.002 * c(), peak * 0.45 * (0.6 + 0.4 * c()));
    }
    // Pull-out: a short rub falling in pitch, then a soft wooden tap.
    if (p.finish) {
      const t0 = end + 0.02, rub = new Biquad("bandpass", 1500, 2), d = rng(seed + 2);
      const a0 = Math.round(t0 * RATE), m = Math.round(0.12 * RATE);
      for (let j = 0; j < m && a0 + j < n; j++) {
        const u = j / m;
        s[a0 + j] += rub.set(1500 - 700 * u, 2).run(white(d)) * Math.sin(Math.PI * u) * peak * 0.5;
      }
      click(t0 + 0.17, 0.012, peak * 0.55, new Biquad("bandpass", 900, 3));
    }
    return s;
  },
});
