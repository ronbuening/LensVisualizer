/** What an export refuses, what it notes, how it names its files, and the header each one opens with. */
import { describe, expect, it } from "vitest";
import { buildLens } from "../../../../src/optics/buildLens.js";
import {
  exportPositions,
  exportPrescription,
  exportPrescriptionTable,
  exportProblems,
} from "../../../../src/optics/prescriptionExport.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { attachFixtureTeleconverter } from "../constructionFixtures.js";
import {
  build,
  buildCurvedImageLens,
  buildFacingFlatMirrorsLens,
  teleconverterFixture,
  teleconverterHostData,
} from "../testLensFixtures.js";
import {
  exportedLines,
  exportedTable,
  focusingFile,
  runtimeLens,
  singletFile,
  singletWith,
  zoomFile,
} from "./exportFixtures.js";

const FORMATS = ["zemax", "codev", "oslo"] as const;

const PHASE = {
  kind: "radial-polynomial" as const,
  referenceWavelengthNm: 587.5618,
  diffractionOrder: 1,
  terms: [{ radialPower: 2, coefficient: -1e-5 }],
};

/** The notes of each format's file, then of the table. */
function allNotes(input: LensDataV2Input | RuntimeLens, at = 0) {
  const lens = runtimeLens(input);
  return [
    ...FORMATS.map((format) => {
      const result = exportPrescription(lens, exportPositions(lens)[at], format);
      return result.ok ? result.notes : null;
    }),
    exportPrescriptionTable(lens).notes,
  ];
}

/** Two elements whose indices the source states at the d and the e line. */
function mixedLineFile(): LensDataV2Input {
  const file = singletFile();
  const [element] = file.elements;
  return {
    ...file,
    elements: [element, { ...element, id: 2, name: "L2", indexReference: "e" }],
    surfaces: [
      ...file.surfaces.slice(0, 2),
      { label: "2", R: -50, d: 3, sd: 12 },
      { label: "3", R: 200, d: 3, sd: 12, medium: 2 },
      { label: "4", R: -200, sd: 12 },
    ],
    gaps: { "4": { values: [[25, 30]] } },
  };
}

describe("prescription export", () => {
  it.each([
    ["a mirror path", () => buildFacingFlatMirrorsLens(), "folded-path", ",interaction,"],
    ["a diffractive surface", () => singletWith({ diffractive: PHASE }), "diffractive-surface", ",interaction,"],
    ["a curved image", () => buildCurvedImageLens({ R: -60, sd: 20 }), "curved-image", "surface,"],
    ["indices at two lines", mixedLineFile, "mixed-index-reference", ",index_line,"],
  ] as const)("refuses %s in the lens formats and still tabulates it", (_, input, code, heading) => {
    const lens = runtimeLens(input());
    const [position] = exportPositions(lens);
    for (const format of FORMATS) {
      expect(exportProblems(lens, format), format).toEqual([code]);
      expect(exportPrescription(lens, position, format), format).toEqual({ ok: false, problems: [code] });
    }
    expect(exportedTable(lens).surfaces[0]).toContain(heading);
  });

  it("refuses an odd-order asphere for CODE V alone", () => {
    const lens = runtimeLens(singletWith({ asphere: { A4: 1e-6, A5: 1e-8 } }));
    expect(FORMATS.map((format) => exportProblems(lens, format))).toEqual([[], ["codev-odd-asphere"], []]);
  });

  it("names every reason at once", () => {
    const lens = runtimeLens(
      singletWith({ asphere: { A5: 1e-8 }, diffractive: PHASE }, { imageSurface: { R: -60, sd: 20 } }),
    );
    expect(exportProblems(lens, "codev")).toEqual(["diffractive-surface", "curved-image", "codev-odd-asphere"]);
  });

  it("names each file by lens and position, and the table by lens", () => {
    const lens = runtimeLens(zoomFile());
    const files = exportPositions(lens).flatMap((position) =>
      FORMATS.map((format) => {
        const result = exportPrescription(lens, position, format);
        return result.ok ? result.fileName : null;
      }),
    );
    expect(files.slice(0, 3)).toEqual([
      "export-singlet-49.2mm-inf.zmx",
      "export-singlet-49.2mm-inf.seq",
      "export-singlet-49.2mm-inf.len",
    ]);
    expect(new Set(files).size).toBe(9);
    expect(exportPrescriptionTable(lens).fileName).toBe("export-singlet.csv");
  });

  it("writes lens formats in ASCII and the table in Unicode, all with CRLF line ends", () => {
    for (const format of FORMATS) {
      const lines = exportedLines(singletFile(), format);
      expect(lines.filter((line) => /[^\x20-\x7e]/.test(line))).toEqual([]);
    }
    const { comments, surfaces } = exportedTable(singletFile());
    expect(comments[0]).toBe("\ufeff# Müller & Søn “Test”; 12¼ in f/4!");
    expect(surfaces.every((line) => !/[\r\n]/.test(line))).toBe(true);
  });

  // The maintainer chose these terms for exported files; the disclaimer keeps the file apart from the maker's data.
  it.each([
    ["zemax", "NOTE 0 ", "Surface & Stop", "- Jose Muller"],
    ["codev", "! ", "Surface and Stop", "- Jose Muller"],
    ["oslo", "// ", "Surface & Stop", "- Jose Muller"],
    ["csv", "# ", "Surface & Stop", "— José Müller"],
  ] as const)("opens a %s file with its source, disclaimer, license and credit", (format, prefix, credit, author) => {
    const lines = format === "csv" ? exportedTable(singletFile()).comments : exportedLines(singletFile(), format);
    // Short comment lines wrap, so the header is read as running text.
    const header = lines
      .map((line) => line.replace(/^\ufeff?"?(.*?)"?$/, "$1"))
      .filter((line) => line.startsWith(prefix))
      .map((line) => line.slice(prefix.length))
      .join(" ");
    for (const text of [
      `Source: US 1,234,567 A, Example 2 ${author}`,
      "A model of the published design, not the maker's production data.",
      "Zoom and focus positions are the source's. Some gaps, often the last one, are calculated or adjusted for focus.",
      "CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/",
      `Credit: ${credit}, https://surfaceandstop.com/lens/export-singlet/`,
    ])
      expect(header).toContain(text);
  });

  // ray-optics reads a & inside a CODE V comment as a continued line, and ; and ! end or start commands.
  it("keeps the characters CODE V acts on out of its text", () => {
    const text = exportedLines(singletFile(), "codev");
    expect(text.filter((line) => /[&;]/.test(line))).toEqual([]);
    expect(text).toContain(`TITLE 'Muller and Son "Test", 12 1/4 in f/4 '`);
  });

  it("credits the host's page and names a mounted teleconverter, in the file and in its name", () => {
    const lens = build(attachFixtureTeleconverter(teleconverterHostData(), teleconverterFixture()));
    const header = exportedLines(lens, "oslo").join("\n");
    expect(header).toContain("https://surfaceandstop.com/lens/test-teleconverter-host/");
    expect(header).toContain("// Teleconverter: Test 1.4x converter");
    expect(exportPrescriptionTable(lens).fileName).toBe("test-teleconverter-host-with-test-teleconverter.csv");
  });

  it("has no notes for a plain lens at infinity", () => {
    expect(allNotes(singletFile())).toEqual([[], [], [], []]);
  });

  it("notes an object distance that no source certifies, and the table marks which position has it", () => {
    expect(allNotes(focusingFile(), 1)).toEqual(Array(4).fill(["estimated-object-distance"]));
    const origins = (file: LensDataV2Input) => exportedTable(file).positions.map((row) => row.split(",")[4]);
    expect(origins(focusingFile())).toEqual(["object_distance_from", "", "focus slider"]);
    const certified = focusingFile({ objectDistanceMm: 480, distanceReference: "first-surface" });
    expect(allNotes(certified, 1)).toEqual([[], [], [], []]);
    expect(origins(certified)).toEqual(["object_distance_from", "", "source"]);
  });

  it("notes movements the file leaves out", () => {
    const file = singletFile({
      catalog: { imageFormat: "135-full-frame" },
      perspectiveControl: { shiftRangeMm: [-5, 5], tiltRangeDeg: [0, 0] },
    });
    expect(allNotes(file)).toEqual(Array(4).fill(["movement-not-written"]));
  });

  it("caps a wide field at 89 degrees and says so; the table states it whole", () => {
    const lens = buildLens(
      singletFile({
        projection: { kind: "fisheye-equidistant", focalLengthMm: 49, fullFieldDeg: 190, maxTraceFieldDeg: 95 },
      }),
    );
    expect(allNotes(lens)).toEqual([["field-capped-at-89"], ["field-capped-at-89"], ["field-capped-at-89"], []]);
    expect(exportedLines(lens, "oslo")).toContain("ANG 89");
    expect(exportedLines(lens, "zemax")).toContain(
      "NOTE 0 The half field is 95 degrees; the fields written stop at 89.",
    );
    expect(exportedTable(lens).positions[1]).toMatch(/,95$/);
  });
});
