import { circle, line, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, EDGE, largest } from "../shared";

export const laundry = defineIcon({
  id: "laundry", category: "objects",
  title: { de: "Wäsche", en: "Laundry" },
  description: {
    de: "Eine Waschmaschine von vorn für Wäsche, Waschküche und Waschsalon: ein Gehäuse mit runder Tür, darüber ein Drehknopf, Tasten oder eine Leiste.",
    en: "A washing machine seen from the front for laundry, utility rooms and laundromats: a body with a round door and a dial, buttons or a strip above it.",
  },
  params: {
    door: { type: "number", min: 3, max: 6.5, step: 0.25, default: 5.5, label: { de: "Tür", en: "Door" },
      describe: { de: "Radius der runden Tür in Rasterpunkten (von 24): 3 klein wie bei einem gestapelten Trockner, 5,5 üblich, 6,5 so groß, wie das Gehäuse erlaubt; sie passt sich dem Gehäuse an.", en: "Radius of the round door in grid units (of 24): 3 small like a stacked dryer, 5.5 usual, 6.5 as large as the body allows; it adapts to the body." } },
    controls: { type: "choice", options: ["dial", "buttons", "strip", "none"], default: "dial", label: { de: "Bedienung", en: "Controls" },
      labels: { dial: { de: "Drehknopf", en: "Dial" }, buttons: { de: "Tasten", en: "Buttons" }, strip: { de: "Leiste", en: "Strip" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Was oben über der Tür sitzt: ein Drehknopf rechts mit einer Anzeige links, drei kleine Tasten, eine durchgehende Leiste oder nichts für ein schlichtes Gehäuse mit größerer Tür.", en: "What sits at the top above the door: a dial at the right with a display at the left, three small buttons, a plain strip across, or nothing for a plain body with a larger door." } },
    glass: { type: "boolean", default: true, label: { de: "Glas", en: "Glass" },
      describe: { de: "Ein runder Glaseinsatz in der Tür, wie bei einem Frontlader; ohne ist die Tür ein schlichter Ring.", en: "A round glass pane in the door, as on a front loader; without it the door is a plain ring." } },
    corner: { type: "number", min: 0, max: 4, step: 0.5, default: 2, label: { de: "Ecken", en: "Corner" },
      describe: { de: "Radius der Gehäuseecken: 0 kantig, 2 üblich, 4 weich wie ein neueres Gerät.", en: "Radius of the body corners: 0 square, 2 usual, 4 soft like a newer machine." } },
  },
  presets: {
    washer: { label: { de: "Waschmaschine", en: "Washer" }, values: { controls: "dial", door: 5.5, glass: true } },
    laundromat: { label: { de: "Waschsalon", en: "Laundromat" }, values: { controls: "buttons", door: 5, corner: 1 } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { controls: "none", door: 6.5, corner: 3 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, r = pen.corners === "round" ? p.corner : 0, rand = 2 * hw + CLEAR;
    const maschine = (h: number): Part[] => {
      // The body a little narrower than tall; the controls sit in one row under its top edge (knobs are filled discs)
      const w = Math.min(h * 0.88, 24 - 2 * EDGE - pen.width), x0 = -w / 2, x1 = w / 2;
      const knopf = p.controls === "dial" ? 1.1 : 0.7, y = hw + CLEAR + knopf, ecke = Math.min(r, w / 4);
      const teile: Part[] = [area(rect(x0, 0, w, h, ecke))];
      // How far ink of radius k at height yy keeps from the sides: clear of the straight side and of the corner arc
      const innen = (yy: number, k: number) => {
        const frei = hw + CLEAR + k, d = ecke - frei, dy = ecke - yy;
        return yy >= ecke ? frei : Math.max(frei, d > dy ? ecke - Math.sqrt(d * d - dy * dy) : ecke);
      };
      if (p.controls === "dial") {
        // A dial at the right, a display as a short bar at the left
        teile.push(detail(circle([x1 - innen(y, knopf), y], knopf), true), detail(line([x0 + innen(y, hw), y], [x0 + innen(y, hw) + Math.min(3.5, w * 0.22), y])));
      } else if (p.controls === "buttons") {
        for (let i = 0; i < 3; i++) teile.push(detail(circle([x1 - innen(y, knopf) - i * (2 * knopf + CLEAR), y], knopf), true));
      } else if (p.controls === "strip") {
        teile.push(detail(line([x0 + innen(rand, hw), rand], [x1 - innen(rand, hw), rand])));
      }
      // The door ring in the middle of what is left, with clear room to the controls, the sides and the bottom
      const oben = p.controls === "none" ? rand : p.controls === "strip" ? 2 * rand : pen.width + 2 * CLEAR + 2 * knopf;
      const c: Pt = [0, (oben + h - rand) / 2];
      const tuer = Math.max(1.5, Math.min(p.door, (h - rand - oben) / 2, w / 2 - rand));
      teile.push(detail(circle(c, tuer)));
      const glas = tuer - hw - CLEAR;
      if (p.glass && glas >= 0.6) teile.push(detail(circle(c, glas), true));
      return teile;
    };
    return largest(14, 21.5, pen, maschine);
  },
});
