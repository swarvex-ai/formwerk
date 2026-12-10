import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// What the pieces are made of: the tone of the piece, how long it rings, and how bright its click is
const FIGUR = {
  wood: { hz: 900, tau: 0.018, hell: 1 },
  plastic: { hz: 1500, tau: 0.01, hell: 1.4 },
} as const;

export const chessMove = defineSound({
  id: "chess-move", category: "impact",
  title: { de: "Schachzug", en: "Chess move" },
  description: {
    de: "Eine Schachfigur wird gezogen: auf Wunsch erst ein Stück über das Brett geschoben, dann mit einem satten Klack auf ihr Feld gesetzt; beim Schlagen fällt vorher die geschlagene Figur klappernd um. Für Brettspiele, Clubs und Denkspiele.",
    en: "A chess piece is moved: slid across the board a little first if you like, then set down on its square with a solid clack; on a capture, the taken piece topples over with a rattle first. For board games, clubs and puzzle games.",
  },
  params: {
    piece: { type: "choice", options: ["wood", "plastic"], default: "wood", label: { de: "Figuren", en: "Pieces" },
      labels: { wood: { de: "Holz", en: "wood" }, plastic: { de: "Kunststoff", en: "plastic" } },
      describe: { de: "Woraus die Figuren sind: Holz (warmes, sattes Klacken) oder Kunststoff (heller, kürzer und etwas hohl wie bei einem Reiseschach).", en: "What the pieces are made of: wood (a warm, solid clack) or plastic (brighter, shorter and a little hollow, like a travel set)." } },
    board: { type: "number", min: 120, max: 500, step: 1, default: 240, unit: "Hz", label: { de: "Brett", en: "Board" },
      describe: { de: "Ton des Bretts, das mitschwingt: 140 Hz ein dicker Turniertisch, 240 Hz ein übliches Holzbrett, 450 Hz eine dünne Klappkassette.", en: "Tone of the board that rings along: 140 Hz a thick tournament table, 240 Hz a usual wooden board, 450 Hz a thin folding case." } },
    felt: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Filz", en: "Felt" },
      describe: { de: "Wie dick der Filz unter dem Fuß der Figur ist: 0 kein Filz (hartes, helles Klicken), 0,6 üblicher Filz, 1 dicker Filz (ein weiches, dumpfes Pochen).", en: "How thick the felt under the piece's base is: 0 no felt (a hard, bright click), 0.6 usual felt, 1 thick felt (a soft, dull thud)." } },
    slide: { type: "number", min: 0, max: 0.4, step: 0.01, default: 0, unit: "s", label: { de: "Schieben", en: "Slide" },
      describe: { de: "Wie lange die Figur vorher über das Brett geschoben wird: 0 hochgehoben und abgesetzt, 0,15 s ein kurzes Schieben, 0,4 s quer über das halbe Brett.", en: "How long the piece is slid over the board first: 0 lifted and set down, 0.15 s a short slide, 0.4 s across half the board." } },
    capture: { type: "boolean", default: false, label: { de: "Schlagen", en: "Capture" },
      describe: { de: "Ob eine Figur geschlagen wird: dann kippt sie vorher mit zwei, drei Klappern um, bevor die ziehende Figur auf ihr Feld gesetzt wird.", en: "Whether a piece is captured: it then topples over with two or three rattles before the moving piece is set down on its square." } },
  },
  presets: {
    club: { label: { de: "Schachclub", en: "Chess club" }, values: { piece: "wood", board: 240, felt: 0.6, slide: 0 } },
    blitz: { label: { de: "Blitzpartie", en: "Blitz" }, values: { piece: "wood", board: 160, felt: 0.3, slide: 0, capture: true } },
    "travel-set": { label: { de: "Reiseschach", en: "Travel set" }, values: { piece: "plastic", board: 450, felt: 0, slide: 0.12 } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), fig = FIGUR[p.piece as keyof typeof FIGUR], weich = p.felt;
    // The order: the taken piece topples first, then the moving piece slides and lands
    const kippen = p.capture ? 0.2 : 0, setzen = 0.01 + kippen + p.slide;
    const s = buffer(setzen + 0.3);

    // One contact: the piece's own short ring, a click that the felt rounds off, and the board answering below
    const stoss = (t0: number, laut: number, brett: number) => {
      const at = Math.round(t0 * RATE), klick = new Biquad("bandpass", (2800 + 1500 * r()) * fig.hell * (1 - 0.45 * weich), 3);
      const o = new Osc("sine", r()), b = new Osc("sine", r()), b2 = new Osc("sine", r());
      const f = fig.hz * (0.92 + 0.16 * r()), fb = p.board * (0.97 + 0.06 * r()), tauB = 0.03 + 0.03 * (p.board < 200 ? 1 : 0.5);
      for (let i = 0; i < 0.28 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        let x = klick.run(white(r)) * envelope(t, 0.0002 + 0.0015 * weich, 0.004 + 0.004 * weich) * 2.2 * (1 - 0.75 * weich);
        x += o.next(f) * envelope(t, 0.0005 + 0.001 * weich, fig.tau * (1 - 0.5 * weich)) * 0.6 * (1 - 0.6 * weich);
        x += (b.next(fb) + 0.4 * b2.next(fb * 2.6)) * envelope(t, 0.001 + 0.002 * weich, tauB) * brett * (0.5 + 0.5 * weich);
        s[at + i] += x * laut;
      }
    };

    // The capture: the taken piece is knocked over, its head hits the board, it rocks once more and rolls a little
    if (p.capture) {
      stoss(0.01, 0.55, 0.5);
      stoss(0.06 + 0.02 * r(), 0.75, 0.8);
      stoss(0.13 + 0.02 * r(), 0.35, 0.5);
    }

    // The slide: felt rubbing over the lacquered board, a soft, low hiss that swells and stops as the piece lands
    if (p.slide > 0) {
      const at = Math.round((setzen - p.slide) * RATE), m = Math.round(p.slide * RATE);
      const reiben = new Biquad("bandpass", 900 + 1800 * (1 - weich), 0.8), lp = new LowPass(), kante = 4000 - 2500 * weich;
      for (let i = 0; i < m && at + i < s.length; i++) {
        const u = i / m, huelle = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7;
        s[at + i] += lp.run(reiben.run(white(r)), kante) * huelle * (0.6 - 0.25 * weich);
      }
    }

    // The move itself: one firm set-down, with a faint second touch as the base settles
    stoss(setzen, 1, 1);
    stoss(setzen + 0.012 + 0.006 * r(), 0.18, 0.3);
    return s;
  },
});
