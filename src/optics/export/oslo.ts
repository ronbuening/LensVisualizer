/**
 * OSLO writer — an export model as a `.len` file, a list of OSLO commands.
 *
 * Syntax and its evidence: agent_docs/prescription-export-formats.md, "OSLO `.len`".
 */

import { axialFanSemiDiameter, entrancePupil } from "../field/geometry.js";
import type { ExportAsphereTerm, ExportModel, ExportNote, ExportSurface } from "./exportTypes.js";
import { glassTable } from "./glassTable.js";
import { asciiText, fileText, headerLines, indexText, micronText, num, wrapText, writtenFieldsDeg } from "./text.js";

/** OSLO starts with three wavelengths, primary first; the g line is left out. */
const WAVELENGTHS = 3;
const COMMENT_WIDTH = 78;
/** Coefficients with a command of their own; anything else needs `ASP`. */
const LETTERS: Readonly<Record<number, string>> = { 4: "AD", 6: "AE", 8: "AF", 10: "AG" };

/**
 * Write a model as an OSLO lens file.
 *
 * @param model - neutral model of a sequential, refractive state
 * @param notes - notes to repeat in the header
 * @returns `.len` text, ASCII with CRLF line ends
 */
export function writeOslo(model: ExportModel, notes: readonly ExportNote[]): string {
  const imageNumber = model.surfaces.length + 1;
  const wavelengths = `WV ${model.wavelengthsNm.slice(0, WAVELENGTHS).map(micronText).join(" ")}`;
  const { names } = glassTable(model.surfaces);
  return fileText([
    "// OSLO 6.1 0 0 0",
    ...headerLines(model, notes).flatMap((line) =>
      wrapText(asciiText(line), COMMENT_WIDTH).map((text) => `// ${text}`),
    ),
    `LEN NEW "${asciiText(model.name).replace(/["\\]/g, "")}" ${num(model.focalLengthMm)} ${imageNumber}`,
    `EBR ${num(beamRadius(model))}`,
    fieldLine(model),
    'DES "Surface & Stop"',
    "UNI 1.0",
    // GLA MOD reads its indices against the wavelengths already set.
    wavelengths,
    "AIR",
    `  TH ${model.objectDistanceMm === null ? "1.0E+20" : num(model.objectDistanceMm)}`,
    "NXT",
    ...model.surfaces.flatMap((surface, i) => lensSurface(surface, names[i])),
    "AIR",
    wavelengths,
    `WW ${Array<number>(WAVELENGTHS).fill(1).join(" ")}`,
    `END ${imageNumber}`,
  ]);
}

/**
 * OSLO's entrance beam radius is the axial beam's height at surface 1, not the entrance pupil. The two agree for an
 * object at infinity and part as it comes closer.
 */
function beamRadius({ request, objectDistanceMm }: ExportModel): number {
  const { state, stopSemiDiameterMm: stopSD } = request;
  const slopePerHeight = objectDistanceMm === null ? 0 : 1 / objectDistanceMm;
  return axialFanSemiDiameter(state, { stopSD, slopePerHeight }) ?? entrancePupil(state, { stopSD }).epSD;
}

/**
 * OSLO states the field as an angle for an object at infinity and as the object's height for one at a finite distance.
 * The height is taken from the first vertex, where this site measures the field angle of a finite object.
 */
function fieldLine(model: ExportModel): string {
  const angleDeg = writtenFieldsDeg(model).at(-1)!;
  if (model.objectDistanceMm === null) return `ANG ${num(angleDeg)}`;
  // eslint-disable-next-line no-restricted-syntax -- height of an object point, not a field launch
  return `OBH ${num(model.objectDistanceMm * Math.tan((angleDeg * Math.PI) / 180))}`;
}

function lensSurface(surface: ExportSurface, glass: string | null): string[] {
  const { radius, medium, conic, terms } = surface;
  return [
    medium ? `GLA MOD ${glass} ${medium.indices.slice(0, WAVELENGTHS).map(indexText).join(" ")}` : "AIR",
    ...(radius === null ? [] : [`  RD ${num(radius)}`]),
    `  TH ${num(surface.thickness)}`,
    `  AP ${surface.clips ? "CHK " : ""}${num(surface.semiDiameter)}`,
    ...(surface.isStop ? ["  AST"] : []),
    ...(conic ? [`  CC ${num(conic)}`] : []),
    ...asphere(terms),
    "NXT",
  ];
}

function asphere(terms: readonly ExportAsphereTerm[]): string[] {
  if (!terms.length) return [];
  if (terms.every(({ power }) => LETTERS[power]))
    return terms.map(({ power, coefficient }) => `  ${LETTERS[power]} ${num(coefficient)}`);
  // ASR: ASi multiplies r^(2i). ARA: ASi multiplies r^i.
  const odd = terms.some(({ power }) => power % 2 === 1);
  const order = (power: number) => (odd ? power : power / 2);
  return [
    `  ASP ${odd ? "ARA" : "ASR"} ${order(terms[terms.length - 1].power)}`,
    ...terms.map(({ power, coefficient }) => `  AS${order(power)} ${num(coefficient)}`),
  ];
}
