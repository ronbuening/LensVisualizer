/**
 * Zemax writer — an export model as OpticStudio `.zmx` text.
 *
 * Syntax and its evidence: agent_docs/architecture/prescription-export.md, "Zemax `.zmx`".
 */

import type { ExportMedium, ExportModel, ExportSurface } from "./exportTypes.js";
import { mediumDispersion } from "./exportModel.js";
import { glassTable } from "./glassTable.js";
import { asciiText, fileText, headerLines, micronText, num, wrapText, writtenFieldsDeg } from "./text.js";

/** Longest text a `NOTE 0` line carries in genuine files; a longer note goes on in the next line. */
const NOTE_WIDTH = 200;
/** `XFLN`, `YFLN` and `FWGN` always list 12 fields. */
const FIELD_SLOTS = 12;
/** Highest power `EVENASPH` holds. */
const EVENASPH_MAX_POWER = 16;

/**
 * Write a model as a Zemax lens file.
 *
 * @param model - neutral model of a sequential, refractive lens
 * @param catalog - name of the glass catalog that holds the lens's glasses (`agf.ts`); without one, each glass is a model
 * glass that OpticStudio completes from three numbers
 * @returns `.zmx` text, ASCII with CRLF line ends
 */
export function writeZemax(model: ExportModel, catalog?: string): string {
  const slots = (values: readonly number[], fill: number) =>
    [...values.map(num), ...Array<string>(FIELD_SLOTS - values.length).fill(String(fill))].join(" ");
  const fields = writtenFieldsDeg(model);
  const header = [
    ...headerLines(model),
    catalog
      ? `Glass comes from the catalog ${catalog}.agf, which must be in OpticStudio's glass catalog folder.`
      : "Model glasses are exact at the d line only; OpticStudio fits the other lines.",
    "Switch on ray aiming for off-axis results.",
  ];
  const {
    surfaces,
    wavelengthsNm,
    position: { objectDistanceMm },
  } = model;
  const { names } = glassTable(surfaces);
  return fileText([
    "VERS 140124 258 36214",
    "MODE SEQ",
    `NAME ${asciiText(model.name)}`,
    // NOTE 4 ends a line of the note.
    ...header.flatMap((line) => [...wrapText(asciiText(line), NOTE_WIDTH).map((text) => `NOTE 0 ${text}`), "NOTE 4"]),
    "UNIT MM X W X CM MR CPMM",
    "FLOA",
    "ENVD 20 1 0",
    ...(catalog ? [`GCAT ${catalog}`] : []),
    `FTYP 0 0 ${fields.length} ${wavelengthsNm.length} 0 0 0`,
    `XFLN ${slots([], 0)}`,
    `YFLN ${slots(fields, 0)}`,
    `FWGN ${slots([], 1)}`,
    ...wavelengthsNm.map((nm, i) => `WAVM ${i + 1} ${micronText(nm)} 1`),
    "PWAV 1",
    ...plainSurface(0, objectDistanceMm === null ? "INFINITY" : num(objectDistanceMm)),
    ...surfaces.flatMap((surface, i) =>
      lensSurface(surface, i + 1, i === 0 || surfaces[i - 1].medium === null, catalog ? names[i] : null),
    ),
    ...plainSurface(surfaces.length + 1, "0"),
  ]);
}

/** The object or image surface. */
function plainSurface(number: number, thickness: string): string[] {
  return [`SURF ${number}`, "  TYPE STANDARD", '  CURV 0 0 0 0 0 ""', `  DISZ ${thickness}`];
}

function lensSurface(surface: ExportSurface, number: number, airBefore: boolean, glassName: string | null): string[] {
  const { medium, clips, isStop } = surface;
  const radius = num(surface.semiDiameter);
  return [
    `SURF ${number}`,
    ...(isStop ? ["  STOP"] : []),
    ...shape(surface),
    `  COMM ${asciiText([surface.label, medium?.glass].filter(Boolean).join(" | "))}`,
    `  DISZ ${num(surface.thickness)}`,
    ...(medium ? [glassLine(medium, glassName)] : []),
    `  DIAM ${radius} ${clips ? 1 : 0} 0 0 1 ""`,
    // A fixed semi-diameter stops rays at glass only; between two airs the surface needs an aperture of its own.
    ...(clips && !medium && airBefore ? [`  CLAP 0 ${radius} 0`] : []),
  ];
}

function shape({ radius, conic, terms }: ExportSurface): string[] {
  const base = [
    `  CURV ${num(radius === null ? 0 : 1 / radius)} 0 0 0 0 ""`,
    ...(conic ? [`  CONI ${num(conic)}`] : []),
  ];
  if (!terms.length) return ["  TYPE STANDARD", ...base];
  const odd = terms.some(({ power }) => power % 2 === 1);
  const top = terms[terms.length - 1].power;
  if (!odd && top <= EVENASPH_MAX_POWER)
    return [
      "  TYPE EVENASPH",
      ...base,
      ...terms.map(({ power, coefficient }) => `  PARM ${power / 2} ${num(coefficient)}`),
    ];
  // Extended types list the last term number, the normalisation radius (1 mm keeps our coefficients), then every term.
  const termNumber = (power: number) => (odd ? power : power / 2);
  const values = Array<number>(termNumber(top)).fill(0);
  for (const { power, coefficient } of terms) values[termNumber(power) - 1] = coefficient;
  return [
    `  TYPE ${odd ? "XOSPHERE" : "XASPHERE"}`,
    ...base,
    ...[termNumber(top), 1, ...values].map((value, i) => `  XDAT ${i + 1} ${num(value)} 0 0 1 0 0 ""`),
  ];
}

/** A named catalog glass, or a model glass: index at d, Abbe number and Zemax's partial-dispersion term. */
function glassLine(medium: ExportMedium, name: string | null): string {
  const { vd, dPgF } = mediumDispersion(medium) ?? { vd: 0, dPgF: 0 };
  const nd = num(medium.modelIndices[0]);
  return name
    ? `  GLAS ${name} 0 0 ${nd} ${num(vd)} 0 0 0 0 0 0`
    : `  GLAS ___BLANK 1 0 ${nd} ${num(vd)} ${num(dPgF)} 0 0 0 0 0`;
}
