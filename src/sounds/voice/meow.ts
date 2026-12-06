import { semitones } from "../../core/audio";
import { rng } from "../../core/rng";
import { voice, type Mouth, type VoiceKey } from "../../core/voice";
import { defineSound } from "../define";

export const meow = defineSound({
  id: "meow", category: "voice",
  title: { de: "Miauen", en: "Cat meow" },
  description: {
    de: "Eine Katze miaut: Das Maul öffnet sich aus einem leisen „m“ zu einem hellen „i-a“, der Ton steigt und fällt wieder, und das Miauen schließt sich zu einem „u“. Vom kurzen, höflichen Fiepen über das Betteln am Futternapf bis zum langen, rauen Jaulen eines Katers, mit einem hohen Kätzchen. Für Häuser, Tierhandlungen, Bauernhöfe und Gassen.",
    en: "A cat meowing: the mouth opens from a soft \"m\" into a bright \"ee-ah\", the pitch rises and falls again, and the meow closes into an \"oo\". From a short, polite mew through begging at the food bowl to the long, rough yowl of a tomcat, with a high kitten. For houses, pet shops, farms and alleys.",
  },
  params: {
    animal: { type: "choice", options: ["kitten", "cat", "tomcat"], default: "cat", label: { de: "Tier", en: "Animal" },
      labels: { kitten: { de: "Kätzchen", en: "Kitten" }, cat: { de: "Katze", en: "Cat" }, tomcat: { de: "Kater", en: "Tomcat" } },
      describe: { de: "Welche Katze miaut: ein Kätzchen hoch, dünn und kurz (um 900 Hz), eine Katze (um 600 Hz), ein Kater tiefer und voller (um 420 Hz).", en: "Which cat meows: a kitten high, thin and short (about 900 Hz), a cat (about 600 Hz), a tomcat lower and fuller (about 420 Hz)." } },
    calls: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Rufe", en: "Calls" },
      describe: { de: "Wie oft die Katze hintereinander miaut: 1 einmal, 2 oder 3 drängelnd, jeder weitere Ruf etwas kürzer.", en: "How many times the cat meows in a row: 1 once, 2 or 3 pestering, each further call a little shorter." } },
    length: { type: "number", min: 0.25, max: 1.6, step: 0.05, default: 0.7, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange das erste Miauen dauert: 0,3 s ein kurzes „mi“, 0,7 s ein gewöhnliches Miauen, 1,5 s ein langes Jaulen. Mehrere lange Rufe werden gekürzt, damit alles in 4 s passt.", en: "How long the first meow lasts: 0.3 s a short \"mew\", 0.7 s an ordinary meow, 1.5 s a long yowl. Several long calls are shortened so that everything fits into 4 s." } },
    pitch: { type: "number", min: -6, max: 6, step: 1, default: 0, label: { de: "Tonhöhe (Halbtöne)", en: "Pitch (semitones)" },
      describe: { de: "Höher oder tiefer als üblich für das Tier, in Halbtönen: +4 eine junge, zierliche Katze, −4 eine alte, schwere Katze.", en: "Higher or lower than usual for the animal, in semitones: +4 a young, dainty cat, −4 an old, heavy cat." } },
    mouth: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Maul", en: "Mouth" },
      describe: { de: "Wie weit das Maul aufgeht: 0 bleibt es fast zu und die Katze fiept nur „mi“, 0,5 ein „miau“, 1 ein weit offenes „mi-aaau“.", en: "How wide the mouth opens: 0 it stays almost shut and the cat only squeaks \"mew\", 0.5 a \"meow\", 1 a wide-open \"mee-aaow\"." } },
    demand: { type: "number", min: 0, max: 1, step: 0.05, default: 0.35, label: { de: "Nachdruck", en: "Demand" },
      describe: { de: "Wie fordernd die Katze ruft: 0 ein leises, freundliches Miauen zur Begrüßung, 0,5 Betteln um Futter, 1 ein lautes, raues Jaulen (an der Tür, ein Kater nachts auf der Straße); der Ton steigt dabei stärker an.", en: "How demanding the cat is: 0 a soft, friendly meow in greeting, 0.5 begging for food, 1 a loud, rough yowl (at the door, a tomcat out at night); the pitch also rises further." } },
  },
  presets: {
    greeting: { label: { de: "Begrüßung", en: "Greeting" }, values: { length: 0.4, mouth: 0.3, demand: 0.05 } },
    hungry: { label: { de: "Hungrig", en: "Hungry" }, values: { calls: 2, length: 0.9, mouth: 0.85, demand: 0.7 } },
    kitten: { label: { de: "Kätzchen", en: "Kitten" }, values: { animal: "kitten", calls: 3, length: 0.35, demand: 0.5 } },
    "tomcat-yowl": { label: { de: "Jaulender Kater", en: "Yowling tomcat" }, values: { animal: "tomcat", length: 1.5, mouth: 1, demand: 1 } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), d = p.demand, m = p.mouth, n = p.calls;
    const base = semitones(p.animal === "kitten" ? 900 : p.animal === "tomcat" ? 420 : 600, p.pitch);
    // Later calls shrink to 75 % of the first; the break between calls is 0.12 to 0.2 s; all of it fits into 3.7 s
    const gap = 0.2 - 0.08 * d;
    let L = p.animal === "kitten" ? p.length * 0.8 : p.length;
    const sum = (x: number) => { let s = 0; for (let i = 0; i < n; i++) s += x * (1 - (0.25 * i) / Math.max(1, n - 1)); return s + (n - 1) * gap; };
    if (sum(L) > 3.6) L *= (3.6 - (n - 1) * gap) / (sum(L) - (n - 1) * gap);
    // The mouth glides from m through a narrow i to its widest vowel, rounds to o and closes on u
    const widest: Mouth = m < 0.33 ? "e" : m < 0.66 ? "ae" : "a";
    const keys: VoiceKey[] = [{ t: 0, f0: base * 0.85, mouth: "m", voice: 0, breath: 0 }];
    let t = 0.01;
    for (let i = 0; i < n; i++) {
      const l = L * (1 - (0.25 * i) / Math.max(1, n - 1)) * (0.95 + 0.1 * r());
      const top = semitones(base, 3 + 4 * d + (r() * 2 - 1) * 0.6);
      const k = (f: number, f0: number, mouth: Mouth, v: number, b: number): VoiceKey =>
        ({ t: t + f * l, f0, mouth, voice: v, breath: b });
      keys.push(k(0, base * 0.85, "m", 0, 0.02));
      keys.push(k(0.06, base * 0.95, "m", 0.5, 0.03));
      keys.push(k(0.2, semitones(base, 1 + 2 * d), "i", 0.95, 0.05 + 0.1 * d));
      keys.push(k(0.45, top, widest, 1, 0.08 + 0.2 * d));
      keys.push(k(0.72, semitones(base, 1 + 2 * d), m < 0.33 ? "e" : "o", 0.9, 0.1 + 0.2 * d));
      keys.push(k(0.92, base * 0.82, "u", 0.45, 0.08));
      keys.push(k(1, base * 0.78, "u", 0, 0));
      t += l + gap * (0.9 + 0.2 * r());
    }
    const last = keys[keys.length - 1];
    keys.push({ ...last, t: last.t + 0.04 });
    return voice(keys, r, {
      size: p.animal === "kitten" ? 0.28 : p.animal === "tomcat" ? 0.45 : 0.35,
      open: 0.55 - 0.12 * d,
      jitter: 0.008 + 0.03 * d,
      shimmer: 0.04 + 0.1 * d,
      sub: 0.25 * d + (p.animal === "tomcat" ? 0.15 : 0),
      growl: 0.2 * d,
      vibrato: 0.2 + 0.3 * d,
      drive: 0.6 + 1.6 * d,
    });
  },
});
