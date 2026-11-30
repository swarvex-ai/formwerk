import { semitones } from "../../core/audio";
import { rng } from "../../core/rng";
import { voice, type VoiceKey } from "../../core/voice";
import { defineSound } from "../define";

export const gull = defineSound({
  id: "gull", category: "voice",
  title: { de: "Möwe", en: "Gull" },
  description: {
    de: "Eine Möwe ruft über dem Hafen: ein langes, klagendes „Kiau“, dann kürzere und schnellere Rufe wie ein Lachen. Für Küsten, Häfen, Leuchttürme und Strände.",
    en: "A gull calling over the harbour: a long wailing “kyow”, then shorter and faster calls like a laugh. For coasts, harbours, lighthouses and beaches.",
  },
  params: {
    calls: { type: "integer", min: 1, max: 6, default: 4, label: { de: "Rufe", en: "Calls" },
      describe: { de: "Wie viele Rufe hintereinander: 1 ein einzelner Schrei, 4 ein normaler Ruf, 6 ein langes Gelächter.", en: "How many calls in a row: 1 a single cry, 4 a normal call, 6 a long laugh." } },
    pitch: { type: "number", min: -6, max: 6, step: 1, default: 0, label: { de: "Tonhöhe (Halbtöne)", en: "Pitch (semitones)" },
      describe: { de: "Höher oder tiefer als der Grundton von etwa 800 Hz, in Halbtönen: −5 eine große Mantelmöwe, 0 eine Silbermöwe, +5 eine kleine Lachmöwe.", en: "Higher or lower than the base of about 800 Hz, in semitones: −5 a great black-backed gull, 0 a herring gull, +5 a small black-headed gull." } },
    length: { type: "number", min: 0.2, max: 0.45, step: 0.01, default: 0.38, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Dauer des ersten, längsten Rufs: 0,25 s kurz und hastig, 0,38 s eine Silbermöwe, 0,45 s lang gezogen und klagend.", en: "Duration of the first and longest call: 0.25 s short and hasty, 0.38 s a herring gull, 0.45 s drawn out and wailing." } },
    laugh: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Lachen", en: "Laugh" },
      describe: { de: "Wie stark die späteren Rufe kürzer und schneller werden: 0 alle gleich lang, 0,6 das typische Lachen der Silbermöwe, 1 ein hastiges „ha-ha-ha“.", en: "How much the later calls get shorter and faster: 0 all the same length, 0.6 the typical laugh of a herring gull, 1 a hasty “ha-ha-ha”." } },
    rasp: { type: "number", min: 0, max: 1, step: 0.05, default: 0.35, label: { de: "Heiserkeit", en: "Rasp" },
      describe: { de: "Wie rau die Stimme ist: 0,1 klar und hell, 0,35 eine Silbermöwe, 0,8 heiser und kreischend.", en: "How rough the voice is: 0.1 clear and bright, 0.35 a herring gull, 0.8 hoarse and screeching." } },
  },
  presets: {
    "herring-gull": { label: { de: "Silbermöwe", en: "Herring gull" }, values: { calls: 4, pitch: 0, length: 0.38, laugh: 0.6, rasp: 0.35 } },
    "lone-cry": { label: { de: "Einzelner Schrei", en: "Lone cry" }, values: { calls: 1, length: 0.45 } },
    laughing: { label: { de: "Lachende Möwe", en: "Laughing gull" }, values: { calls: 6, laugh: 1, length: 0.3 } },
    "big-gull": { label: { de: "Große Möwe", en: "Big gull" }, values: { pitch: -5, rasp: 0.7, calls: 3, laugh: 0.3, length: 0.45 } },
  },
  loop: false, maxSeconds: 3.8,
  build(p, seed) {
    const r = rng(seed), rasp = p.rasp, n = p.calls, base = semitones(800, p.pitch);
    const breath = 0.05 + 0.2 * rasp, hiss = 0.04 + 0.3 * rasp, hz = 3500;
    const keys: VoiceKey[] = [{ t: 0, f0: base * 0.7, mouth: "i", voice: 0, breath: 0, hiss: 0 }];
    let t = 0.01;
    for (let i = 0; i < n; i++) {
      // later calls shrink (to 40 % of the first at full laugh) and follow each other faster
      const u = n > 1 ? i / (n - 1) : 0, L = p.length * (1 - 0.6 * p.laugh * u) * (0.95 + 0.1 * r());
      const top = semitones(base, (r() * 2 - 1) * 0.7 - 1.5 * p.laugh * u);
      const k = (f: number, m: number, mouth: VoiceKey["mouth"], v: number, h: number, b = breath): VoiceKey =>
        ({ t: t + f * L, f0: semitones(top, m), mouth, voice: v, breath: b, hiss: h, hissHz: hz });
      // "kyow": the beak opens from a narrow "ee" while the pitch jumps up, holds on "ah", falls 8 semitones to "oo"
      keys.push(k(0, -5, "i", 0, 0, 0));
      keys.push(k(0.08, 0, "i", 0.9, hiss * 1.5));
      keys.push(k(0.25, 1, "e", 1, hiss));
      keys.push(k(0.5, 0.5, "a", 1 - 0.3 * rasp * r(), hiss));
      keys.push(k(0.78, -3, "o", 0.85, hiss * 0.7));
      keys.push(k(0.95, -7, "u", 0.4, hiss * 0.4));
      keys.push(k(1, -8, "u", 0, 0, 0));
      t += L + (0.05 + 0.08 * (1 - p.laugh)) * (0.9 + 0.2 * r());
    }
    const last = keys[keys.length - 1];
    keys.push({ ...last, t: last.t + 0.05 });
    return voice(keys, r, {
      size: 0.35, open: 0.45, jitter: 0.008 + 0.04 * rasp, shimmer: 0.04 + 0.2 * rasp, sub: 0.3 * rasp,
      growl: 0.25 * rasp, vibrato: 0.1, drive: 1 + 1.6 * rasp,
    });
  },
});
