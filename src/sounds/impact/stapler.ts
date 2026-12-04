import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const BAUART = {
  desk: { hz: 170, tau: 0.03, klick: 3400, body: 1 },
  plier: { hz: 0, tau: 0, klick: 4200, body: 0 },
  heavy: { hz: 120, tau: 0.05, klick: 2600, body: 1.4 },
} as const;
const TAKT = 0.55;

export const stapler = defineSound({
  id: "stapler", category: "impact",
  title: { de: "Hefter", en: "Stapler" },
  description: {
    de: "Ein Hefter wird heruntergedrückt: ein kurzes Knirschen, wenn die Klammer durch das Papier geht, ein heller Metallklick an der Biegeplatte, ein dumpfer Schlag auf den Tisch und auf Wunsch das Zurückfedern des Oberteils. Für Büros, Schulen, Bürokratie und Papierkram in Spielen und Apps.",
    en: "A stapler pressed down: a short crunch as the staple goes through the paper, a bright metal click on the anvil, a dull knock on the desk and, if wanted, the top springing back up. For offices, schools, bureaucracy and paperwork in games and apps.",
  },
  params: {
    staples: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Klammern", en: "Staples" },
      describe: { de: "Wie viele Klammern nacheinander: 1 ein Brief, 3 ein Stapel Formulare.", en: "How many staples in a row: 1 one letter, 3 a pile of forms." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Wucht", en: "Force" },
      describe: { de: "Wie hart der Hefter gedrückt wird: 0 ein sanfter Druck, 0,6 üblich, 1 mit der Faust geschlagen.", en: "How hard the stapler is pressed: 0 a gentle press, 0.6 usual, 1 banged with the fist." } },
    sheets: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Papierstärke", en: "Sheets" },
      describe: { de: "Wie dick der Stapel ist: 0 zwei Blätter (kurz und hell), 0,3 etwa zehn Blätter, 1 ein dicker Stapel (längeres, dumpferes Knirschen).", en: "How thick the stack is: 0 two sheets (short and bright), 0.3 about ten sheets, 1 a thick stack (longer, duller crunch)." } },
    kind: { type: "choice", options: ["desk", "plier", "heavy"], default: "desk",
      label: { de: "Bauart", en: "Kind" },
      labels: {
        desk: { de: "Tischhefter", en: "Desk" },
        plier: { de: "Heftzange", en: "Plier" },
        heavy: { de: "Blockhefter", en: "Heavy duty" },
      },
      describe: { de: "Welcher Hefter: Tischhefter auf dem Tisch (Schlag um 170 Hz), Heftzange in der Hand (nur Klick, kein Tisch), Blockhefter groß und schwer (tieferer Schlag um 120 Hz, dunklerer Klick).", en: "Which stapler: desk on the desk (knock around 170 Hz), plier held in the hand (only the click, no desk), heavy duty large and heavy (lower knock around 120 Hz, darker click)." } },
    spring: { type: "boolean", default: true, label: { de: "Zurückfedern", en: "Spring back" },
      describe: { de: "Ob das Oberteil nach dem Heften hörbar zurückfedert, ein leiseres Klacken etwa 0,15 s später.", en: "Whether the top springs back audibly after stapling, a softer clack about 0.15 s later." } },
  },
  presets: {
    office: { label: { de: "Büro", en: "Office" }, values: { staples: 1 } },
    "form-pile": { label: { de: "Formularstapel", en: "Form pile" }, values: { staples: 3, force: 0.8 } },
    "heavy-duty": { label: { de: "Blockhefter", en: "Heavy duty" }, values: { kind: "heavy", sheets: 0.9, force: 0.9 } },
    plier: { label: { de: "Heftzange", en: "Plier" }, values: { kind: "plier", sheets: 0.1, spring: false } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed);
    const b = BAUART[p.kind];
    const kraft = 0.5 + 0.7 * p.force;
    const s = buffer(0.05 + (p.staples - 1) * TAKT + 0.5);
    for (let k = 0; k < p.staples; k++) {
      const hit = 0.05 + k * TAKT * (1 + 0.08 * (r() - 0.5));
      const g = kraft * (0.9 + 0.2 * r());
      // 1. Knirschen: die Klammer geht durch das Papier, länger und dumpfer bei dickem Stapel
      const lang = 0.008 + 0.025 * p.sheets;
      const knirsch = new Biquad("bandpass", 5200 - 2600 * p.sheets, 0.9);
      const at0 = Math.round((hit - lang) * RATE);
      for (let i = 0; i < lang * RATE; i++) {
        const t = i / RATE, x = t / lang;
        s[at0 + i] += knirsch.run(white(r)) * (0.3 + 0.7 * x) * (0.7 + 0.6 * r()) * 0.5 * g;
      }
      // 2. Klick an der Biegeplatte: zwei kurze Metallmoden und ein Knack
      const at = Math.round(hit * RATE);
      const m1 = new Osc("sine", r()), m2 = new Osc("sine", r());
      const knack = new Biquad("highpass", 2500, 0.7);
      const f = b.klick * (0.96 + 0.08 * r());
      for (let i = 0; i < 0.06 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += (m1.next(f) * envelope(t, 0.0003, 0.007) * 0.35 + m2.next(f * 1.53) * envelope(t, 0.0003, 0.004) * 0.25) * g;
        if (t < 0.01) s[at + i] += knack.run(white(r)) * envelope(t, 0.0002, 0.0015) * 0.8 * g;
      }
      // 3. Schlag auf den Tisch (nicht bei der Heftzange)
      if (b.body > 0) {
        const a = new Osc("sine", 0.25);
        for (let i = 0; i < 0.3 * RATE && at + i < s.length; i++) {
          const t = i / RATE, fall = 1 + 0.12 * Math.exp(-t / 0.01);
          s[at + i] += a.next(b.hz * fall) * envelope(t, 0.0015, b.tau) * 0.7 * b.body * g;
        }
      }
      // 4. Zurückfedern: ein leiseres Klacken und ein kurzes Federsingen
      if (p.spring) {
        const at2 = Math.round((hit + 0.13 + 0.04 * r()) * RATE);
        const clack = new Biquad("bandpass", 2200, 1.4);
        const feder = new Osc("sine", r());
        const fh = 1300 + 300 * r();
        for (let i = 0; i < 0.12 * RATE && at2 + i < s.length; i++) {
          const t = i / RATE;
          s[at2 + i] += clack.run(white(r)) * envelope(t, 0.0005, 0.004) * 0.45 * g;
          s[at2 + i] += feder.next(fh) * envelope(t, 0.002, 0.03) * 0.08 * g;
        }
      }
    }
    return s;
  },
});
