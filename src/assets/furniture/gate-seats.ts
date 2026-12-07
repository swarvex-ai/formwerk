import { CatmullRomCurve3, DoubleSide, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const gateSeats = defineAsset({
  id: "gate-seats", category: "furniture",
  title: { de: "Wartebank am Gate", en: "Gate seats" },
  description: {
    de: "Eine Reihe fest verbundener Sitze wie am Flughafengate, im Bahnhof oder im Wartezimmer: zwei bis fünf Sitzschalen auf einem gemeinsamen Stahlträger, der auf zwei T-Füßen steht, mit Armlehnen zwischen den Sitzen. Die Schalen sind aus gelochtem Blech mit Reihen von Schlitzen oder aus Kunststoff mit Polstern auf Sitz und Lehne.",
    en: "A row of joined seats as at an airport gate, a railway station or a waiting room: two to five seat shells on one steel beam that stands on two T-shaped legs, with armrests between the seats. The shells are perforated sheet metal with rows of slots, or plastic with pads on the seat and the back.",
  },
  params: {
    seats: { type: "integer", label: { de: "Sitze", en: "Seats" }, min: 2, max: 5, default: 3,
      describe: { de: "Wie viele Sitze nebeneinander auf dem Träger sitzen: 2 im Wartezimmer, 3 bis 4 am Gate, 5 in einer langen Halle; für längere Reihen stellt man mehrere Bänke nebeneinander.", en: "How many seats sit side by side on the beam: 2 in a waiting room, 3 to 4 at a gate, 5 in a long hall; for longer rows place several benches side by side." } },
    width: { type: "number", label: { de: "Sitzabstand", en: "Seat pitch" }, min: 0.5, max: 0.7, step: 0.01, default: 0.56, unit: "m",
      describe: { de: "Abstand von Sitzmitte zu Sitzmitte: 0,5 m eng wie im Bahnhof, 0,56 m üblich am Gate, 0,7 m breit in einer Lounge.", en: "Distance from the middle of one seat to the next: 0.5 m narrow as at a station, 0.56 m usual at a gate, 0.7 m wide in a lounge." } },
    seatHeight: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.4, max: 0.48, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Höhe der Sitzfläche über dem Boden: 0,4 m niedrig wie in einer Lounge, 0,44 m üblich, 0,48 m hoch.", en: "Height of the seat above the floor: 0.4 m low as in a lounge, 0.44 m usual, 0.48 m high." } },
    backHeight: { type: "number", label: { de: "Lehnenhöhe", en: "Back height" }, min: 0.3, max: 0.6, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Höhe der Rückenlehne über dem Sitz: 0,3 m niedrig wie im Bahnhof, 0,42 m üblich, 0,6 m hoch mit Kopfteil.", en: "Height of the back above the seat: 0.3 m low as at a station, 0.42 m usual, 0.6 m tall with a head part." } },
    style: { type: "choice", label: { de: "Schale", en: "Shell" }, options: ["perforated", "upholstered"], default: "perforated",
      labels: { perforated: { de: "Gelochtes Blech", en: "Perforated metal" }, upholstered: { de: "Gepolstert", en: "Upholstered" } },
      describe: { de: "Gelochtes Blech: eine Stahlschale mit Reihen von Schlitzen in der Sitzfarbe; gepolstert: eine dunkle Kunststoffschale mit Polstern auf Sitz und Lehne in der Sitzfarbe.", en: "Perforated metal: a steel shell with rows of slots in the seat colour; upholstered: a dark plastic shell with pads on the seat and the back in the seat colour." } },
    armrests: { type: "boolean", label: { de: "Armlehnen", en: "Armrests" }, default: true,
      describe: { de: "An: eine Armlehne zwischen je zwei Sitzen und an beiden Enden. Aus: keine, die Sitze stehen frei nebeneinander.", en: "On: an armrest between every two seats and at both ends. Off: none, the seats stand free side by side." } },
    colour: { type: "color", label: { de: "Sitzfarbe", en: "Seat colour" }, default: "#b4b8bc",
      describe: { de: "Farbe der Blechschale oder der Polster: Aluminium #b4b8bc, Schwarz #2b2c2f, Blau #2f4f7a, Rot #9a2a2a.", en: "Colour of the metal shell or the pads: aluminium #b4b8bc, black #2b2c2f, blue #2f4f7a, red #9a2a2a." } },
    frame: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#7d8287",
      describe: { de: "Farbe von Träger, Füßen und Armlehnenstützen: Stahlgrau #7d8287, Schwarz #2b2c2f, Silber #c4c7ca.", en: "Colour of the beam, the legs and the armrest posts: steel grey #7d8287, black #2b2c2f, silver #c4c7ca." } },
  },
  presets: {
    terminal: { label: { de: "Terminal", en: "Terminal" }, values: { seats: 4, style: "perforated", colour: "#b4b8bc" } },
    lounge: { label: { de: "Lounge", en: "Lounge" }, values: { seats: 3, width: 0.66, seatHeight: 0.41, backHeight: 0.5, style: "upholstered", colour: "#2b2c2f", frame: "#c4c7ca" } },
    "waiting-room": { label: { de: "Wartezimmer", en: "Waiting room" }, values: { seats: 2, width: 0.52, backHeight: 0.36, style: "upholstered", colour: "#2f4f7a", armrests: false } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p) {
    // Three draw calls: the steel frame, the shells (or the pads) and the plastic armrests (and shells)
    const perforiert = p.style === "perforated";
    // Beam and legs are steel tubes drawn solid; the shells are thin sheets
    const stahl = material("metal", p.frame, 1, 2500);
    const kunststoff = material("plastic", "#232427", 1, 900);
    const blech = material("metal", p.colour, 1, 400);
    blech.side = DoubleSide;
    const schale = perforiert ? blech : kunststoff;
    if (!perforiert) kunststoff.side = DoubleSide;
    const polster = material("paint", p.colour, 1, 120);
    const t = new Parts();
    const n = p.seats, W = p.width, sh = p.seatHeight, bh = p.backHeight, ws = W - 0.07;
    const yb = sh - 0.13, half = (n * W) / 2;

    // The beam runs under all seats, out to the end armrests or ending under the outer seats; a T-shaped leg stands
    // under each outer seat
    t.add(stahl, rounded(p.armrests ? n * W + 0.04 : (n - 1) * W + 0.2, 0.06, 0.1, 0.008, 0, yb, 0));
    for (const s of [-1, 1]) {
      const xl = (s * (n - 1) * W) / 2;
      t.add(stahl, rounded(0.07, yb - 0.03 - 0.045, 0.07, 0.006, xl, 0.045 + (yb - 0.03 - 0.045) / 2, 0));
      t.add(stahl, rounded(0.08, 0.05, 0.62, 0.02, xl, 0.025, 0));
    }

    // The shell's profile from the front lip over the seat into the back, which leans back by 12°
    const tilt = (12 * Math.PI) / 180, dz = 0.05, zb = -0.262 + dz;
    const profil = new CatmullRomCurve3([
      new Vector3(0, sh - 0.045, 0.255 + dz), new Vector3(0, sh - 0.006, 0.235 + dz), new Vector3(0, sh, 0.19 + dz), new Vector3(0, sh - 0.018, 0.02 + dz),
      new Vector3(0, sh - 0.028, -0.14 + dz), new Vector3(0, sh + 0.03, -0.235 + dz), new Vector3(0, sh + 0.12, zb),
      new Vector3(0, sh + bh, zb - (bh - 0.12) * Math.tan(tilt)),
    ], false, "centripetal");
    const S = profil.getLength();
    const punkt = (x: number, s: number) => profil.getPointAt(Math.min(1, Math.max(0, s / S))).setX(x);
    const aussen = () => new Vector3(0, 1, 1);
    // A piece of sheet between x0 and x1 and between s0 and s1 along the profile
    const stueck = (x0: number, x1: number, s0: number, s1: number, nv: number) =>
      grid(1, nv, (u, v) => punkt(x0 + (x1 - x0) * u, s0 + (s1 - s0) * v), aussen);
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * W - half, a = x - ws / 2, b = x + ws / 2;
      if (perforiert) {
        // Rows of slots 45 mm long and 12 mm wide, with a plain margin round the edge
        const rand = 0.04, schlitz = 0.045, steg = 0.015, hoehe = 0.012, teilung = 0.028;
        const k = Math.floor((ws - 2 * rand + steg) / (schlitz + steg)), innen = k * (schlitz + steg) - steg, x0 = x - innen / 2;
        const reihen = Math.floor((S - 2 * rand) / teilung), s0 = (S - reihen * teilung) / 2;
        t.add(blech, stueck(a, x0, 0, S, 60)).add(blech, stueck(x0 + innen, b, 0, S, 60));
        t.add(blech, stueck(x0, x0 + innen, 0, s0 + teilung - hoehe, 2));
        for (let r = 0; r < reihen; r++) {
          const r0 = s0 + r * teilung + teilung - hoehe, r1 = r0 + hoehe, r2 = r === reihen - 1 ? S : r1 + teilung - hoehe;
          for (let j = 1; j < k; j++) {
            const xs = x0 + j * (schlitz + steg) - steg;
            t.add(blech, stueck(xs, xs + steg, r0, r1, 1));
          }
          t.add(blech, stueck(x0, x0 + innen, r1, r2, r === reihen - 1 ? 2 : 1));
        }
      } else {
        t.add(schale, stueck(a, b, 0, S, 60));
        // A seat pad on the pan and a back pad on the back, in the seat colour
        t.add(polster, rounded(ws - 0.03, 0.06, 0.4, 0.025, x, sh + 0.012, 0.03 + dz));
        const mitte = new Vector3(0, sh + (0.12 + bh) / 2, zb - ((bh - 0.12) / 2) * Math.tan(tilt));
        t.add(polster, rounded(ws - 0.03, bh - 0.12, 0.05, 0.02, 0, 0, 0).rotateX(-tilt).translate(x, mitte.y + 0.005, mitte.z + 0.03));
      }
      // Two arms carry the shell on the beam
      for (const s of [-1, 1]) t.add(stahl, rounded(0.03, 0.068, 0.18, 0.005, x + s * (ws / 2 - 0.1), yb + 0.064, -0.03));
    }

    // Armrests between the seats and at both ends: a post from the beam and a plastic rest on top
    if (p.armrests) for (let i = 0; i <= n; i++) {
      const x = i * W - half, ya = sh + 0.22;
      t.add(stahl, rounded(0.03, ya - yb, 0.05, 0.006, x, (ya + yb) / 2 - 0.01, 0));
      t.add(kunststoff, rounded(0.055, 0.03, 0.42, 0.012, x, ya, 0.06));
    }
    return t.group();
  },
});
