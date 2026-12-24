/** Small synthetic lenses for the prescription export tests, each just large enough to show one rule. */
import { expect } from "vitest";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { buildLens } from "../../../../src/optics/buildLens.js";
import { fopenAtZoomClamped, prepareRuntimeState, stopSemiDiameterForFNumber } from "../../../../src/optics/optics.js";
import { exportPrescription } from "../../../../src/optics/prescriptionExport.js";
import type { ExportFormat, ExportRequest } from "../../../../src/optics/prescriptionExport.js";

/** A stop, a biconvex singlet and 2 mm of focus travel. The name and author carry characters no lens format takes. */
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

interface Controls {
  focusT?: number;
  zoomT?: number;
  aberrationT?: number;
  /** Wide open when left out. */
  fNumber?: number;
}

/** The export request the viewer would make for a lens file or a built lens at these controls. */
export function requestAt(
  input: LensDataV2Input | RuntimeLens,
  { focusT = 0, zoomT = 0, aberrationT = 0, fNumber }: Controls = {},
): ExportRequest {
  const lens = "schema" in input ? buildLens(input) : input;
  const marked = fNumber ?? fopenAtZoomClamped(zoomT, lens);
  return {
    state: prepareRuntimeState(lens, focusT, zoomT, aberrationT),
    stopSemiDiameterMm: stopSemiDiameterForFNumber(marked, zoomT, lens),
    fNumber: marked,
  };
}

/** The lines of an exported file, which the test expects to be written. */
export function exportedLines(request: ExportRequest, format: ExportFormat): string[] {
  const result = exportPrescription(request, format);
  if (!result.ok) throw new Error(`Refused: ${result.problems.join(", ")}`);
  expect(result.text.endsWith("\r\n")).toBe(true);
  return result.text.slice(0, -2).split("\r\n");
}
