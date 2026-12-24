/** Small synthetic lenses for the prescription export tests, each just large enough to show one rule. */
import { expect } from "vitest";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { buildLens } from "../../../../src/optics/buildLens.js";
import {
  buildExportModel,
  exportPositions,
  exportPrescription,
  exportPrescriptionTable,
} from "../../../../src/optics/prescriptionExport.js";
import type { ExportFormat, ExportModel } from "../../../../src/optics/prescriptionExport.js";

/** A stop and a biconvex singlet, published at infinity. Its texts carry characters no lens format takes. */
export function singletFile(overrides: Partial<LensDataV2Input> = {}): LensDataV2Input {
  return {
    schema: 2,
    key: "export-singlet",
    maker: "Custom",
    name: "Müller & Søn “Test”; 12¼ in f/4!",
    source: {
      patentNumber: "US 1,234,567 A",
      example: { label: "Example 2", id: "2" },
      patentYear: 1950,
      authors: ["José Müller"],
      assignees: ["Custom"],
    },
    elements: [
      {
        id: 1,
        name: "L1",
        label: "Front",
        type: "Biconvex Positive",
        nd: 1.5168,
        vd: 64.17,
        glass: "N-BK7 (equivalent; supplier unknown)",
      },
    ],
    surfaces: [
      { label: "STO", R: "flat", d: 2 },
      { label: "1", R: 50, d: 5, sd: 12, medium: 1 },
      { label: "2", R: -50, sd: 12 },
    ],
    focus: { closeFocusM: 0.5 },
    gaps: { "2": { label: "BF", values: [[47, 53]] } },
    aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8] },
    layout: { yScFill: 0.55 },
    ...overrides,
  };
}

/** The singlet with other fields on its front glass surface. */
export function singletWith(
  front: Partial<LensDataV2Input["surfaces"][number]>,
  overrides: Partial<LensDataV2Input> = {},
): LensDataV2Input {
  const file = singletFile(overrides);
  file.surfaces[1] = { ...file.surfaces[1], ...front };
  return file;
}

/** The singlet with a published close row, its object distance certified when given. */
export function focusingFile(
  certified?: Pick<
    NonNullable<LensDataV2Input["focus"]["conjugates"]>[number],
    "objectDistanceMm" | "distanceReference"
  >,
): LensDataV2Input {
  return singletFile({
    focus: {
      closeFocusM: 0.5,
      ...(certified
        ? { conjugates: [{ zoomStation: 0, keyframe: 1, source: "Synthetic", ...certified }] }
        : { published: [1] }),
    },
  });
}

/** Three zoom stations. The source tabulates the middle one at infinity only and the last one not at all. */
export function zoomFile(): LensDataV2Input {
  return singletFile({
    zoom: {
      stations: [
        { focalLengthMm: 49.2, publishedFocus: [1] },
        { focalLengthMm: 60 },
        { focalLengthMm: 70, published: false },
      ],
    },
    surfaces: [
      { label: "STO", R: "flat" },
      { label: "1", R: 50, d: 5, sd: 12, medium: 1 },
      { label: "2", R: -50, sd: 12 },
    ],
    gaps: {
      STO: {
        values: [
          [2, 2],
          [9.1, 9.1],
          [20, 20],
        ],
      },
      "2": {
        values: [
          [47, 53],
          [45.3, 51],
          [42, 48],
        ],
      },
    },
  });
}

export function runtimeLens(input: LensDataV2Input | RuntimeLens): RuntimeLens {
  return "schema" in input ? buildLens(input) : input;
}

/** The export model of a lens at one of its published positions, by its place in the list. */
export function modelAt(input: LensDataV2Input | RuntimeLens, at = 0): ExportModel {
  const lens = runtimeLens(input);
  return buildExportModel(lens, exportPositions(lens)[at]);
}

function linesOf(text: string): string[] {
  expect(text.endsWith("\r\n")).toBe(true);
  return text.slice(0, -2).split("\r\n");
}

/** The lines of a lens file that the test expects to be written. */
export function exportedLines(input: LensDataV2Input | RuntimeLens, format: ExportFormat, at = 0): string[] {
  const lens = runtimeLens(input);
  const result = exportPrescription(lens, exportPositions(lens)[at], format);
  if (!result.ok) throw new Error(`Refused: ${result.problems.join(", ")}`);
  return linesOf(result.text);
}

/** The table of a lens: its comments, its positions and its surfaces, one string per row. */
export function exportedTable(input: LensDataV2Input | RuntimeLens) {
  const lines = linesOf(exportPrescriptionTable(runtimeLens(input)).text);
  const isComment = (line: string) => /^\ufeff?"?#/.test(line);
  const rows = lines.filter((line) => !isComment(line));
  const gap = rows.indexOf("");
  return { comments: lines.filter(isComment), positions: rows.slice(0, gap), surfaces: rows.slice(gap + 1) };
}
