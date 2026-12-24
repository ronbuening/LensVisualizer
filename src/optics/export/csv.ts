/**
 * CSV writer — an export model as a surface table for spreadsheets.
 *
 * The one format that takes every lens: mirror, annular and diffractive systems get the columns that describe them.
 * UTF-8 with a byte-order mark, so that a spreadsheet shows accents.
 */

import type { ExportModel, ExportNote, ExportSurface } from "./exportTypes.js";
import { mediumDispersion } from "./exportModel.js";
import { fileText, headerLines, indexText, num } from "./text.js";

const BYTE_ORDER_MARK = "\ufeff";

type Column = readonly [heading: string, cell: (surface: ExportSurface) => string];

/**
 * Write a model as a surface table.
 *
 * @param model - neutral model of any state
 * @param notes - notes to repeat in the header
 * @returns `.csv` text: a comment block, one heading row and one row per surface, with CRLF line ends
 */
export function writeCsv(model: ExportModel, notes: readonly ExportNote[]): string {
  const columns = tableColumns(model);
  return (
    BYTE_ORDER_MARK +
    fileText([
      ...[model.name, ...headerLines(model, notes), ...tableNotes(model)].map((line) => csvRow([`# ${line}`])),
      csvRow(columns.map(([heading]) => heading)),
      ...model.surfaces.map((surface) => csvRow(columns.map(([, cell]) => cell(surface)))),
    ])
  );
}

/** Fixed columns first; the rest appear only where some surface uses them. */
function tableColumns({ surfaces, primaryLine }: ExportModel): Column[] {
  const powers = [...new Set(surfaces.flatMap(({ terms }) => terms.map(({ power }) => power)))].sort((a, b) => a - b);
  const columns: (Column | false)[] = [
    ["surface", ({ label }) => label],
    surfaces.some(({ interaction }) => interaction !== "refract") && ["interaction", ({ interaction }) => interaction],
    ["radius_mm", ({ radius }) => (radius === null ? "Infinity" : num(radius))],
    ["thickness_mm", ({ thickness }) => num(thickness)],
    ["medium", ({ medium }) => medium?.name ?? "air"],
    ["glass", ({ medium }) => medium?.glass ?? ""],
    ["n_primary", ({ statedIndex }) => indexText(statedIndex)],
    primaryLine === null && ["index_line", ({ statedLine }) => statedLine ?? ""],
    ["vd", ({ medium }) => abbeText(medium)],
    ["clear_semi_diameter_mm", ({ clips, semiDiameter }) => (clips ? num(semiDiameter) : "")],
    surfaces.some(({ innerSemiDiameter }) => innerSemiDiameter > 0) && [
      "inner_semi_diameter_mm",
      ({ innerSemiDiameter }) => (innerSemiDiameter > 0 ? num(innerSemiDiameter) : ""),
    ],
    ["stop", ({ isStop }) => (isStop ? "yes" : "")],
    surfaces.some(({ conic }) => conic !== 0) && ["K", ({ conic }) => (conic === 0 ? "" : num(conic))],
    ...powers.map(
      (power): Column => [
        `A${power}`,
        ({ terms }) => {
          const term = terms.find((candidate) => candidate.power === power);
          return term ? num(term.coefficient) : "";
        },
      ],
    ),
  ];
  return columns.filter((column) => column !== false);
}

/** Abbe number at the d line. Eight-decimal indices do not carry more than four decimals of it. */
function abbeText(medium: ExportSurface["medium"]): string {
  const dispersion = medium && mediumDispersion(medium);
  return dispersion ? num(Number(dispersion.vd.toFixed(4))) : "";
}

/** How to read the table, and what a surface row cannot hold. */
function tableNotes({ surfaces, primaryLine, request }: ExportModel): string[] {
  const { state } = request;
  const { imageSurface, flags, opticalPath } = state.lens;
  const order = opticalPath.surfaceLabels;
  return [
    "A radius is positive when its center lies toward the image. A thickness runs to the next row, the last one to the image.",
    ...(primaryLine === null ? ["Each index is for the spectral line in its index_line column."] : []),
    ...(surfaces.some(({ clips }) => !clips) ? ["A cover plate without a stated rim has no clear semi-diameter."] : []),
    ...(surfaces.some(({ conic, terms }) => conic !== 0 || terms.length > 0)
      ? ["Sag = c*r^2 / (1 + sqrt(1 - (1 + K)*c^2*r^2)) + sum of An*r^n, with c = 1/radius and r in mm."]
      : []),
    ...(flags.isFoldedOptics
      ? [
          order?.length
            ? `Rows are in listed order. The light path starts: ${order.join(", ")}.`
            : "Rows are in listed order, not the order light meets them.",
        ]
      : []),
    ...state.surfaces.flatMap(({ label, diffractive }) =>
      diffractive
        ? [
            `Surface ${label} is diffractive: order ${diffractive.diffractionOrder} at ${num(
              diffractive.referenceWavelengthNm,
            )} nm, optical path in mm = ${diffractive.source.terms
              .map(({ radialPower, coefficient }) => `(${num(coefficient)})*r^${radialPower}`)
              .join(" + ")}.`,
          ]
        : [],
    ),
    ...(imageSurface
      ? [
          `The image surface is ${imageSurface.kind}, radius ${num(imageSurface.radius)} mm${
            imageSurface.conic ? `, K ${num(imageSurface.conic)}` : ""
          }${imageSurface.profile.hasPolynomial ? ", with polynomial terms not listed here" : ""}.`,
        ]
      : []),
  ];
}

/** Quote a cell that holds a separator, a quote or a line break, as RFC 4180 asks. */
function csvRow(cells: readonly string[]): string {
  return cells.map((cell) => (/[",\r\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell)).join(",");
}
