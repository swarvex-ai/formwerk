import { CylinderGeometry, ExtrudeGeometry, Path, Shape } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const glassFurnace = defineAsset({
  id: "glass-furnace", category: "architecture",
  title: { de: "Glasofen", en: "Glass furnace" },
  description: {
    de: "Ein gasbefeuerter Ofen für eine Glasbläserei auf einem Stahlgestell: ein Schmelzofen als stahlverkleideter Kasten mit einer Hubtür vor der glühenden Öffnung, oder ein Auftreibofen als liegende Trommel mit einem runden, glühenden Loch, in dem das Glas am Rohr wieder erhitzt wird. Mit Brenner, Gasleitung und Gebläse. Für Glashütten, Werkstätten, Museen und Märkte.",
    en: "A gas-fired furnace for a glassblowing studio on a steel stand: a melting furnace as a steel-clad box with a lift door in front of the glowing opening, or a glory hole as a lying drum with a round glowing port where the glass on the pipe is reheated. With a burner, a gas line and a blower. For glassworks, studios, museums and markets.",
  },
  params: {
    type: { type: "choice", label: { de: "Bauart", en: "Type" }, options: ["furnace", "glory-hole"], labels: { furnace: { de: "Schmelzofen", en: "Melting furnace" }, "glory-hole": { de: "Auftreibofen", en: "Glory hole" } }, default: "furnace",
      describe: { de: "Ein Kasten mit Hubtür, in dem das Glas im Tiegel schmilzt, oder eine liegende Trommel mit einem offenen runden Loch zum Nachwärmen.", en: "A box with a lift door where the glass melts in a crucible, or a lying drum with an open round port for reheating." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.2, step: 0.05, default: 0.8, unit: "m",
      describe: { de: "Breite des Schmelzofens (beim Auftreibofen ohne Wirkung): 0,6 m ein kleiner Studioofen, 0,8 m üblich, 1,2 m für einen großen Tiegel.", en: "Width of the melting furnace (no effect on a glory hole): 0.6 m a small studio furnace, 0.8 m usual, 1.2 m for a large crucible." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 1, step: 0.05, default: 0.75, unit: "m",
      describe: { de: "Höhe des Ofenkastens über dem Gestell, beim Auftreibofen der Durchmesser der Trommel: 0,5 m klein, 0,75 m üblich, 1 m groß.", en: "Height of the furnace box above the stand, for a glory hole the diameter of the drum: 0.5 m small, 0.75 m usual, 1 m large." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.6, max: 1.2, step: 0.05, default: 0.8, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten, beim Auftreibofen die Länge der Trommel: 0,6 m kurz, 0,8 m üblich, 1,2 m lang.", en: "Depth from front to back, for a glory hole the length of the drum: 0.6 m short, 0.8 m usual, 1.2 m long." } },
    stand: { type: "number", label: { de: "Gestellhöhe", en: "Stand height" }, min: 0.3, max: 0.9, step: 0.05, default: 0.55, unit: "m",
      describe: { de: "Höhe des Stahlgestells unter dem Ofen; sie bestimmt, auf welcher Höhe die Öffnung liegt: 0,4 m niedrig, 0,55 m üblich (Öffnung etwa auf Hüfthöhe), 0,8 m hoch.", en: "Height of the steel stand under the furnace; it sets how high the opening sits: 0.4 m low, 0.55 m usual (the opening about at hip height), 0.8 m high." } },
    mouth: { type: "number", label: { de: "Öffnung", en: "Opening" }, min: 0.3, max: 0.6, step: 0.05, default: 0.45,
      describe: { de: "Größe der Öffnung im Verhältnis zur Vorderseite: 0,3 ein kleines Arbeitsloch, 0,45 üblich, 0,6 eine weite Öffnung für große Stücke.", en: "Size of the opening relative to the front: 0.3 a small working port, 0.45 usual, 0.6 a wide opening for large pieces." } },
    lit: { type: "boolean", label: { de: "Beheizt", en: "Lit" }, default: true,
      describe: { de: "Orange glühendes Innere oder ein kalter, dunkler Ofen.", en: "A glowing orange inside, or a cold dark furnace." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#5f6b73",
      describe: { de: "Farbe der Stahlverkleidung: Grau #5f6b73, Hammerschlagblau #3e5a78, Ofenrot #8a3a2c.", en: "Colour of the steel cladding: grey #5f6b73, hammertone blue #3e5a78, furnace red #8a3a2c." } },
  },
  presets: {
    "studio-furnace": { label: { de: "Studioofen", en: "Studio furnace" }, values: { type: "furnace", width: 0.7, height: 0.7, depth: 0.75 } },
    "glory-hole": { label: { de: "Auftreibofen", en: "Glory hole" }, values: { type: "glory-hole", height: 0.7, depth: 0.9, mouth: 0.5 } },
    "large-glory-hole": { label: { de: "Großer Auftreibofen", en: "Large glory hole" }, values: { type: "glory-hole", height: 1, depth: 1.2, mouth: 0.55, stand: 0.45, colour: "#3e5a78" } },
    cold: { label: { de: "Kalt", en: "Cold" }, values: { lit: false, colour: "#8a3a2c" } },
  },
  rig: { door: { label: { de: "Hubtür", en: "Lift door" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.6 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 3000, drawCalls: 5 },
  build(p) {
    const mantel = material("paint", p.colour, 1, 900);
    const stahl = material("metal", "#3a3b3d");
    const stein = material("stone", "#d8c9a8", 3, undefined, { moss: 0 });
    const innen = p.lit ? material("glow", "#d9541c") : material("stone", "#2a2622", 4, undefined, { moss: 0 });
    const t = new Parts();
    const S = p.stand, D = p.depth, tube = 0.05;

    // An upright square-tube leg from y0
    const rahmen = (x: number, z: number, h: number, y0: number) => t.box(stahl, tube, h, tube, x, y0 + h / 2, z);

    if (p.type === "furnace") {
      const W = p.width, H = p.height, f = 0.1; // f: thickness of the front plate around the opening
      // 1. Stand: four legs, a frame under the body and rails low down
      const lx = W / 2 - tube / 2, lz = D / 2 - tube / 2;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) rahmen(sx * lx, sz * lz, S - tube, 0);
      for (const y of [S - tube / 2, 0.12]) {
        for (const s of [-1, 1]) {
          t.box(stahl, W, tube, tube, 0, y, s * lz);
          t.box(stahl, tube, tube, D - 2 * tube, s * lx, y, 0);
        }
      }

      // 2. Body: the cladding box behind a thick front plate with the opening
      t.add(mantel, rounded(W, H, D - f, 0.02, 0, S + H / 2, -f / 2));
      const ow = p.mouth * W, oh = 0.8 * p.mouth * H, oy = S + 0.45 * H, rim = 0.035;
      const platte = new Shape();
      platte.moveTo(-W / 2, 0); platte.lineTo(W / 2, 0); platte.lineTo(W / 2, H); platte.lineTo(-W / 2, H); platte.closePath();
      const loch = new Path();
      loch.moveTo(-ow / 2 - rim, oy - S - oh / 2 - rim); loch.lineTo(ow / 2 + rim, oy - S - oh / 2 - rim);
      loch.lineTo(ow / 2 + rim, oy - S + oh / 2 + rim); loch.lineTo(-ow / 2 - rim, oy - S + oh / 2 + rim); loch.closePath();
      platte.holes.push(loch);
      // Steel angles along the four upright edges and round the top
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.box(stahl, 0.04, H, 0.04, sx * (W / 2 - 0.015), S + H / 2, sz * (D / 2 - 0.015));
      for (const s of [-1, 1]) {
        t.box(stahl, W + 0.01, 0.04, 0.04, 0, S + H - 0.015, s * (D / 2 - 0.015));
        t.box(stahl, 0.04, 0.04, D + 0.01, s * (W / 2 - 0.015), S + H - 0.015, 0);
      }
      t.add(mantel, new ExtrudeGeometry(platte, { depth: f, bevelEnabled: false }).translate(0, S, D / 2 - f));

      // 3. Firebrick lining round the opening, and the glowing inside at its back
      const zl = D / 2 - f / 2;
      for (const s of [-1, 1]) {
        t.box(stein, ow + 2 * rim, rim, f, 0, oy + s * (oh / 2 + rim / 2), zl);
        t.box(stein, rim, oh, f, s * (ow / 2 + rim / 2), oy, zl);
      }
      t.box(innen, ow, oh, 0.01, 0, oy, D / 2 - f + 0.005);

      // 4. Lift door: a steel plate with a spy hole and a handle, running in two channels up the front
      const dw = ow + 2 * rim + 0.08, dh = oh + 2 * rim + 0.06, dt = 0.04, dz = D / 2 + 0.01 + dt / 2, lift = oh + 2 * rim + 0.02;
      const tuer = t.moving("door", 0, oy, dz, { max: Math.round(lift * 100) / 100 });
      const blatt = new Shape();
      blatt.moveTo(-dw / 2, -dh / 2); blatt.lineTo(dw / 2, -dh / 2); blatt.lineTo(dw / 2, dh / 2); blatt.lineTo(-dw / 2, dh / 2); blatt.closePath();
      const spion = new Path();
      spion.moveTo(0.04, 0); spion.absarc(0, 0, 0.04, 0, Math.PI * 2, false);
      blatt.holes.push(spion);
      tuer.add(mantel, new ExtrudeGeometry(blatt, { depth: dt, bevelEnabled: false, curveSegments: 6 }).translate(0, oy, dz - dt / 2));
      for (const s of [-1, 1]) tuer.box(mantel, 0.025, 0.04, 0.05, s * 0.12, oy - dh / 2 + 0.05, D / 2 + 0.01 + dt + 0.025);
      tuer.add(mantel, new CylinderGeometry(0.012, 0.012, 0.3, 8).rotateZ(Math.PI / 2).translate(0, oy - dh / 2 + 0.05, D / 2 + 0.01 + dt + 0.05));
      const gx = dw / 2 + 0.02, gy0 = oy - dh / 2, gy1 = oy + dh / 2 + lift + 0.04, gz = D / 2 + 0.01 + dt / 2;
      for (const s of [-1, 1]) t.box(stahl, 0.04, gy1 - gy0, dt + 0.02, s * gx, (gy0 + gy1) / 2, gz);
      t.box(stahl, 2 * gx + 0.04, 0.04, dt + 0.02, 0, gy1 + 0.02, gz);

      // 5. Burner on the right side with its gas line down to a blower on the floor
      const by = S + 0.55 * H, bz = -0.15 * D, bl = 0.22;
      t.add(stahl, new CylinderGeometry(0.045, 0.045, bl, 12).rotateZ(Math.PI / 2).translate(W / 2 + bl / 2, by, bz));
      t.add(stahl, new CylinderGeometry(0.07, 0.07, 0.02, 12).rotateZ(Math.PI / 2).translate(W / 2 + 0.01, by, bz));
      t.post(stahl, 0.02, by - 0.3, W / 2 + bl - 0.03, 0.3, bz, 8);
      t.add(stahl, rounded(0.24, 0.3, 0.3, 0.02, W / 2 + bl - 0.03, 0.15, bz));

      // 6. Flue on the top: a vent plate with a short stack
      t.box(stahl, 0.18, 0.03, 0.18, 0, S + H + 0.015, -0.2 * D);
      t.post(stahl, 0.06, 0.22, 0, S + H + 0.03, -0.2 * D, 12);
    } else {
      const R = p.height / 2, L = D, cy = S + R, rp = p.mouth * R * 0.8, dp = 0.1;
      // 1. Two cradles: legs from the floor to a cross bar under the drum, short posts up to its sides, rails between
      const cx = 0.6 * R, sy = Math.sqrt(R * R - cx * cx);
      for (const z of [-0.32 * L, 0.32 * L]) {
        for (const s of [-1, 1]) {
          rahmen(s * cx, z, S - tube, 0);
          t.box(stahl, tube, R - sy + 0.01, tube, s * cx, S + (R - sy) / 2, z);
        }
        t.box(stahl, 2 * cx + tube, tube, tube, 0, S - tube / 2, z);
      }
      for (const s of [-1, 1]) t.box(stahl, tube, tube, 0.64 * L + tube, s * cx, 0.12, 0);

      // 2. Drum: a lying cylinder from its back cap to the front face with the port, turned along z
      const zb = -L / 2;
      const along = (g: ReturnType<typeof turned>) => g.rotateX(Math.PI / 2).translate(0, cy, zb);
      // side, back and face as separate parts, so the edges stay sharp
      t.add(mantel, new CylinderGeometry(R, R, L, 32, 1, true).rotateX(Math.PI / 2).translate(0, cy, 0));
      t.add(mantel, along(turned([[0, 0], [R, 0]], 32)));
      t.add(mantel, along(turned([[R, L], [rp + 0.045, L]], 32)));
      // Steel bands round the drum
      for (const a of [0.12 * L, 0.88 * L - 0.05]) t.add(stahl, along(turned([[R, a], [R + 0.012, a], [R + 0.012, a + 0.05], [R, a + 0.05]], 32)));

      // 3. Port: a firebrick ring standing out of the face, lined to the glowing back
      t.add(stein, along(turned([[rp + 0.045, L], [rp + 0.045, L + 0.025], [rp, L + 0.025], [rp, L - dp]], 24)));
      t.add(innen, along(turned([[rp, L - dp], [0, L - dp]], 24)));

      // 4. Burner at the back with its gas line down to a blower on the floor
      const bl = 0.24;
      t.add(stahl, new CylinderGeometry(0.05, 0.05, bl, 12).rotateX(Math.PI / 2).translate(0, cy + 0.3 * R, zb - bl / 2));
      t.add(stahl, new CylinderGeometry(0.08, 0.08, 0.02, 12).rotateX(Math.PI / 2).translate(0, cy + 0.3 * R, zb - 0.01));
      t.post(stahl, 0.02, cy + 0.3 * R - 0.3, 0, 0.3, zb - bl + 0.03, 8);
      t.add(stahl, rounded(0.3, 0.3, 0.24, 0.02, 0, 0.15, zb - bl + 0.03));
    }
    return t.group();
  },
});
