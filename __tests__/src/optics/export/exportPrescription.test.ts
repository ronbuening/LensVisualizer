/** What an export refuses, what it notes, and the header every file opens with. */
import { describe, expect, it } from "vitest";
import { buildLens } from "../../../../src/optics/buildLens.js";
import { attachTeleconverter } from "../../../../src/optics/teleconverter.js";
import { exportPrescription } from "../../../../src/optics/prescriptionExport.js";
import type { ExportFormat, ExportRequest } from "../../../../src/optics/prescriptionExport.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import { ingestLens, ingestTeleconverter } from "../../../../src/optics/lensDataConversion.js";
import {
  buildCurvedImageLens,
  buildFacingFlatMirrorsLens,
  teleconverterFixture,
  teleconverterHostData,
} from "../testLensFixtures.js";
import { exportedLines, requestAt, singletFile, singletWith } from "./exportFixtures.js";

const LENS_FORMATS = ["zemax", "codev", "oslo"] as const;
const FORMATS = [...LENS_FORMATS, "csv"] as const;

function problems(request: ExportRequest, format: ExportFormat) {
  const result = exportPrescription(request, format);
  return result.ok ? [] : result.problems;
}

function notes(request: ExportRequest, format: ExportFormat) {
  const result = exportPrescription(request, format);
  return result.ok ? result.notes : null;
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
    ["a mirror path", () => requestAt(buildFacingFlatMirrorsLens()), "folded-path"],
    [
      "a diffractive surface",
      () =>
        requestAt(
          singletWith({
            diffractive: {
              kind: "radial-polynomial",
              referenceWavelengthNm: 587.5618,
              diffractionOrder: 1,
              terms: [{ radialPower: 2, coefficient: -1e-5 }],
            },
          }),
        ),
      "diffractive-surface",
    ],
    ["a curved image", () => requestAt(buildCurvedImageLens({ R: -60, sd: 20 })), "curved-image"],
    ["indices at two lines", () => requestAt(mixedLineFile()), "mixed-index-reference"],
  ] as const)("refuses %s in the lens formats and still tabulates it", (_, request, code) => {
    for (const format of LENS_FORMATS) expect(problems(request(), format), format).toEqual([code]);
    expect(problems(request(), "csv")).toEqual([]);
  });

  it("refuses an odd-order asphere for CODE V alone", () => {
    const request = requestAt(singletWith({ asphere: { A4: 1e-6, A5: 1e-8 } }));
    expect(problems(request, "codev")).toEqual(["codev-odd-asphere"]);
    for (const format of ["zemax", "oslo", "csv"] as const) expect(problems(request, format), format).toEqual([]);
  });

  it("names every reason at once", () => {
    const request = requestAt(
      singletWith(
        {
          asphere: { A5: 1e-8 },
          diffractive: {
            kind: "radial-polynomial",
            referenceWavelengthNm: 587.5618,
            diffractionOrder: 1,
            terms: [{ radialPower: 2, coefficient: -1e-5 }],
          },
        },
        { imageSurface: { R: -60, sd: 20 } },
      ),
    );
    expect(problems(request, "codev")).toEqual(["diffractive-surface", "curved-image", "codev-odd-asphere"]);
  });

  it("gives each format its extension and a clean state no notes", () => {
    const request = requestAt(singletFile());
    const results = FORMATS.map((format) => exportPrescription(request, format));
    expect(results.map((result) => result.ok && result.extension)).toEqual(["zmx", "seq", "len", "csv"]);
    for (const format of FORMATS) expect(notes(request, format), format).toEqual([]);
  });

  it("writes lens formats in ASCII and the CSV in Unicode, all with CRLF line ends", () => {
    for (const format of FORMATS) {
      const lines = exportedLines(requestAt(singletFile()), format);
      expect(lines.every((line) => !/[\r\n]/.test(line))).toBe(true);
      if (format !== "csv") expect(lines.filter((line) => /[^\x20-\x7e]/.test(line))).toEqual([]);
    }
    expect(exportedLines(requestAt(singletFile()), "csv")[0]).toBe("\ufeff# Müller & Søn “Test”; 12¼ in f/4!");
  });

  // The maintainer chose these terms for exported files; the disclaimer keeps the file apart from the maker's data.
  it.each([
    ["zemax", "NOTE 0 ", "Surface & Stop", "Jose Muller"],
    ["codev", "! ", "Surface and Stop", "Jose Muller"],
    ["oslo", "// ", "Surface & Stop", "Jose Muller"],
    ["csv", "# ", "Surface & Stop", "José Müller"],
  ] as const)("opens a %s file with its source, disclaimer, license and credit", (format, prefix, credit, author) => {
    const unquoted = exportedLines(requestAt(singletFile()), format).map((line) => line.replace(/^"(.*)"$/, "$1"));
    const dash = format === "csv" ? "—" : "-";
    for (const text of [
      `Source: US 1,234,567 A, Example 2 ${dash} ${author}`,
      "A model of the published design, not the maker's production data.",
      "CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/",
      `Credit: ${credit}, https://surfaceandstop.com/lens/export-singlet/`,
    ])
      expect(unquoted).toContain(`${prefix}${text}`);
  });

  // ray-optics reads a & inside a CODE V comment as a continued line, and ; and ! end or start commands.
  it("keeps the characters CODE V acts on out of its text", () => {
    const text = exportedLines(requestAt(singletFile()), "codev");
    expect(text.filter((line) => /[&;]/.test(line))).toEqual([]);
    expect(text).toContain(`TITLE 'Muller and Son "Test", 12 1/4 in f/4 '`);
  });

  it("credits the host's page and names a mounted teleconverter", () => {
    const composed = attachTeleconverter(
      ingestLens(teleconverterHostData()).prescription,
      ingestTeleconverter(teleconverterFixture()).prescription,
    );
    const header = exportedLines(requestAt(buildLens(composed)), "oslo").join("\n");
    expect(header).toContain("https://surfaceandstop.com/lens/test-teleconverter-host/");
    expect(header).toContain("// Teleconverter: Test 1.4x converter");
  });

  it("notes movements the file leaves out", () => {
    const request = requestAt(
      singletFile({
        catalog: { imageFormat: "135-full-frame" },
        perspectiveControl: { shiftRangeMm: [-5, 5], tiltRangeDeg: [0, 0] },
      }),
    );
    for (const format of FORMATS) expect(notes(request, format), format).toEqual(["movement-not-written"]);
  });

  it("caps a wide field at 89 degrees, says so, and leaves the CSV, which lists no fields, alone", () => {
    const request = requestAt(
      singletFile({
        projection: { kind: "fisheye-equidistant", focalLengthMm: 49, fullFieldDeg: 190, maxTraceFieldDeg: 95 },
      }),
    );
    expect(notes(request, "oslo")).toEqual(["field-capped-at-89"]);
    expect(notes(request, "csv")).toEqual([]);
    expect(exportedLines(request, "oslo")).toContain("ANG 89");
    expect(exportedLines(request, "zemax")).toContain(
      "NOTE 0 The half field is 95 degrees; the fields written stop at 89.",
    );
  });
});
