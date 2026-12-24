/**
 * CODE V writer — an export model as a `.seq` command file.
 *
 * Syntax and its evidence: agent_docs/prescription-export-formats.md, "CODE V `.seq`".
 */

import { entrancePupil } from "../field/geometry.js";
import type { ExportModel, ExportNote, ExportSurface } from "./exportTypes.js";
import { asciiText, fileText, headerLines, indexText, num, wrapText, writtenFieldsDeg } from "./text.js";
import { glassTable } from "./glassTable.js";

/** `ASP` coefficients by power of r. There is no `I`, and no letter for an odd power. */
const LETTERS: Readonly<Record<number, string>> = {
  4: "A",
  6: "B",
  8: "C",
  10: "D",
  12: "E",
  14: "F",
  16: "G",
  18: "H",
  20: "J",
};
const COMMENT_WIDTH = 78;

/**
 * Whether `ASP` has a coefficient for a power of r.
 *
 * @param power - exponent of r in the sag polynomial
 * @returns true for the even powers 4 to 20
 */
export function codeVHoldsPower(power: number): boolean {
  return LETTERS[power] !== undefined;
}

/**
 * Write a model as a CODE V command file.
 *
 * @param model - neutral model of a sequential, refractive state whose aspheres `codeVHoldsPower` admits
 * @param notes - notes to repeat in the header
 * @returns `.seq` text, ASCII with CRLF line ends
 */
export function writeCodeV(model: ExportModel, notes: readonly ExportNote[]): string {
  const { state, stopSemiDiameterMm } = model.request;
  const { epSD } = entrancePupil(state, { stopSD: stopSemiDiameterMm });
  // CODE V sorts WL from long to short, then applies REF by position, so every list is written in that order.
  const order = model.wavelengthsNm.map((_, i) => i).sort((a, b) => model.wavelengthsNm[b] - model.wavelengthsNm[a]);
  const wavelengths = order.map((i) => num(model.wavelengthsNm[i])).join(" ");
  const { names, glasses } = glassTable(model.surfaces);
  return fileText([
    ...headerLines(model, notes).flatMap((line) =>
      wrapText(commandText(line), COMMENT_WIDTH).map((text) => `! ${text}`),
    ),
    "LEN NEW",
    "RDM Y",
    `TITLE '${commandText(model.name).replace(/'/g, " ")}'`,
    "DIM M",
    `EPD ${num(2 * epSD)}`,
    `WL ${wavelengths}`,
    `REF ${order.indexOf(0) + 1}`,
    `WTW ${order.map(() => 1).join(" ")}`,
    `YAN ${writtenFieldsDeg(model).map(num).join(" ")}`,
    "PRV",
    `  PWL ${wavelengths}`,
    ...glasses.map(
      ({ name, indices, glass }) =>
        `  '${name}' ${order.map((i) => indexText(indices[i])).join(" ")}${glass ? ` ! ${commandText(glass)}` : ""}`,
    ),
    "END",
    `SO 0 ${model.objectDistanceMm === null ? "1E+10" : num(model.objectDistanceMm)}`,
    ...model.surfaces.flatMap((surface, i) => lensSurface(surface, names[i])),
    "SI 0 0",
    "GO",
  ]);
}

function lensSurface(surface: ExportSurface, glass: string | null): string[] {
  const { radius, thickness, conic, terms } = surface;
  return [
    `S ${num(radius ?? 0)} ${num(thickness)}${glass ? ` '${glass}'` : ""} ! ${commandText(surface.label)}`,
    ...(surface.isStop ? ["  STO"] : []),
    ...(terms.length ? ["  ASP"] : conic ? ["  CON"] : []),
    ...(conic ? [`  K ${num(conic)}`] : []),
    ...terms.map(({ power, coefficient }) => `  ${LETTERS[power]} ${num(coefficient)}`),
    ...(surface.clips ? [`  CIR ${num(surface.semiDiameter)}`] : []),
  ];
}

/**
 * ASCII text without the characters that end or join commands. They go from comments too: ray-optics reads a `&` in a
 * comment as a continued line.
 */
function commandText(text: string): string {
  return asciiText(text).replace(/&/g, "and").replace(/;/g, ",").replace(/!/g, " ");
}
