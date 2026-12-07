import { DoubleSide, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const stageCurtain = defineAsset({
  id: "stage-curtain", category: "architecture",
  title: { de: "Bühnenvorhang", en: "Stage curtain" },
  description: {
    de: "Ein Bühnenportal mit zwei Pfeilern und einem Sturz, dahinter ein Vorhang aus zwei schweren Samtbahnen in tiefen Falten an einer Schiene, davor ein Behang mit goldenen Fransen; die Bahnen sind geschlossen oder zur Seite gezogen, wahlweise mit Kordeln und Quasten gerafft.",
    en: "A stage portal with two pillars and a header, behind it a curtain of two heavy velvet drapes in deep folds on a rail and a valance with golden fringe in front; the drapes are closed or drawn to the sides, optionally gathered with cords and tassels.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 2, max: 8, step: 0.1, default: 4, unit: "m",
      describe: { de: "Breite der Bühnenöffnung zwischen den Pfeilern: 2 m ein Puppentheater oder eine Schulbühne, 4 m eine kleine Bühne, 8 m ein großes Theater.", en: "Width of the stage opening between the pillars: 2 m a puppet theatre or a school stage, 4 m a small stage, 8 m a large theatre." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 2, max: 6, step: 0.1, default: 3.2, unit: "m",
      describe: { de: "Höhe der Öffnung bis unter den Sturz: 2 m eine niedrige Bühne, 3,2 m üblich, 6 m ein großes Theater.", en: "Height of the opening up to the header: 2 m a low stage, 3.2 m usual, 6 m a large theatre." } },
    open: { type: "number", label: { de: "Geöffnet", en: "Open" }, min: 0, max: 1, step: 0.05, default: 0.6,
      describe: { de: "Wie weit die Bahnen zur Seite gezogen sind: 0 geschlossen, 0,6 halb offen mit enger gerafften Falten, 1 ganz offen, die Bahnen hängen gebündelt an den Pfeilern.", en: "How far the drapes are drawn to the sides: 0 closed, 0.6 half open with the folds gathered tighter, 1 fully open, the drapes hang bunched at the pillars." } },
    folds: { type: "number", label: { de: "Falten", en: "Folds" }, min: 5, max: 16, step: 1, default: 9,
      describe: { de: "Zahl der Falten in jeder Bahn: 5 breite, weiche Falten, 9 üblich bei Samt, 16 dicht gefältelt.", en: "Number of folds in each drape: 5 wide soft folds, 9 usual for velvet, 16 closely pleated." } },
    tieback: { type: "boolean", label: { de: "Raffkordel", en: "Tie-back" }, default: true,
      describe: { de: "Eine goldene Kordel mit Quaste rafft jede Bahn auf einem Drittel der Höhe zur Seite, sodass sie oben breit und unten aufgebauscht fällt; aus: die Bahnen hängen gerade.", en: "A golden cord with a tassel gathers each drape to the side at a third of the height, so it falls wide at the top and billows below; off: the drapes hang straight." } },
    valance: { type: "choice", label: { de: "Behang", en: "Valance" }, options: ["swags", "straight", "none"], default: "swags",
      labels: { swags: { de: "Bögen", en: "Swags" }, straight: { de: "Gerade", en: "Straight" }, none: { de: "Keiner", en: "None" } },
      describe: { de: "Der Stoffbehang unter dem Sturz: Bögen mit Quasten dazwischen, eine gerade Bahn mit Fransen oder keiner.", en: "The cloth valance under the header: swags with tassels between them, a straight band with fringe, or none." } },
    colour: { type: "color", label: { de: "Samt", en: "Velvet" }, default: "#7a1420",
      describe: { de: "Farbe des Samts: Theaterrot #7a1420, Königsblau #1f2f6e, Waldgrün #1e4a2c, Schwarz #1a1a1d.", en: "Colour of the velvet: theatre red #7a1420, royal blue #1f2f6e, forest green #1e4a2c, black #1a1a1d." } },
    trim: { type: "color", label: { de: "Borte", en: "Trim" }, default: "#c9a23a",
      describe: { de: "Farbe von Fransen, Kordeln und Quasten: Gold #c9a23a, Silber #b8bcc2, Schwarz #222222.", en: "Colour of the fringe, cords and tassels: gold #c9a23a, silver #b8bcc2, black #222222." } },
    frame: { type: "color", label: { de: "Portal", en: "Portal" }, default: "#2b2420",
      describe: { de: "Farbe von Pfeilern und Sturz: dunkles Holz #2b2420, Elfenbein #e8e0cc, Schwarz #161616.", en: "Colour of the pillars and the header: dark wood #2b2420, ivory #e8e0cc, black #161616." } },
  },
  presets: {
    "grand-theatre": { label: { de: "Großes Theater", en: "Grand theatre" }, values: { width: 7, height: 5, open: 0.7, folds: 12, frame: "#e8e0cc" } },
    "school-stage": { label: { de: "Schulbühne", en: "School stage" }, values: { width: 5, height: 3, open: 0, folds: 7, tieback: false, valance: "straight", colour: "#1f2f6e", trim: "#b8bcc2", frame: "#161616" } },
    "puppet-theatre": { label: { de: "Puppentheater", en: "Puppet theatre" }, values: { width: 2, height: 2, open: 0.8, folds: 5 } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 26000, drawCalls: 3 },
  build(p) {
    const t = new Parts();
    // The portal is hollow timber flats, drawn solid
    const portal = material("paint", p.frame, 1, 150), samt = material("paint", p.colour, 1, 300), borte = material("metal", p.trim, 1, 300);
    samt.side = DoubleSide;
    const W = p.width, H = p.height, hw = W / 2;
    // Pillars stand in front (z −0.15…0.15), the header spans them and reaches back over the rail
    const pb = Math.min(0.45, 0.14 + 0.04 * W), hs = Math.min(0.7, 0.3 + 0.06 * H), zr = -0.32;
    for (const s of [-1, 1]) {
      const x = s * (hw + pb / 2);
      t.add(portal, rounded(pb + 0.08, 0.3, 0.38, 0.015, x, 0.15, 0));
      t.add(portal, rounded(pb, H - 0.3, 0.3, 0.01, x, 0.3 + (H - 0.3) / 2, 0));
      t.add(portal, rounded(pb + 0.06, 0.1, 0.36, 0.012, x, H - 0.05, 0));
    }
    const breit = W + 2 * pb + 0.16;
    t.add(portal, rounded(breit, hs, 0.66, 0.015, 0, H + hs / 2, zr / 2 + 0.01));
    t.add(portal, rounded(breit + 0.06, 0.08, 0.42, 0.015, 0, H + hs - 0.04, 0.03));

    // The rail under the header, with the drapes hanging from it on a straight top hem
    const yo = H - 0.06, ru = 0.025;
    t.add(borte, rounded(W + 2 * pb, 0.04, 0.05, 0.008, 0, H - 0.02, zr));
    const offen = p.open, n = p.folds, aussen = hw + pb * 0.8;
    const yk = 0.36 * yo;
    for (const s of [-1, 1]) {
      // Each drape spans from its outer end behind the pillar to its inner edge; drawn open, it narrows and its folds deepen
      // The right drape hangs 4 cm in front of the left one, so they overlap cleanly when closed
      const zd = zr + s * 0.02;
      const breite0 = aussen + 0.12, breite = breite0 * (1 - 0.8 * offen);
      // With a tie-back the drape narrows towards the cord and billows below it
      const anteil = (y: number) => {
        if (!p.tieback) return 1;
        const k = y >= yk ? Math.pow((y - yk) / (yo - yk), 1.4) : Math.pow((yk - y) / yk, 1.3);
        return y >= yk ? 0.32 + 0.68 * k : 0.32 + 0.33 * k;
      };
      const tiefe = (w: number) => Math.min(0.1, 0.03 + 0.5 * (breite0 / n) * (1 - w / breite0));
      const reihen = p.tieback ? 24 : 2;
      t.add(samt, grid(n * 8, reihen, (u, v) => {
        const y = 0.02 + (yo - 0.02) * v, w = breite * anteil(y);
        const x = s * (aussen - w * u), a = tiefe(w);
        const welle = Math.sin(Math.PI * 2 * n * u - Math.PI / 2);
        return new Vector3(x, y, zd + a * welle * Math.min(1, u * 6 + 0.25));
      }, () => new Vector3(0, 0, 1)));
      // Rings on the rail every fold
      for (let i = 0; i <= n; i++) {
        const x = s * (aussen - (breite * i) / n);
        t.add(borte, new TorusGeometry(ru, 0.004, 4, 10).translate(x, yo + 0.02, zd));
      }
      if (p.tieback) {
        // The cord wraps the gathered drape, its tassel hangs on the inner side
        const w = breite * anteil(yk), a = tiefe(w);
        const xm = s * (aussen - w / 2);
        const rx = w / 2 + 0.03;
        t.add(borte, new TorusGeometry(1, 0.012 / rx, 6, 24).rotateX(Math.PI / 2).scale(rx, rx, a + 0.03).translate(xm, yk, zd));
        t.add(borte, quaste(s * (aussen - w - 0.02), yk, zd + a + 0.02, 0.16));
      }
    }

    if (p.valance !== "none") {
      // The valance hangs from the header's lower edge in front of the rail, with a fringe along its hem
      const zv = zr + 0.13, tief = Math.min(0.6, 0.12 * H), bogen = p.valance === "swags";
      const m = bogen ? Math.max(3, Math.round(W / 1.1)) : 1, bw = (W + 2 * pb) / m;
      const saum = (x: number) => {
        if (!bogen) return H - tief;
        const k = ((x + hw + pb) / bw) % 1;
        return H - tief * (0.45 + 0.55 * Math.sin(Math.PI * k));
      };
      const zv0 = (x: number, y: number) => zv + 0.025 * Math.sin((2 * Math.PI * x) / 0.22) * Math.min(1, (H - y) / 0.15);
      t.add(samt, grid(Math.round((W + 2 * pb) / 0.055), bogen ? 10 : 1, (u, v) => {
        const x = -hw - pb + (W + 2 * pb) * u, y = H - (H - saum(x)) * v;
        return new Vector3(x, y, zv0(x, y));
      }, () => new Vector3(0, 0, 1)));
      // Fringe: a band just in front of the hem, following it
      t.add(borte, grid(Math.round((W + 2 * pb) / 0.055), 1, (u, v) => {
        const x = -hw - pb + (W + 2 * pb) * u, y = saum(x) + 0.03 - 0.09 * v;
        return new Vector3(x, y, zv0(x, saum(x)) + 0.006);
      }, () => new Vector3(0, 0, 1)));
      if (bogen) for (let i = 1; i < m; i++) t.add(borte, quaste(-hw - pb + i * bw, H - tief * 0.45, zv + 0.03, 0.12));
    }
    return t.group();
  },
});

/** A tassel hanging from y: a knob, a waist and a skirt of threads, length l, at x, z. */
function quaste(x: number, y: number, z: number, l: number) {
  return turned([[0.001, y - l], [0.03 * l / 0.16, y - l], [0.034 * l / 0.16, y - l + 0.02], [0.014 * l / 0.16, y - 0.45 * l], [0.022 * l / 0.16, y - 0.3 * l],
    [0.022 * l / 0.16, y - 0.18 * l], [0.008, y - 0.08 * l], [0.004, y]], 12, x, 0, z);
}
