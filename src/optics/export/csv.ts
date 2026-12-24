/**
 * CSV writer — every published position of a lens in one table for spreadsheets.
 *
 * The one format that takes every lens: mirror, annular and diffractive systems get the columns that describe them.
 * A table of positions comes first, then one row per surface with a thickness column for each position. UTF-8 with a
 * byte-order mark, so that a spreadsheet shows accents.
 */

import { mediumDispersion } from "./exportModel.js";
import type { ExportModel, ExportSurface } from "./exportTypes.js";
import { MOVEMENT_TEXT, fileText, glassLines, indexText, num, sourceLines } from "./text.js";

const BYTE_ORDER_MARK = "\ufeff";
const SLIDER_DISTANCE = "focus slider";

type Column<Row> = readonly [heading: string, cell: (row: Row, index: number) => string];

/**
 * Write a lens as a surface table.
 *
 * @param models - the lens at every published position, each with all of its air apertures so that the rows agree
 * @returns `.csv` text with CRLF line ends: a comment block, the positions, a blank line, the surfaces
 */
export function writeCsv(models: readonly ExportModel[]): string {
  const [lens] = models;
  return (
    BYTE_ORDER_MARK +
    fileText([
      ...[lens.name, ...sourceLines(lens), ...glassLines(lens), ...tableNotes(models)].map((line) =>
        csvRow([`# ${line}`]),
      ),
      ...tableRows(positionColumns(models), models),
      "",
      ...tableRows(surfaceColumns(models), lens.surfaces),
    ])
  );
}

function tableRows<Row>(columns: readonly Column<Row>[], rows: readonly Row[]): string[] {
  return [
    csvRow(columns.map(([heading]) => heading)),
    ...rows.map((row, i) => csvRow(columns.map(([, cell]) => cell(row, i)))),
  ];
}

/* ── Columns ── */

/** Whether a surface's clear radius is the same at every position, so that one cell can hold it. */
function hasFixedAperture(models: readonly ExportModel[], index: number): boolean {
  return models.every(({ surfaces }) => surfaces[index].semiDiameter === models[0].surfaces[index].semiDiameter);
}

function positionColumns(models: readonly ExportModel[]): Column<ExportModel>[] {
  return [
    ["position", ({ position }) => position.name],
    ["focal_length_mm", ({ focalLengthMm }) => num(focalLengthMm)],
    ["f_number", ({ position }) => num(position.fNumber)],
    [
      "object_distance_mm",
      ({ position }) => (position.objectDistanceMm === null ? "Infinity" : num(position.objectDistanceMm)),
    ],
    [
      "object_distance_from",
      ({ position }) =>
        position.objectDistanceMm === null ? "" : position.distanceCertified ? "source" : SLIDER_DISTANCE,
    ],
    ["stop_semi_diameter_mm", ({ stopSemiDiameterMm }) => num(stopSemiDiameterMm)],
    ["half_field_deg", ({ halfFieldDeg }) => num(halfFieldDeg)],
    // The stop has its own column; anything else that opens with the zoom is an extra aperture in an air gap.
    ...models[0].surfaces.flatMap(({ label, isStop }, index): Column<ExportModel>[] =>
      isStop || hasFixedAperture(models, index)
        ? []
        : [[`${label}_semi_diameter_mm`, ({ surfaces }) => num(surfaces[index].semiDiameter)]],
    ),
  ];
}

/** Fixed columns first; the optional ones appear only where some surface uses them. */
function surfaceColumns(models: readonly ExportModel[]): Column<ExportSurface>[] {
  const { surfaces, primaryLine } = models[0];
  const powers = [...new Set(surfaces.flatMap(({ terms }) => terms.map(({ power }) => power)))].sort((a, b) => a - b);
  const columns: (Column<ExportSurface> | false)[] = [
    ["surface", ({ label }) => label],
    surfaces.some(({ interaction }) => interaction !== "refract") && ["interaction", ({ interaction }) => interaction],
    ["radius_mm", ({ radius }) => (radius === null ? "Infinity" : num(radius))],
    ...models.map(
      (model): Column<ExportSurface> => [
        `thickness_mm_${model.position.name}`,
        (_, index) => num(model.surfaces[index].thickness),
      ],
    ),
    ["medium", ({ medium }) => medium?.name ?? "air"],
    ["glass", ({ medium }) => medium?.glass ?? ""],
    ["n_primary", ({ statedIndex }) => indexText(statedIndex)],
    primaryLine === null && ["index_line", ({ statedLine }) => statedLine ?? ""],
    ["vd", ({ medium }) => abbeText(medium)],
    [
      "clear_semi_diameter_mm",
      ({ clips, semiDiameter }, index) => (clips && hasFixedAperture(models, index) ? num(semiDiameter) : ""),
    ],
    surfaces.some(({ innerSemiDiameter }) => innerSemiDiameter > 0) && [
      "inner_semi_diameter_mm",
      ({ innerSemiDiameter }) => (innerSemiDiameter > 0 ? num(innerSemiDiameter) : ""),
    ],
    ["stop", ({ isStop }) => (isStop ? "yes" : "")],
    surfaces.some(({ conic }) => conic !== 0) && ["K", ({ conic }) => (conic === 0 ? "" : num(conic))],
    ...powers.map(
      (power): Column<ExportSurface> => [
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

/* ── Comments ── */

/** How to read the two tables, and what a surface row cannot hold. */
function tableNotes(models: readonly ExportModel[]): string[] {
  const [{ surfaces, primaryLine, state }] = models;
  const { imageSurface, flags, opticalPath, perspectiveControl } = state.lens;
  const order = opticalPath.surfaceLabels;
  const folded = flags.isFoldedOptics;
  return [
    "Every position the source publishes, wide open. Each has its own thickness_mm column in the surface table.",
    "A radius is positive when its center lies toward the image. A thickness runs to the next row, the last one to the image.",
    ...(models.some(({ position }) => !position.distanceCertified)
      ? [`An object distance from the ${SLIDER_DISTANCE} is this site's, not one the source states.`]
      : []),
    ...(surfaces.some((_, index) => !hasFixedAperture(models, index))
      ? ["A clear semi-diameter that changes with the position is in the table of positions."]
      : []),
    ...(!folded && models.some((model) => model.surfaces.some(({ thickness }) => thickness < 0))
      ? ["A negative thickness beside an extra aperture means that its plane lies past the vertex of a curved surface."]
      : []),
    ...(perspectiveControl ? [MOVEMENT_TEXT] : []),
    ...(primaryLine === null ? ["Each index is for the spectral line in its index_line column."] : []),
    ...(surfaces.some(({ clips }) => !clips) ? ["A cover plate without a stated rim has no clear semi-diameter."] : []),
    ...(surfaces.some(({ conic, terms }) => conic !== 0 || terms.length > 0)
      ? ["Sag = c*r^2 / (1 + sqrt(1 - (1 + K)*c^2*r^2)) + sum of An*r^n, with c = 1/radius and r in mm."]
      : []),
    ...(folded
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
