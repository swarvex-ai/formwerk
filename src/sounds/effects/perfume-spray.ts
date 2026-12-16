import { Biquad, buffer, envelope, grains, Osc, RATE, white, type Samples } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The quiet tail after the pump's last release click (s), and the pause between puffs (s): the bulb needs longer to fill again
const NACH = 0.18, PAUSE = { atomizer: 0.17, pump: 0.1 };

// How long one puff of mist hisses (s)
const nebel = (force: number) => 0.1 + 0.22 * force;

export const perfumeSpray = defineSound({
  id: "perfume-spray", category: "effects",
  title: { de: "Parfümzerstäuber", en: "Perfume spray" },
  description: {
    de: "Ein Hauch Parfüm aus dem Flakon: ein Gummiball wird gedrückt, knarzt leise, und ein feiner Nebel zischt heraus, dann saugt der Ball mit einem weichen Atemzug Luft nach; oder eine Pumpe klickt, sprüht einen kurzen, hellen Stoß und klickt zurück. Ein bis vier Stöße. Für Parfümerien, Frisiertische, Badezimmer, Boutiquen und „frisch“.",
    en: "A breath of perfume from the bottle: a rubber bulb is squeezed, creaks softly, and a fine mist hisses out, then the bulb draws air back in with a soft breath; or a pump clicks, sprays a short, bright burst and clicks back. One to four puffs. For perfumeries, dressing tables, bathrooms, boutiques and \"fresh\" feedback.",
  },
  params: {
    device: { type: "choice", options: ["atomizer", "pump"], default: "atomizer", label: { de: "Zerstäuber", en: "Device" },
      labels: { atomizer: { de: "Gummiball", en: "Rubber bulb" }, pump: { de: "Pumpe", en: "Pump" } },
      describe: { de: "Wie gesprüht wird: Gummiball (ein alter Flakon mit Quaste, weicher Einsatz, Ball saugt nach) oder Pumpe (ein heutiger Sprühkopf, Klick beim Drücken und Loslassen, harter Einsatz).", en: "How it sprays: rubber bulb (an old bottle with a tassel, soft onset, the bulb draws air back) or pump (a modern spray head, a click on press and release, hard onset)." } },
    puffs: { type: "number", min: 1, max: 4, step: 1, default: 2, label: { de: "Stöße", en: "Puffs" },
      describe: { de: "Wie oft gesprüht wird: 1 ein Hauch aufs Handgelenk, 2 an den Hals, 4 in den Raum.", en: "How many times it sprays: 1 a touch on the wrist, 2 on the neck, 4 into the room." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Druck", en: "Force" },
      describe: { de: "Wie fest gedrückt wird; das bestimmt Länge und Lautstärke jedes Stoßes: 0 ein kurzes Tupfen (0,1 s), 0,5 üblich (0,21 s), 1 ein voller, langer Stoß (0,32 s).", en: "How hard it is pressed, which sets the length and loudness of each puff: 0 a short dab (0.1 s), 0.5 usual (0.21 s), 1 a full, long burst (0.32 s)." } },
    mist: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Tröpfchen", en: "Droplets" },
      describe: { de: "Wie grob der Nebel ist: 0 ein ganz feiner, heller Hauch um 9 kHz wie ein teures Parfüm, 0,3 üblich, 1 ein grober, spuckender Sprühstoß um 4 kHz wie ein Raumspray.", en: "How coarse the mist is: 0 a very fine, bright breath around 9 kHz like an expensive perfume, 0.3 usual, 1 a coarse, spitting spray around 4 kHz like a room spray." } },
  },
  presets: {
    "vintage-atomizer": { label: { de: "Alter Flakon", en: "Vintage atomizer" }, values: { mist: 0.15, force: 0.6 } },
    "eau-de-toilette": { label: { de: "Eau de Toilette", en: "Eau de toilette" }, values: { device: "pump", puffs: 1 } },
    "room-spray": { label: { de: "Raumspray", en: "Room spray" }, values: { device: "pump", puffs: 3, force: 0.9, mist: 0.85 } },
    dab: { label: { de: "Tupfer", en: "Dab" }, values: { puffs: 1, force: 0.1 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const ball = p.device === "atomizer", n = Math.round(p.puffs), d = nebel(p.force), pause = PAUSE[ball ? "atomizer" : "pump"];
    // The first puff after the squeeze or click; the end after the bulb has drawn its breath, or after the release click
    const start = ball ? 0.04 : 0.012, s = buffer(start + n * d + (n - 1) * pause + (ball ? 0.12 + pause : 0.01 + NACH));
    // The mist's band: 9 kHz for fine, 4 kHz for coarse
    const hz = 9000 * (4000 / 9000) ** p.mist, laut = 0.45 + 0.55 * p.force;

    // A puff: the mist hisses through a band that sinks a little as the pressure falls
    const puff = (at: number, r: () => number) => {
      const band = new Biquad("bandpass", hz, 0.9), hoch = new Biquad("highpass", 2500, 0.7), a = Math.round(at * RATE);
      const ein = ball ? 0.025 : 0.004, aus = ball ? 0.05 : 0.025;
      for (let i = 0; i < (d + aus * 3) * RATE && a + i < s.length; i++) {
        const t = i / RATE, x = Math.min(1, t / d);
        const g = t < ein ? t / ein : t < d ? 1 - 0.35 * x : 0.65 * Math.exp(-(t - d) / aus);
        band.set(hz * (1 - 0.15 * x), 0.9);
        s[a + i] += (band.run(white(r)) * 0.8 + hoch.run(white(r)) * 0.25) * g * laut;
      }
      // Coarse mist spits droplets
      grains(s, r, { start: at + ein, seconds: d, count: Math.round(d * 400 * p.mist), hz: hz * 0.7, q: 1.2, gain: 0.5 * p.mist * laut, grain: 0.0015 });
    };

    // The rubber bulb: squeezed, a low creak with a short squeak; let go, it draws air back with a soft breath
    const druecken = (at: number, r: () => number) => {
      const knarz = new Biquad("bandpass", 320, 2.5), quiek = new Osc("sine"), a = Math.round(at * RATE);
      for (let i = 0; i < 0.09 * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += knarz.run(white(r)) * 0.9 * envelope(t, 0.008, 0.02) + quiek.next(820 - 1500 * t) * 0.06 * envelope(t, 0.005, 0.015);
      }
    };
    const saugen = (at: number, r: () => number) => {
      const luft = new Biquad("bandpass", 700, 0.8), a = Math.round(at * RATE), l = pause + 0.04;
      for (let i = 0; i < l * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += luft.run(white(r)) * 0.3 * Math.sin((Math.PI * t) / l) ** 2;
      }
    };

    // The pump: a click on press and a softer one on release, a hard plastic tick over a short ping
    const klick = (at: number, r: () => number, staerke: number) => {
      const bp = new Biquad("bandpass", 3200, 1.5), ping = new Osc("sine"), a = Math.round(at * RATE);
      for (let i = 0; i < 0.05 * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += (bp.run(white(r)) * 1.6 * envelope(t, 0.0003, 0.002) + ping.next(1250) * 0.12 * envelope(t, 0.0005, 0.008)) * staerke;
      }
    };

    for (let k = 0; k < n; k++) {
      const at = start + k * (d + pause), r = rng(seed + 10 * k);
      if (ball) { druecken(at - 0.035, r); puff(at, r); saugen(at + d + 0.02, r); }
      else { klick(at - 0.008, r, 1); puff(at, r); klick(at + d + 0.01, r, 0.5); }
    }
    return s as Samples;
  },
});
