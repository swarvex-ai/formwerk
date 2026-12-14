import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const canoe = defineAsset({
  id: "canoe", category: "vehicles",
  title: { de: "Kanu", en: "Canoe" },
  description: { de: "Ein Kanadier mit offenem Rumpf, Sitzen und Joch, oder ein Kajak mit Deck, Sitzluke und Decksleinen; Länge, Breite, Tiefe und Kielsprung frei, Paddel auf Wunsch.", en: "An open Canadian canoe with seats and a yoke, or a kayak with a deck, a cockpit and deck lines; length, beam, depth and rocker as you like, paddles if you want." },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["canoe", "kayak"], default: "canoe",
      labels: { canoe: { de: "Kanadier", en: "Canoe" }, kayak: { de: "Kajak", en: "Kayak" } },
      describe: { de: "Kanadier: offen, man kniet oder sitzt auf Bänken und paddelt mit einem Stechpaddel. Kajak: geschlossenes Deck mit Sitzluke und Doppelpaddel.", en: "Canoe: open, you kneel or sit on seats and use a single-blade paddle. Kayak: a closed deck with a cockpit and a double paddle." } },
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2.4, max: 6, step: 0.05, default: 4.8, unit: "m",
      describe: { de: "Länge über alles: 2,7 m ein Wildwasserkajak, 4,8 m ein Wanderkanadier, 5,2 m ein Seekajak.", en: "Length overall: 2.7 m a whitewater kayak, 4.8 m a touring canoe, 5.2 m a sea kayak." } },
    beam: { type: "number", label: { de: "Breite", en: "Beam" }, min: 0.5, max: 1, step: 0.01, default: 0.86, unit: "m",
      describe: { de: "Größte Breite: 0,55 m ein schlankes Seekajak, 0,86 m ein Kanadier, 0,95 m sehr kippstabil.", en: "Greatest width: 0.55 m a slim sea kayak, 0.86 m a canoe, 0.95 m very stable." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.22, max: 0.45, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Höhe vom Boden bis zur Bordkante (Kajak: bis zum Deck) mittschiffs: 0,3 m flach, 0,35 m üblich, 0,42 m für Gepäck.", en: "Height from the bottom to the gunwale (kayak: to the deck) amidships: 0.3 m low, 0.35 m usual, 0.42 m for luggage." } },
    rocker: { type: "number", label: { de: "Kielsprung", en: "Rocker" }, min: 0, max: 0.12, step: 0.005, default: 0.04, unit: "m",
      describe: { de: "Wie weit der Boden zu den Enden hin ansteigt: 0,02 m läuft geradeaus, 0,1 m dreht leicht im Wildwasser.", en: "How far the bottom rises towards the ends: 0.02 m tracks straight, 0.1 m turns easily in whitewater." } },
    seats: { type: "integer", label: { de: "Plätze", en: "Seats" }, min: 1, max: 2, default: 2,
      describe: { de: "Ein Platz (Solo) oder zwei (Zweier); beim Kajak so viele Sitzluken.", en: "One place (solo) or two (tandem); a kayak gets as many cockpits." } },
    paddles: { type: "boolean", label: { de: "Paddel", en: "Paddles" }, default: true,
      describe: { de: "Ein Paddel je Platz liegt im Kanadier am Boden; beim Kajak liegt ein Doppelpaddel quer hinter der Luke.", en: "One paddle per place lies on the floor of the canoe; a kayak has one double paddle lying across behind the cockpit." } },
    color: { type: "color", label: { de: "Rumpf", en: "Hull" }, default: "#b8412c",
      describe: { de: "Farbe des Rumpfs und beim Kajak des Decks.", en: "Colour of the hull and, on a kayak, of the deck." } },
    trim: { type: "color", label: { de: "Randleisten", en: "Trim" }, default: "#2c2a28",
      describe: { de: "Farbe von Dollbord, Süllrand und Paddelblättern des Kajaks.", en: "Colour of the gunwales, the cockpit rim and the kayak paddle blades." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#b98a56",
      describe: { de: "Farbe von Sitzrahmen, Joch, Endplatten und Stechpaddeln.", en: "Colour of the seat frames, the yoke, the end decks and the canoe paddles." } },
  },
  presets: {
    prospector: { label: { de: "Wanderkanadier", en: "Touring canoe" }, values: { style: "canoe", length: 4.9, beam: 0.88, depth: 0.36 } },
    "solo-canoe": { label: { de: "Solo-Kanadier", en: "Solo canoe" }, values: { style: "canoe", length: 4, beam: 0.76, depth: 0.32, seats: 1, color: "#3f6b4a", trim: "#6b4a2c" } },
    "sea-kayak": { label: { de: "Seekajak", en: "Sea kayak" }, values: { style: "kayak", length: 5.2, beam: 0.56, depth: 0.3, rocker: 0.02, seats: 1, color: "#e2b32c" } },
    "tandem-kayak": { label: { de: "Zweierkajak", en: "Tandem kayak" }, values: { style: "kayak", length: 5.6, beam: 0.74, depth: 0.32, rocker: 0.03, color: "#2f6fa0", trim: "#1f2226" } },
    "whitewater-kayak": { label: { de: "Wildwasserkajak", en: "Whitewater kayak" }, values: { style: "kayak", length: 2.7, beam: 0.66, depth: 0.34, rocker: 0.11, seats: 1, color: "#d4572a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    const kajak = p.style === "kayak", t = new Parts();
    const rumpf = material(kajak ? "plastic" : "paint", p.color, 1, kajak ? 40 : 16), kante = material("paint", p.trim, 1, 300);
    const holz = material("wood", p.wood, 1, 500, { grain: "part" }), dunkel = material("plastic", "#24262a", 1, 300, { plain: true });
    const L = p.length, B = p.beam, D = p.depth, R = p.rocker, dick = 0.006, N = 64;
    // u runs from the stern (0) to the bow (1); w from −1 to 1 along the boat
    const w = (u: number) => 2 * u - 1, z = (u: number) => -L / 2 + u * L;
    // A kayak runs out finer to its ends than a canoe
    const halb = (u: number) => (B / 2) * Math.max(0, 1 - Math.abs(w(u)) ** (kajak ? 1.7 : 2.2)) ** (kajak ? 0.8 : 0.62);
    // The keel rises with the rocker; a canoe's stems curve up into the high ends, a kayak's sheer stays low under the deck
    const kiel = (u: number) => R * w(u) ** 2 + (kajak ? 0.25 : 0.55) * D * Math.max(0, (Math.abs(w(u)) - 0.86) / 0.14) ** 2;
    const bord = (u: number) => kajak ? 0.62 * D + 0.1 * D * w(u) ** 4 : D + 0.55 * D * w(u) ** 6;
    const buckel = (u: number) => 0.38 * D * Math.max(0, 1 - w(u) ** 2) ** 0.7;
    // v from −1 (left gunwale) over 0 (keel) to 1 (right): a round bilge on a flat bottom; innen is the inside of the skin
    const punkt = (u: number, v: number, innen = false) => {
      const b = Math.max(0, halb(u) - (innen ? dick : 0)), k = kiel(u) + (innen ? dick : 0), phi = (v * Math.PI) / 2;
      return new Vector3(b * Math.sin(phi), k + (bord(u) - k) * (1 - Math.cos(phi)) ** 0.75, z(u));
    };
    // Inside half-width at height y
    const breite = (u: number, y: number) => {
      let lo = 0, hi = 1;
      for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (punkt(u, m, true).y < y) lo = m; else hi = m; }
      return punkt(u, lo, true).x;
    };
    // Lowest height where the inside is at least hw wide, at u and a little fore and aft
    const sohle = (u: number, hw: number, du = 0) => {
      let lo = 0, hi = bord(u);
      for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (Math.min(breite(u - du, m), breite(u + du, m)) < hw) lo = m; else hi = m; }
      return hi;
    };
    const mitte = D * 0.6;
    t.add(rumpf, grid(N, 24, (u, v) => punkt(u, -1 + 2 * v), (q) => new Vector3(q.x, q.y - mitte, 0)));
    t.add(rumpf, grid(N, 24, (u, v) => punkt(u, -1 + 2 * v, true), (q) => new Vector3(-q.x, mitte - q.y, 0)));
    const seite = new Vector3(0, 1, 0), sheer = (sg: number, r: number) => Array.from({ length: N + 1 }, (_, i) => {
      const u = 0.004 + (0.992 * i) / N;
      return new Vector3(sg * Math.max(0, halb(u) - dick / 2), bord(u) + r * 0.6, z(u));
    });

    if (!kajak) {
      // Gunwales along the sheer, end decks between them at the stems
      for (const sg of [-1, 1]) t.add(kante, schlauch(sheer(sg, 0.012), seite, 0.016, 0.013));
      for (const ende of [0, 1]) {
        const u0 = ende ? 0.93 : 0.07;
        t.add(holz, grained(grid(8, 6, (a, v) => {
          const u = ende ? u0 + (1 - u0) * a : u0 * a, b = Math.max(0, halb(u) - 0.012);
          return new Vector3((2 * v - 1) * b, bord(u) + 0.006, z(u));
        }, () => new Vector3(0, 1, 0)), "z"));
      }
      // Seats hung from the gunwales: a wooden frame with a cane panel; a yoke across the middle of a tandem
      const sitze = p.seats === 2 ? [0.15, 0.8] : [0.46], tief = 0.24;
      for (const u of sitze) {
        const y = bord(u) - 0.11, zs = z(u), b = Math.min(breite(u - tief / 2 / L, y), breite(u + tief / 2 / L, y)) - 0.004;
        for (const s of [-1, 1]) t.add(holz, grained(rounded(0.03, 0.022, tief, 0.005, s * (b - 0.015), y, zs), "z"));
        for (const s of [-1, 1]) t.add(holz, grained(rounded(2 * b - 0.06, 0.022, 0.03, 0.005, 0, y, zs + s * (tief / 2 - 0.015)), "x"));
        t.add(dunkel, rounded(2 * b - 0.06, 0.006, tief - 0.06, 0.002, 0, y + 0.004, zs));
        // Drop dowels from the frame up to the gunwales
        for (const s of [-1, 1]) for (const o of [-1, 1]) {
          const zd = zs + o * (tief / 2 - 0.015), ud = (zd + L / 2) / L, top = bord(ud) - 0.004;
          t.add(holz, schlauch([new Vector3(s * (b - 0.015), y, zd), new Vector3(s * (breite(ud, top) - 0.012), top, zd)], new Vector3(0, 0, 1), 0.007, 0.007, 6));
        }
      }
      const joch = p.seats === 2 ? [0.5] : [0.69];
      for (const u of joch) {
        const y = bord(u) - 0.012, b = breite(u, y - 0.011);
        t.add(holz, grained(rounded(2 * b + 0.008, 0.022, 0.075, 0.008, 0, y - 0.011, z(u)), "x"));
      }
      // Single-blade paddles on the floor: turned shaft with a pear grip, a flat blade towards the bow
      if (p.paddles) for (let k = 0; k < p.seats; k++) {
        const lang = Math.min(1.45, 0.55 * L), x = (p.seats === 2 ? 2 * k - 1 : 0) * 0.085, blatt = Math.min(0.55, 0.4 * lang), schaft = lang - blatt, z0 = -0.1 * L;
        let y = 0;
        for (let i = 0; i <= 10; i++) { const u = (z0 - lang / 2 + (lang * i) / 10 + L / 2) / L; y = Math.max(y, punkt(u, (2 / Math.PI) * Math.asin(Math.min(1, (Math.abs(x) + 0.08) / Math.max(1e-3, halb(u) - dick))), true).y); }
        const profil: [number, number][] = [[0, 0], [0.012, 0], [0.02, 0.03], [0.016, 0.1], [0.015, 0.12], [0.015, schaft], [0, schaft + 0.02]];
        t.add(holz, grained(turned(profil, 8).rotateX(Math.PI / 2).translate(x, y + 0.016, z0 - lang / 2), "z"));
        t.add(holz, grained(rounded(0.18, 0.012, blatt, 0.06, x, y + 0.007, z0 - lang / 2 + schaft + blatt / 2 - 0.01), "z"));
      }
      return t.group();
    }

    // Kayak: the deck crowns from the sheer to the centre line, open over each cockpit
    const luken = p.seats === 2 ? [0.32, 0.66] : [0.47];
    const lc = Math.min(0.8, 0.23 * L), wc = (u: number) => Math.min(0.22, 0.62 * halb(u));
    const rand = (u: number) => {
      let e = 0;
      for (const c of luken) { const d = (z(u) - z(c)) / (lc / 2); if (Math.abs(d) < 1) e = Math.max(e, wc(c) * Math.sqrt(1 - d * d)); }
      return e;
    };
    const deck = (u: number, x: number) => { const h = halb(u); return bord(u) + buckel(u) * (h > 1e-4 ? 1 - Math.min(1, (x / h) ** 2) : 0); };
    // Deck pieces between the cockpit ends, densest where the rim curves
    const grenzen = [0, ...luken.flatMap((c) => [c - lc / 2 / L, c + lc / 2 / L]), 1];
    for (let j = 0; j < grenzen.length - 1; j++) {
      const a = grenzen[j], b = grenzen[j + 1], luke = j % 2 === 1, n = luke ? 24 : Math.max(6, Math.round(((b - a) * N) / 1.2));
      for (const sg of [-1, 1]) t.add(rumpf, grid(n, 10, (f, s) => {
        const u = luke ? a + ((b - a) * (1 - Math.cos(Math.PI * f))) / 2 : a + (b - a) * f, e = rand(u), h = halb(u), x = e + (h - e) * s;
        return new Vector3(sg * x, deck(u, x), z(u));
      }, () => new Vector3(0, 1, 0)));
    }
    // Seam trim along the sheer
    for (const sg of [-1, 1]) t.add(kante, schlauch(sheer(sg, 0.004), seite, 0.006, 0.006, 6));
    for (const c of luken) {
      // Coaming round the rim, a moulded seat on the floor and a backband at the rear of the cockpit
      const ring: Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * Math.PI * 2, zr = z(c) + (lc / 2) * Math.cos(a), x = wc(c) * Math.sin(a);
        ring.push(new Vector3(x, deck((zr + L / 2) / L, x) + 0.012, zr));
      }
      t.add(kante, schlauch(ring, seite, 0.024, 0.014, 8, true));
      const zs = z(c) - lc * 0.12, us = (zs + L / 2) / L, sb = Math.min(0.2, 0.7 * halb(us)), y0 = sohle(us, sb + 0.006, 0.21 / L);
      t.add(dunkel, rounded(2 * sb, 0.05, 0.42, 0.02, 0, y0 + 0.025, zs));
      const zb = z(c) - lc / 2 + 0.08, ub = (zb + L / 2) / L, bb = Math.min(0.17, 0.6 * halb(ub)), yb = Math.max(y0 + 0.11, sohle(ub, bb + 0.006, 0.0125 / L) + 0.06);
      t.add(dunkel, rounded(2 * bb, 0.12, 0.025, 0.012, 0, yb, zb));
    }
    // Deck lines ahead of the front cockpit: two cords across and a cross between them, following the deck
    const vorn = luken[luken.length - 1] + lc / 2 / L, u1 = Math.min(0.86, vorn + 0.25 / L + 0.04), u2 = Math.min(0.92, u1 + 0.5 / L);
    const schnur = (ua: number, xa: number, ub: number, xb: number) => Array.from({ length: 13 }, (_, i) => {
      const f = i / 12, u = ua + (ub - ua) * f, x = (xa + (xb - xa) * f) * halb(u);
      return new Vector3(x, deck(u, x) + 0.005, z(u));
    });
    for (const [ua, xa, ub, xb] of [[u1, -0.8, u1, 0.8], [u2, -0.8, u2, 0.8], [u1, -0.8, u2, 0.8], [u1, 0.8, u2, -0.8]]) t.add(dunkel, schlauch(schnur(ua, xa, ub, xb), seite, 0.004, 0.004, 5));
    // A double paddle lying across the deck behind the rear cockpit, blades flat
    if (p.paddles) {
      const zp = z(luken[0]) - lc / 2 - 0.16, up = (zp + L / 2) / L, y = deck(up, 0) + 0.015, lang = 2.2;
      t.add(dunkel, turned([[0, 0], [0.015, 0], [0.015, lang - 0.8], [0, lang - 0.8]], 8).rotateZ(-Math.PI / 2).translate(-(lang - 0.8) / 2, y, zp));
      for (const s of [-1, 1]) t.add(kante, rounded(0.48, 0.01, 0.17, 0.05, s * (lang / 2 - 0.24), y, zp));
    }
    return t.group();
  },
});

/** A tube along a path: one ring per point in the plane of `seite` and the path normal (rx along seite); ends closed, or a closed loop. */
function schlauch(pfad: Vector3[], seite: Vector3, rx: number, ry: number, um = 8, loop = false): BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], n = pfad.length;
  const nach = (j: number) => pfad[loop ? (j + 1) % (n - 1) : Math.min(n - 1, j + 1)], vor = (j: number) => pfad[loop ? (j - 1 + n - 1) % (n - 1) : Math.max(0, j - 1)];
  const ringe = pfad.map((q0, j) => {
    const tg = nach(j).clone().sub(vor(j)).normalize();
    const nn = new Vector3().crossVectors(tg, seite).normalize(), sx = new Vector3().crossVectors(nn, tg).normalize();
    return Array.from({ length: um }, (_, i) => { const a = (i / um) * Math.PI * 2; return q0.clone().addScaledVector(sx, rx * Math.cos(a)).addScaledVector(nn, ry * Math.sin(a)); });
  });
  ringe.forEach((pts, j) => pts.concat(pts[0]).forEach((q, i) => { pos.push(q.x, q.y, q.z); uv.push(i / um, j / (n - 1)); }));
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < um; i++) { const a = j * (um + 1) + i, b = a + 1, c = a + um + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
  if (!loop) for (const [j, vorn] of [[0, false], [n - 1, true]] as const) {
    const m = pos.length / 3;
    pos.push(pfad[j].x, pfad[j].y, pfad[j].z); uv.push(0.5, 0.5);
    ringe[j].forEach((q, i) => { pos.push(q.x, q.y, q.z); uv.push(0.5 + 0.5 * Math.cos((i / um) * Math.PI * 2), 0.5 + 0.5 * Math.sin((i / um) * Math.PI * 2)); });
    for (let i = 0; i < um; i++) { const a = m + 1 + i, b = m + 1 + ((i + 1) % um); if (vorn) idx.push(m, a, b); else idx.push(m, b, a); }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
