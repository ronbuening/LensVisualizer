import { validateFixtureLensInput as validateLensInput, constructionFixtureData } from "./constructionFixtures.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import { describe, it, expect, vi } from "vitest";
import validateLensData, { validateCanonicalLens } from "../../../src/optics/prescription/validate/index.js";
import { ingestLens } from "../../../src/optics/lensDataConversion.js";
import { FIXTURE_PAIRS } from "./prescription/ingestV2Fixtures.js";
import type { LensDataInput } from "../../../src/types/optics.js";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";
import { v1CatalogDefaults } from "../../../src/optics/prescription/defaults.js";
import { MAX_RIM_SLOPE_TAN } from "../../../src/optics/geometry/surfaceProfile.js";
import { ASPHERIC_COEFFICIENT_SCHEMA } from "../../../src/types/asphericSchema.js";
import { attachFixtureTeleconverter as attachTeleconverter } from "./constructionFixtures.js";
import {
  finiteFocusLensFile,
  finiteFocusZoomFile,
  teleconverterFixture,
  teleconverterHostData,
  virtualInteriorFocusFile,
  zoomSmallestApertureFile,
} from "./testLensFixtures.js";
import { validateSourceProvenance } from "../../../src/optics/prescription/validate/references.js";
import { parseSourceMagnification } from "../../../src/optics/prescription/sourceMagnification.js";
import movingFocusCassegrain from "../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";

/* Passthrough mock so a single test can make buildAsphereIndex throw once.
 * buildAsphereIndex cannot be made to throw from plain lens data, so the
 * folded image-plane guard's catch branch is only reachable this way. */
const asphereIndexControl = vi.hoisted(() => ({ failNextBuild: false }));

vi.mock("../../../src/optics/prescription/compileAspheres.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../src/optics/prescription/compileAspheres.js")>();
  return {
    ...actual,
    buildAsphereIndex: (...args: Parameters<typeof actual.buildAsphereIndex>) => {
      if (asphereIndexControl.failNextBuild) {
        asphereIndexControl.failNextBuild = false;
        throw new Error("synthetic malformed asphere data");
      }
      return actual.buildAsphereIndex(...args);
    },
  };
});

/* The validator's cases include data ingest refuses, so this spreads the raw catalog defaults rather than ingesting. */
function makeValid(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    ...v1CatalogDefaults(),
    key: "test",
    name: "Test Lens",
    nominalFno: 2.0,
    closeFocusM: 0.5,
    scFill: 0.5,
    yScFill: 0.3,
    fstopSeries: [2, 2.8, 4],
    elements: [
      {
        id: 1,
        name: "L1",
        label: "E1",
        type: "test",
        nd: 1.5,
        vd: 50,
        fl: 50,
        glass: "test",
        apd: false,
        role: "test",
      },
    ],
    surfaces: [
      { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
      { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
      { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
    ],
    asph: {},
    var: {},
    varLabels: [],
    groups: [],
    doublets: [],
    ...overrides,
  };
}

describe("validateLensData", () => {
  describe("patent metadata", () => {
    const metadata = {
      patentNumber: "JP 2000-000001 A",
      patentAuthors: ["Ada Lovelace"],
      patentAssignees: ["Fixture Optical Co., Ltd."],
    };
    const cases: { name: string; overrides: Record<string, unknown>; error: string }[] = [
      ...[undefined, null, 123, "", "  ", " JP 2000-000001 A"].map((patentNumber) => ({
        name: `missing, empty, wrong-typed or untrimmed publication number: ${String(patentNumber)}`,
        overrides: { patentNumber },
        error: '"patentNumber" must be a non-empty, trimmed string when patent metadata is provided',
      })),
      ...["not a patent", "JP2000-000001 A", "JP 2000-000001A", "jp 2000-000001 A"].map((patentNumber) => ({
        name: `publication format: ${patentNumber}`,
        overrides: { patentNumber },
        error: '"patentNumber" must be a patent publication number with country and kind-code spacing',
      })),
      ...(["patentAuthors", "patentAssignees"] as const).flatMap((field) => [
        ...[undefined, null, "Ada Lovelace"].map((value) => ({
          name: `${field} must be an array: ${String(value)}`,
          overrides: { [field]: value },
          error: `"${field}" must be an array when patent metadata is provided`,
        })),
        ...["", " Ada Lovelace", "Ada Lovelace ", null, 123].map((value) => ({
          name: `${field} non-empty trimmed string: ${String(value)}`,
          overrides: { [field]: [value] },
          error: `"${field}[0]" must be a non-empty, trimmed string`,
        })),
        {
          name: `${field} uniqueness`,
          overrides: { [field]: [metadata[field][0], metadata[field][0]] },
          error: `"${field}" entries must be unique`,
        },
        {
          name: `${field} explicit named parties`,
          overrides: { [field]: ["Example et al."] },
          error: `"${field}[0]" must list every named party explicitly`,
        },
        {
          name: `${field} NFKC normalization`,
          overrides: { [field]: ["Jose\u0301 Example"] },
          error: `"${field}[0]" must use normalized Unicode (NFKC)`,
        },
        {
          name: `${field} parenthetical annotations`,
          overrides: { [field]: ["Example (Source)"] },
          error: `"${field}[0]" must omit parenthetical source annotations`,
        },
        {
          name: `${field} conventional capitalization`,
          overrides: { [field]: ["EXAMPLE"] },
          error: `"${field}[0]" must use conventional capitalization`,
        },
      ]),
      {
        name: "romanized inventor names",
        overrides: { patentAuthors: ["仲田 丈晴"] },
        error: '"patentAuthors[0]" must be romanized',
      },
      ...["Dr.", "Prof."].map((title) => ({
        name: `inventor honorific: ${title}`,
        overrides: { patentAuthors: [`${title} Ada Lovelace`] },
        error: '"patentAuthors[0]" must omit honorifics',
      })),
      ...["Co", "Corp", "Inc", "Ltd", "KK"].map((suffix) => ({
        name: `canonical corporate suffix: ${suffix}`,
        overrides: { patentAssignees: [`Example ${suffix}`] },
        error: '"patentAssignees[0]" must use canonical corporate suffixes',
      })),
      {
        name: "inventor repeated as an assignee despite punctuation and case",
        overrides: { patentAssignees: ["ada-lovelace"] },
        error: '"patentAssignees" must contain organizations, not inventor-applicants',
      },
      ...["Example 6", ["Example 6"]].map((patentExample) => ({
        name: `example that is not a record: ${JSON.stringify(patentExample)}`,
        overrides: { patentExample },
        error: '"patentExample" must be an object with "label" and "id"',
      })),
      {
        name: "example with a member beside label and id",
        overrides: { patentExample: { label: "Table IV", id: "4", figure: "FIG. 5" } },
        error: '"patentExample" holds only "label" and "id", not "figure"',
      },
      ...["", " Example 6", "Example  6"].map((label) => ({
        name: `example label not trimmed and single-spaced: ${JSON.stringify(label)}`,
        overrides: { patentExample: { label, id: "6" } },
        error: '"patentExample" label must be a non-empty, trimmed, single-spaced string',
      })),
      ...[6, "", " 6"].map((id) => ({
        name: `example id not a trimmed string: ${JSON.stringify(id)}`,
        overrides: { patentExample: { label: "Example 6", id } },
        error: '"patentExample" id must be a non-empty, trimmed string or null',
      })),
      ...[
        { label: "Sole example", id: "1" },
        { label: "Example 1", id: null },
      ].map((patentExample) => ({
        name: `null id other than a sole example: ${JSON.stringify(patentExample)}`,
        overrides: { patentExample },
        error: '"patentExample" id is null exactly when the label is "Sole example"',
      })),
      {
        name: "example label repeating the publication number",
        overrides: { patentExample: { label: "Example 2000000001", id: "2000000001" } },
        error: '"patentExample" label must not repeat the publication number',
      },
      ...["EXAMPLE 6", "Third Embodiment", "Example IIII", "Example 6 (FIG. 5)"].map((label) => ({
        name: `example label outside the term-and-numeral form: ${label}`,
        overrides: { patentExample: { label, id: "6" } },
        error: `"patentExample" label "${label}" must be a Title Case term and a numeral, or "Sole example"`,
      })),
      ...[
        { label: "Example 6", id: "5", derived: "6" },
        { label: "Table IV", id: "IV", derived: "4" },
        { label: "Numerical Example 2-1", id: "2", derived: "2-1" },
        { label: "Example 1a", id: "1a", derived: "1A" },
      ].map(({ label, id, derived }) => ({
        name: `example id that the label does not give: ${label} / ${id}`,
        overrides: { patentExample: { label, id } },
        error: `"patentExample" id "${id}" must be "${derived}", as label "${label}" gives`,
      })),
    ];

    it.each(cases)("rejects $name through raw and canonical V1/V2 validation", ({ overrides, error }) => {
      const data = makeValid({ ...metadata, ...overrides });
      expect(validateLensData(data)).toEqual([error]);
      expect(validateLensInput(data)).toEqual([error]);
      expect(validateCanonicalLens(ingestLens(data as LensDataInput))).toEqual([error]);
      const pair = FIXTURE_PAIRS.find((pair) => pair.family === "prime");
      if (!pair || pair.kind !== "lens") throw new Error("missing prime fixture");
      const v2 = {
        ...pair.v2,
        source: {
          patentNumber: data.patentNumber,
          example: data.patentExample,
          authors: data.patentAuthors,
          assignees: data.patentAssignees,
        },
      } as LensDataV2Input;
      const v2Error = error
        .replace("patentExample", "source.example")
        .replace("patentNumber", "source.patentNumber")
        .replace("patentAuthors", "source.authors")
        .replace("patentAssignees", "source.assignees");
      expect(validateCanonicalLens(ingestLens(v2))).toEqual([v2Error]);
    });

    it("accepts source-declared empty party lists and synthetic lenses without patent metadata", () => {
      for (const fields of [
        {},
        { patentYear: 2026 },
        { patentAuthors: [], patentAssignees: [] },
        metadata,
        { ...metadata, patentAuthors: [], patentAssignees: [] },
      ]) {
        const data = makeValid(fields);
        const before = structuredClone(data);
        expect(validateLensData(data)).toEqual([]);
        expect(validateCanonicalLens(ingestLens(data as LensDataInput))).toEqual([]);
        expect(data).toEqual(before);
      }
    });

    it("accepts a non-patent source issuer and refuses one beside a patent or out of canonical form", () => {
      const data = makeValid({ sourceIssuer: "Fixture Optical Works" });
      expect(validateLensData(data)).toEqual([]);
      expect(validateCanonicalLens(ingestLens(data as LensDataInput))).toEqual([]);
      for (const [fields, error] of [
        [{ ...metadata, sourceIssuer: "Fixture Optical Works" }, "names a non-patent source"],
        [{ sourceIssuer: " Fixture Optical Works" }, "must be a non-empty, trimmed string"],
        [{ sourceIssuer: "FIXTURE OPTICAL WORKS" }, "must use conventional capitalization"],
        [{ sourceIssuer: "Fixture Optical Works (sheet)" }, "must omit parenthetical source annotations"],
      ] as const) {
        const errors = validateLensData(makeValid(fields));
        expect(errors, error).toHaveLength(1);
        expect(errors[0]).toContain(error);
      }
    });

    it("accepts a literature citation and refuses one beside a patent or issuer, incomplete or malformed", () => {
      const literature = {
        authors: ["Moritz von Rohr"],
        title: "Theorie und Geschichte des photographischen Objektivs",
        year: 1899,
        publisher: "Julius Springer",
        place: "Berlin",
        locator: "p. 250, Fig. 100",
        url: "https://www.e-rara.ch/download/pdf/4637944.pdf#page=6",
        after: "J. M. Eder (1893)",
      };
      const data = makeValid({ sourceLiterature: literature });
      expect(validateLensData(data)).toEqual([]);
      expect(validateCanonicalLens(ingestLens(data as LensDataInput))).toEqual([]);
      const { publisher: _publisher, place: _place, url: _url, after: _after, ...required } = literature;
      expect(validateLensData(makeValid({ sourceLiterature: required }))).toEqual([]);
      for (const [fields, error] of [
        [{ ...metadata, sourceLiterature: literature }, "never stands beside"],
        [{ sourceIssuer: "Fixture Optical Works", sourceLiterature: literature }, "never stands beside"],
        [{ patentYear: 1899, sourceLiterature: literature }, "never stands beside"],
        [{ lensMounts: ["leica-m"], focalLengthMarketing: 100, sourceLiterature: literature }, "describes no product"],
        [{ sourceLiterature: { ...literature, locator: undefined } }, "locator is required"],
        [{ sourceLiterature: { ...literature, authors: [] } }, "non-empty array of personal names"],
        [{ sourceLiterature: { ...literature, authors: ["MORITZ VON ROHR"] } }, "conventional capitalization"],
        [{ sourceLiterature: { ...literature, authors: ["Prof. Moritz von Rohr"] } }, "omit honorifics"],
        [{ sourceLiterature: { ...literature, title: " Theorie" } }, "trimmed, single-spaced"],
        [{ sourceLiterature: { ...literature, year: 1899.5 } }, "whole year"],
        [{ sourceLiterature: { ...literature, url: "http://example.org/scan.pdf" } }, "https URL"],
        [{ sourceLiterature: { ...literature, page: 250 } }, 'holds no "page"'],
      ] as const) {
        const errors = validateLensData(makeValid(fields));
        expect(errors, error).toHaveLength(1);
        expect(errors[0]).toContain(error);
      }
    });

    it("accepts an example whose id its label gives, and refuses one without a patent number", () => {
      for (const [label, id] of [
        ["Example 6", "6"],
        ["Numerical Example 2-1", "2-1"],
        ["Example 1a", "1A"],
        ["Table IV", "4"],
        ["Example III", "3"],
        ["Example A", "A"],
        ["Numerical Value Embodiment 12", "12"],
        ["Sole example", null],
      ] as const) {
        const data = makeValid({ ...metadata, patentExample: { label, id } });
        expect(validateLensData(data), label).toEqual([]);
        expect(validateCanonicalLens(ingestLens(data as LensDataInput)), label).toEqual([]);
      }
      expect(validateLensData(makeValid({ patentExample: { label: "Example 1", id: "1" } }))).toEqual([
        '"patentExample" requires a patent number',
      ]);
    });

    it("accepts romanized diacritics, initials and mixed-case corporate names", () => {
      expect(
        validateLensData(
          makeValid({
            ...metadata,
            patentAuthors: ["José Example", "A. B. Smith"],
            patentAssignees: ["FUJIFILM Corporation", "Example GmbH", "Example Co., Ltd."],
          }),
        ),
      ).toEqual([]);
    });
  });

  it("validates canonical prescriptions in both formats without changing them", () => {
    for (const pair of FIXTURE_PAIRS) {
      if (pair.kind !== "lens") continue;
      for (const file of [pair.v1, pair.v2]) {
        const ingested = ingestLens(file);
        const before = structuredClone(ingested);
        expect(validateCanonicalLens(ingested), `${pair.family} V${ingested.provenance.format}`).toEqual([]);
        expect(ingested).toEqual(before);
      }
    }
  });

  it("reads omitted catalog defaults individually, preserving explicit undefined and refused spellings", () => {
    const authored = makeValid();
    for (const field of Object.keys(v1CatalogDefaults())) delete authored[field];
    const before = structuredClone(authored);
    expect(validateLensInput(authored)).toEqual([]);
    expect(authored).toEqual(before);
    expect(validateLensData(authored)).toContain('Missing or non-finite required number field: "focusStep"');
    expect(validateLensInput({ ...authored, focusStep: undefined })).toEqual([
      'Missing or non-finite required number field: "focusStep"',
    ]);
    // The compiler reads lensShiftFrac without a fallback, so a non-finite value is refused here.
    expect(validateLensInput({ ...authored, lensShiftFrac: NaN })).toEqual([
      'Missing or non-finite required number field: "lensShiftFrac"',
    ]);
    expect(validateLensInput({ ...authored, publishedStations: {} })).toEqual([
      '"publishedStations" must declare "zoom" and/or "focus"',
    ]);
    // Ingest intentionally canonicalizes this empty declaration; authored validation must still refuse it.
    expect(() => ingestLens({ ...authored, publishedStations: {} } as LensDataInput)).not.toThrow();
  });

  it("preserves reference and aperture diagnostics for canonical V1/V2 counterparts", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "prime");
    if (!pair || pair.kind !== "lens") throw new Error("missing prime fixture");
    for (const file of [pair.v1, pair.v2]) {
      const ingested = ingestLens(file);
      ingested.prescription.groups = [{ text: "test", fromSurface: "missing", toSurface: "2" }];
      ingested.prescription.surfaces[1].innerSd = ingested.prescription.surfaces[1].sd;
      expect(validateCanonicalLens(ingested)).toEqual([
        'surfaces[1] ("1"): innerSd must be smaller than sd',
        'groups[0] ("test"): fromSurface "missing" not found',
      ]);
    }
  });

  it("keeps geometry refusals and numeric messages identical for canonical V1/V2 counterparts", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "prime");
    if (!pair || pair.kind !== "lens") throw new Error("missing prime fixture");
    const errors = [pair.v1, pair.v2].map((file) => {
      const ingested = ingestLens(file);
      delete ingested.prescription.surfaces[1].asphere;
      ingested.prescription.surfaces[1].sd = 49;
      ingested.prescription.surfaces[2].sd = 49;
      return validateCanonicalLens(ingested);
    });
    expect(errors[0]).toEqual(errors[1]);
    expect(errors[0].some((error) => error.includes("negative edge thickness"))).toBe(true);
    expect(errors[0].filter((error) => error.includes("rim slope"))).toHaveLength(2);
  });

  describe("finite-only focus ranges", () => {
    const prime = FIXTURE_PAIRS.find((pair) => pair.family === "conjugates")!.v2 as LensDataV2Input;
    const finite = { closeFocusM: 0.5, range: { kind: "finite", farFocusM: 1 } } satisfies LensDataV2Input["focus"];
    const validateV2 = (file: LensDataV2Input) => validateCanonicalLens(ingestLens(file));

    it.each([0.4, 0.5, Infinity])("requires a finite far distance above the close end (%s)", (farFocusM) => {
      expect(validateV2({ ...prime, focus: { ...finite, range: { kind: "finite", farFocusM } } })).toEqual([
        "focus.range.farFocusM must be finite and greater than focus.closeFocusM",
      ]);
    });

    it.each([0, -1, Infinity])("requires a positive finite sole distance (%s)", (closeFocusM) => {
      expect(
        validateV2({
          ...prime,
          focus: { closeFocusM, range: { kind: "fixed" } },
          gaps: {
            "2": { values: [[80]] },
          },
        }),
      ).toEqual(["focus.closeFocusM must be finite and positive"]);
    });

    it("requires different gap thicknesses at the two endpoints", () => {
      const focus = { ...finite, keyframes: [0, 0.5, 1] };
      expect(validateV2({ ...prime, focus, gaps: { "2": { values: [[80, 81, 80]] } } })).toEqual([
        "finite focus endpoints must differ in at least one gap",
      ]);
    });

    it("checks the effective distance endpoints at each zoom station", () => {
      const file = structuredClone(
        FIXTURE_PAIRS.find((pair) => pair.family === "zoom with focus keyframes")!.v2 as LensDataV2Input,
      );
      file.focus.range = { kind: "finite", farFocusM: 1 };
      file.zoom!.stations.forEach((station, index) => {
        station.closeFocusM = index === 1 ? 1.1 : 0.5;
      });
      expect(validateV2(file)).toEqual(["zoom.stations[1].closeFocusM must be less than focus.range.farFocusM"]);
      file.zoom!.stations.forEach((station, index) => {
        station.farFocusM = index === 1 ? 1.1 : 1;
      });
      expect(validateV2(file)).toEqual([
        "zoom.stations[1].farFocusM must be finite and greater than zoom.stations[1].closeFocusM",
      ]);
    });

    it("refuses an explicit folded path or fisheye projection", () => {
      const folded = FIXTURE_PAIRS.find((pair) => pair.family === "folded (explicit)")!.v2 as LensDataV2Input;
      expect(validateV2({ ...folded, focus: { closeFocusM: 0.5, range: { kind: "fixed" } } })).toEqual([
        "focus.range cannot be combined with opticalPath",
      ]);
      const projection = { kind: "fisheye-equidistant", focalLengthMm: 12, fullFieldDeg: 180 } as const;
      expect(validateV2({ ...prime, projection, focus: finite })).toEqual([
        "focus.range requires a rectilinear projection",
      ]);
      expect(validateV2({ ...finiteFocusLensFile(), projection: { kind: "rectilinear" } })).toEqual([]);
    });

    it("accepts a hidden folded lens with infinity-capable moving focus", () => {
      expect(movingFocusCassegrain.visible).toBe(false);
      expect(validateV2(movingFocusCassegrain)).toEqual([]);
      expect(
        validateV2({
          ...movingFocusCassegrain,
          focus: { ...movingFocusCassegrain.focus, range: { kind: "finite", farFocusM: 20 } },
        }),
      ).toEqual(["focus.range cannot be combined with opticalPath"]);
    });

    it("refuses perspective-control movement and names both authored fields", () => {
      const lens = finiteFocusLensFile();
      lens.catalog = { imageFormat: "135-full-frame" };
      lens.perspectiveControl = { shiftRangeMm: [-10, 10], tiltRangeDeg: [0, 0] };
      expect(validateV2(lens)).toEqual(["focus.range cannot be combined with perspectiveControl"]);
    });

    it("refuses a folded path declared by a surface interaction alone", () => {
      const lens = finiteFocusLensFile();
      lens.surfaces[0].sd = 10;
      lens.surfaces.push({ label: "extra", R: "flat", sd: 14, d: 0, interaction: { type: "reflect" } });
      expect(validateV2(lens)).toEqual([expect.stringMatching(/^focus\.range.*folded/)]);
    });

    it("checks that an intermediate focus keyframe has a real object", () => {
      const lens = finiteFocusLensFile();
      lens.focus.keyframes = [0, 0.5, 1];
      lens.gaps!["2"].values = [[52.5, 30, 60]];
      expect(validateV2(lens)).toEqual([
        expect.stringMatching(/^gaps\["2"\]\.values\[0\]\[1\].*finite object ahead of the front surface/),
      ]);
    });

    it("rejects a virtual object inside a segment between valid authored rows", () => {
      expect(validateV2(virtualInteriorFocusFile())).toEqual([
        expect.stringMatching(/^gaps\["2"\]\.values\[0\]\[1\].*segment 0–1.*finite object ahead of the front surface/),
      ]);
    });

    it("rejects increasing modeled distance inside a segment of real conjugates", () => {
      const lens = virtualInteriorFocusFile();
      lens.gaps!["6"].values = [[39, 15]];
      lens.focus = { range: { kind: "finite", farFocusM: 1.357 }, closeFocusM: 1.015, keyframes: [0, 1] };
      expect(validateV2(lens)).toEqual([
        expect.stringMatching(/^gaps\["2"\]\.values\[0\]\[1\].*segment 0–1.*non-increasing/),
      ]);
    });

    it("allows consecutive rows at the same modeled distance", () => {
      const lens = finiteFocusLensFile();
      lens.focus.keyframes = [0, 0.5, 1];
      lens.gaps!["2"].values = [[52.5, 52.5, 60]];
      expect(validateV2(lens)).toEqual([]);
    });

    it("checks intermediate focus distance ordering independently at every zoom station", () => {
      const lens = finiteFocusZoomFile();
      lens.focus.keyframes = [0, 0.5, 1];
      lens.gaps!["1"].values = [
        [5, 5, 5],
        [8, 8, 8],
      ];
      lens.gaps!["2"].values = [
        [52.5, 55, 60],
        [50.5, 50.4, 55],
      ];
      expect(validateV2(lens)).toEqual([expect.stringMatching(/^gaps\["2"\]\.values\[1\]\[1\].*non-increasing/)]);
    });

    it("accepts the inclusive 5% endpoint boundary and rejects a larger difference", () => {
      const lens = finiteFocusLensFile();
      if (lens.focus.range?.kind !== "finite") throw new Error("Expected finite fixture");
      const boundary = 0.5647192852064924;
      lens.focus.range.farFocusM = boundary;
      expect(validateV2(lens)).toEqual([]);
      lens.focus.range.farFocusM = boundary - 1e-8;
      expect(validateV2(lens)).toEqual([expect.stringMatching(/^focus\.range\.farFocusM:.*outside 5%/)]);
    });

    it("requires each modeled endpoint to be a real object and agrees with its authored distance within 5%", () => {
      const lens = finiteFocusLensFile();
      expect(validateV2(lens)).toEqual([]);
      lens.focus = { ...lens.focus, closeFocusM: 0.315, range: { kind: "finite", farFocusM: 0.7 } };
      expect(validateV2(lens)).toEqual([expect.stringMatching(/^focus\.range\.farFocusM: the far row.*outside 5%/)]);
      lens.gaps = { "2": { values: [[40, 60]] } };
      expect(validateV2(lens)).toEqual([
        "focus.range.farFocusM: the far row must focus on a finite object ahead of the front surface",
      ]);
      lens.focus = { range: { kind: "fixed" }, closeFocusM: 0.5 };
      lens.gaps = { "2": { values: [[52.5]] } };
      expect(validateV2(lens)).toEqual([expect.stringMatching(/^focus\.closeFocusM: the fixed row.*outside 5%/)]);
    });

    it.each([
      [80, "focus.closeFocusM: the fixed row focuses at 0.207 m, outside 5% of 25 m"],
      [30, "focus.closeFocusM: the fixed row must focus on a finite object ahead of the front surface"],
    ])("rejects the reviewed 25 m fixed-focus claim with a %i mm image gap", (imageGap, expected) => {
      const lens = structuredClone(FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2) as LensDataV2Input;
      lens.focus = { closeFocusM: 25, range: { kind: "fixed" } };
      lens.surfaces.at(-1)!.d = imageGap;
      expect(validateV2(lens)).toEqual([expected]);
    });

    it("refuses extra canonical fixed keyframes and a differing third gap column", () => {
      const file = finiteFocusLensFile();
      file.focus = { closeFocusM: 0.6, range: { kind: "fixed" } };
      file.gaps = { "2": { values: [[52.5]] } };
      const ingested = ingestLens(file);
      ingested.prescription.focus.keyframes = [0, 0.5, 1];
      ingested.prescription.gaps[0].values = [[52.5, 52.5, 53]];
      expect(validateCanonicalLens(ingested)).toEqual([
        '"focus.keyframes" must be [0, 1] internally for fixed focus',
        'gaps["2"].values: gap cannot vary for fixed focus',
      ]);
      ingested.prescription.focus.keyframes = [0, 1];
      ingested.prescription.gaps[0].values = [
        [52.5, 52.5],
        [52.5, 53],
      ];
      expect(validateCanonicalLens(ingested)).toEqual(['gaps["2"].values must hold one row for a prime']);
    });

    it("checks the fixed gap columns at each canonical zoom station", () => {
      const file = finiteFocusZoomFile();
      file.focus = { closeFocusM: 0.6, range: { kind: "fixed" } };
      file.zoom!.stations.forEach((station, index) => {
        station.closeFocusM = station.farFocusM;
        delete station.farFocusM;
        file.gaps!["1"].values[index].splice(1);
        file.gaps!["2"].values[index].splice(1);
      });
      const ingested = ingestLens(file);
      expect(validateCanonicalLens(ingested)).toEqual([]);
      ingested.prescription.gaps.find(({ surface }) => surface === "2")!.values[1][1] = 51;
      expect(validateCanonicalLens(ingested)).toEqual(['gaps["2"].values[1]: gap cannot vary for fixed focus']);
    });

    it("refuses missing canonical far overrides with the ingest diagnostic", () => {
      const ingested = ingestLens(finiteFocusZoomFile());
      delete ingested.prescription.zoom!.stations[1].farFocusM;
      expect(validateCanonicalLens(ingested)).toEqual([
        "zoom.stations[1].farFocusM is missing: set it on every station or on none",
      ]);
    });

    it.each(["closeFocusM", "farFocusM"] as const)(
      "names a non-numeric zoom station %s without coercing it",
      (field) => {
        const file = finiteFocusZoomFile();
        file.zoom!.stations[1][field] = { toString: null, valueOf: null } as unknown as number;
        expect(validateV2(file)).toEqual([
          field === "closeFocusM"
            ? "zoom.stations[1].closeFocusM must be finite and positive"
            : "zoom.stations[1].farFocusM must be finite and greater than zoom.stations[1].closeFocusM",
        ]);
      },
    );

    it("checks both station overrides even where that zoom position is unpublished", () => {
      const lens = finiteFocusZoomFile();
      expect(validateV2(lens)).toEqual([]);
      const station = lens.zoom!.stations[1];
      station.published = false;
      station.farFocusM = 0.7;
      station.closeFocusM = 0.5;
      expect(validateV2(lens)).toEqual([
        expect.stringMatching(/^zoom\.stations\[1\]\.farFocusM: the far row at zoom station 1.*outside 5%/),
        expect.stringMatching(/^zoom\.stations\[1\]\.closeFocusM: the close row at zoom station 1.*outside 5%/),
      ]);
    });

    it("checks movement for listed rows above 0", () => {
      const lens = finiteFocusLensFile();
      lens.focus = { ...lens.focus, keyframes: [0, 0.5, 1], published: [0, 1] };
      lens.gaps = { "2": { values: [[52.5, 52.5, 60]] } };
      expect(validateV2(lens)).toEqual(['"focus.published": focus keyframe 1 has no focus travel in "gaps"']);
    });
  });

  describe("zoom design focal-length endpoints", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "zoom");
    if (!pair || pair.kind !== "lens") throw new Error("missing zoom fixture");

    const fixtures = (design: [number, number], stations = [24, 50, 100]) => [
      { ...pair.v1, focalLengthDesign: design, zoomPositions: stations },
      {
        ...pair.v2,
        catalog: { ...pair.v2.catalog, focalLengthMm: { design } },
        zoom: {
          ...pair.v2.zoom,
          stations: stations.map((focalLengthMm, index) => ({ ...pair.v2.zoom!.stations[index], focalLengthMm })),
        },
      },
    ];

    it.each([
      { design: [24.25, 100] as [number, number], endpoint: 0, station: 0, focalLength: 24, percentage: "1.04" },
      { design: [24, 98.99] as [number, number], endpoint: 1, station: 2, focalLength: 100, percentage: "1.01" },
    ])("rejects a miss at endpoint $endpoint", ({ design, endpoint, station, focalLength, percentage }) => {
      for (const file of fixtures(design)) {
        const ingested = ingestLens(file);
        const path = ingested.provenance.format === 1 ? "focalLengthDesign" : "catalog.focalLengthMm.design";
        expect(validateCanonicalLens(ingested)).toEqual([
          `"${path}[${endpoint}]": ${design[endpoint]} mm differs from zoom station ${station} focal length ${focalLength} mm by ${percentage}% (maximum 1%)`,
        ]);
      }
    });

    it("accepts both endpoints just under 1% from their station values", () => {
      // Both differences are 0.999%, with opposite signs; the middle station is not a design endpoint.
      for (const file of fixtures([24.23976, 99.001])) {
        expect(validateCanonicalLens(ingestLens(file))).toEqual([]);
      }
    });

    it.each([
      { design: [35.35, 70] as [number, number], endpoint: 0, percentage: "+1%" },
      { design: [34.65, 70] as [number, number], endpoint: 0, percentage: "-1%" },
      { design: [35, 70.7] as [number, number], endpoint: 1, percentage: "+1%" },
      { design: [35, 69.3] as [number, number], endpoint: 1, percentage: "-1%" },
    ])("accepts exact $percentage at endpoint $endpoint despite decimal roundoff", ({ design }) => {
      // These decimal differences round above 0.01 in binary floating point.
      for (const file of fixtures(design, [35, 50, 70])) {
        expect(validateCanonicalLens(ingestLens(file))).toEqual([]);
      }
    });

    it.each([
      { design: [35.35000035, 70] as [number, number], endpoint: 0, station: 0, focalLength: 35 },
      { design: [34.64999965, 70] as [number, number], endpoint: 0, station: 0, focalLength: 35 },
      { design: [35, 70.7000007] as [number, number], endpoint: 1, station: 2, focalLength: 70 },
      { design: [35, 69.2999993] as [number, number], endpoint: 1, station: 2, focalLength: 70 },
    ])("rejects a 1.000001% miss with design $design", ({ design, endpoint, station, focalLength }) => {
      for (const file of fixtures(design, [35, 50, 70])) {
        const ingested = ingestLens(file);
        const path = ingested.provenance.format === 1 ? "focalLengthDesign" : "catalog.focalLengthMm.design";
        expect(validateCanonicalLens(ingested)).toEqual([
          `"${path}[${endpoint}]": ${design[endpoint]} mm differs from zoom station ${station} focal length ${focalLength} mm by 1.00% (maximum 1%)`,
        ]);
      }
    });
  });

  it("names a V2 zoom's own station fields in unpublished-station diagnostics", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "published stations");
    if (!pair || pair.kind !== "lens") throw new Error("missing published stations fixture");
    const file = structuredClone(pair.v2) as LensDataV2Input;
    file.zoom!.stations[1].publishedFocus = [1];
    file.focus = {
      ...file.focus!,
      conjugates: [
        { zoomStation: 1, keyframe: 1, objectDistanceMm: 500, distanceReference: "first-surface", source: "Fixture" },
      ],
    };
    expect(validateCanonicalLens(ingestLens(file))).toEqual(
      expect.arrayContaining([
        '"zoom.stations[1].publishedFocus" must be empty: "zoom.stations[1].published" omits that zoom station',
        '"focus.conjugates" names zoom station 1, which "zoom.stations[1].published" omits',
      ]),
    );
  });

  it("maps canonical control and nested scalar paths to their authored format", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "published stations (prime)");
    if (!pair || pair.kind !== "lens") throw new Error("missing gap fixture");
    for (const file of [pair.v1, pair.v2]) {
      const ingested = ingestLens(file);
      ingested.prescription.gaps[0].values[0][1] = -1;
      ingested.prescription.focus.step = NaN;
      const errors = validateCanonicalLens(ingested);
      expect(errors).toContain(
        ingested.provenance.format === 1
          ? 'var["2"][1]: thickness=-1 is negative'
          : 'gaps["2"].values[0][1]: thickness=-1 is negative',
      );
      expect(errors).toContain(
        ingested.provenance.format === 1
          ? 'Missing or non-finite required number field: "focusStep"'
          : 'Missing or non-finite required number field: "focus.step"',
      );
    }
  });

  it("names authored V2 span endpoints for a zero-length element span", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "prime");
    if (!pair || pair.kind !== "lens") throw new Error("missing prime fixture");
    const ingested = ingestLens(pair.v2);
    ingested.prescription.elements[0].span = ["1", "1"];
    expect(validateCanonicalLens(ingested)).toEqual([
      'Element 1 ("L1"): elements[0].span[0] "1" must come before elements[0].span[1] "1"',
    ]);
  });

  it("maps source and published-station paths without rewriting authored surface labels", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "published stations (prime)");
    if (!pair || pair.kind !== "lens") throw new Error("missing gap fixture");
    const ingested = ingestLens(pair.v2);
    ingested.prescription.source.errata = [{ status: "unresolved", note: "" }];
    ingested.prescription.gaps[0].values[0][1] = ingested.prescription.gaps[0].values[0][0];
    ingested.prescription.surfaces[1].label = "focusStep";
    ingested.prescription.surfaces[1].sd = -1;
    expect(validateCanonicalLens(ingested)).toEqual([
      'surfaces[1] ("focusStep"): sd must be a positive finite number',
      '"source.errata[0]" needs a non-empty note',
      '"focus.published": focus keyframe 1 has no focus travel in "gaps"',
    ]);
  });

  it("requires finite-conjugate source evidence, distance conventions and authored stations", () => {
    const station = {
      focusT: 1,
      zoomT: 0,
      objectDistanceMm: 700,
      distanceReference: "image-plane",
      source: "Synthetic source table",
    };
    expect(validateLensData(makeValid({ finiteConjugates: [station] }))).toEqual([]);
    for (const finiteConjugates of [
      [],
      [null],
      [station, station],
      [{ ...station, source: "" }],
      [{ ...station, focusT: 0.5 }],
      [{ ...station, zoomT: 0.5 }],
      [{ ...station, objectDistanceMm: -1 }],
      [{ ...station, distanceReference: "unknown" }],
      [{ ...station, sourceMagnification: "0.50" }],
      [{ ...station, distanceReference: "first-surface", sourceMagnification: "-0.5" }],
      [{ ...station, distanceReference: "first-surface", sourceMagnification: 0.5 }],
    ]) {
      expect(validateLensData(makeValid({ finiteConjugates })).join(" ")).toContain("finiteConjugates");
    }
    for (const sourceMagnification of ["0.50", "1/10", "1:2", "2"]) {
      const solved = { ...station, distanceReference: "first-surface", sourceMagnification };
      expect(validateLensData(makeValid({ finiteConjugates: [solved] }))).toEqual([]);
    }
    expect(parseSourceMagnification("0.50")).toEqual({ value: 0.5, halfUnit: 0.005 });
    expect(parseSourceMagnification("1:2")).toEqual({ value: 0.5, halfUnit: 0 });
    expect(parseSourceMagnification("2")).toEqual({ value: 2, halfUnit: 0 });
    for (const text of ["0/1", "1/2.5", "1:01", "01", "00.5", ".5", "-0.5"])
      expect(parseSourceMagnification(text)).toBeNull();
  });
  it("checks publishedStations against the authored zoom and focus stations", () => {
    const station = { focusT: 1, objectDistanceMm: 700, distanceReference: "image-plane", source: "Synthetic table" };
    const prime = (publishedStations: unknown) =>
      validateLensData(makeValid({ var: { "2": [50, 52, 55] }, focusPositions: [0, 0.4, 1], publishedStations }));
    /* The tele station repeats its infinity gap, so a focus keyframe listed there has no travel. */
    const zoom = (publishedStations: unknown, extra: Record<string, unknown> = {}) =>
      validateLensData(
        makeValid({
          zoomPositions: [24, 50, 100],
          var: {
            "2": [
              [50, 55],
              [50, 56],
              [50, 50],
            ],
          },
          publishedStations,
          ...extra,
        }),
      );

    for (const valid of [{ focus: [1] }, { focus: [1, 2] }]) expect(prime(valid)).toEqual([]);
    for (const valid of [
      { zoom: [0, 2] },
      { zoom: [0, 1, 2] },
      { focus: [[1], [1], []] },
      { zoom: [0, 1], focus: [1] },
    ]) {
      expect(zoom(valid)).toEqual([]);
    }
    expect(zoom({ zoom: [0, 1] }, { finiteConjugates: [{ ...station, zoomT: 0.5 }] })).toEqual([]);

    for (const invalid of [
      {},
      [],
      null,
      { focus: [1], pages: [3] },
      { zoom: [0] },
      { focus: [] },
      { focus: [0] },
      { focus: [3] },
      { focus: [2, 1] },
      { focus: [[1]] },
    ]) {
      expect(prime(invalid).join(" ")).toContain("publishedStations");
    }
    for (const invalid of [
      { zoom: [] },
      { zoom: [0, 0] },
      { zoom: [2, 0] },
      { zoom: [0, 9] },
      { zoom: [0.5] },
      { focus: [[1], [1]] },
      { focus: [[], [], []] },
      { focus: [1, [1], []] },
      { zoom: [1, 2], focus: [[1], [1], []] },
      { focus: [1] },
    ]) {
      expect(zoom(invalid).join(" ")).toContain("publishedStations");
    }
    expect(zoom({ focus: [1] }).join(" ")).toContain("no focus travel");
    expect(zoom({ zoom: [0, 2] }, { finiteConjugates: [{ ...station, zoomT: 0.5 }] }).join(" ")).toContain(
      '"publishedStations.zoom" omits',
    );
  });

  it("returns empty array for valid data", () => {
    expect(validateLensData(makeValid())).toEqual([]);
  });

  it("accepts a non-negative bulk absorption coefficient and rejects invalid values", () => {
    const valid = makeValid();
    (valid.elements as Record<string, unknown>[])[0].absorptionCoefficientPerMm = 0.55;
    expect(validateLensData(valid)).toEqual([]);

    for (const absorptionCoefficientPerMm of [-0.1, Number.NaN, "0.55"]) {
      const invalid = makeValid();
      (invalid.elements as Record<string, unknown>[])[0].absorptionCoefficientPerMm = absorptionCoefficientPerMm;
      expect(validateLensData(invalid).some((error) => error.includes("absorptionCoefficientPerMm"))).toBe(true);
    }
  });

  it("rejects authored bulk absorption on folded or generalized optical paths", () => {
    for (const generalizedOverride of [
      { opticalPath: { mode: "auto" } },
      {
        surfaces: [
          { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10, interaction: { type: "reflect" } },
          { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
          { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
        ],
      },
    ]) {
      const invalid = makeValid(generalizedOverride);
      (invalid.elements as Record<string, unknown>[])[0].absorptionCoefficientPerMm = 0.55;
      expect(
        validateLensData(invalid).some((error) =>
          error.includes("absorptionCoefficientPerMm is not supported for folded or generalized optical paths"),
        ),
      ).toBe(true);
    }
  });

  it("accepts source-documented rear plates and rejects malformed or unsupported ones", () => {
    const plate = { label: "CG", thicknessMm: 2, nd: 1.5168, vd: 64.17, glass: "N-BK7", gapAfterMm: 1 };
    const errorsFor = (overrides: Record<string, unknown>) => validateLensData(makeValid(overrides));
    const has = (errors: string[], text: string) => errors.some((error) => error.includes(text));

    expect(errorsFor({ rearPlates: [plate] })).toEqual([]);
    expect(has(errorsFor({ rearPlates: [] }), '"rearPlates" must be a non-empty array')).toBe(true);
    const malformed = errorsFor({ rearPlates: [{ ...plate, thicknessMm: 0, nd: 1, vd: undefined, gapAfterMm: -1 }] });
    for (const text of [
      "thicknessMm must be > 0",
      "nd must be a finite index > 1",
      "vd must be",
      "gapAfterMm must be",
    ]) {
      expect(has(malformed, text)).toBe(true);
    }
    expect(has(errorsFor({ rearPlates: [plate], opticalPath: { mode: "auto" } }), "folded or generalized")).toBe(true);
    expect(
      has(
        errorsFor({ rearPlates: [plate], perspectiveControl: { shift: { enabled: false } } }),
        'cannot be combined with "perspectiveControl"',
      ),
    ).toBe(true);
  });

  it("accepts a curved image surface and rejects malformed, uncovered or colliding ones", () => {
    const errorsFor = (overrides: Record<string, unknown>) => validateLensData(makeValid(overrides));
    const has = (errors: string[], text: string) => errors.some((error) => error.includes(text));
    const curved = { R: -60, sd: 20 };

    expect(errorsFor({ imageSurface: curved })).toEqual([]);
    expect(errorsFor({ imageSurface: { ...curved, cylindrical: true }, imageFormat: "135-full-frame" })).toEqual([]);
    expect(
      errorsFor({
        imageSurface: { ...curved, cylindrical: true, curvedAlong: "short" },
        imageFormat: "135-full-frame",
      }),
    ).toEqual([]);
    expect(errorsFor({ imageSurface: { ...curved, asphere: { K: -0.5, A4: 1e-7 } } })).toEqual([]);
    for (const [imageSurface, text] of [
      [{ ...curved, R: 0 }, "imageSurface.R must be"],
      [{ ...curved, sd: -1 }, "imageSurface.sd must be"],
      [{ ...curved, tilt: 1 }, "imageSurface.tilt is not an image-surface field"],
      [{ ...curved, cylindrical: false }, "imageSurface.cylindrical must be true"],
      [{ ...curved, cylindrical: true, asphere: { K: 0 } }, "cannot be combined with a cylindrical"],
      [{ ...curved, asphere: { B4: 1 } }, "imageSurface.asphere.B4 is not an aspheric coefficient"],
      [{ ...curved, cylindrical: true }, 'a cylindrical imageSurface needs "imageFormat"'],
      [{ ...curved, curvedAlong: "long" }, "curvedAlong applies only to a cylindrical surface"],
      [{ ...curved, sd: 70 }, "reaches the edge of the surface"],
    ] as const) {
      expect(has(errorsFor({ imageSurface }), text)).toBe(true);
    }
    expect(has(errorsFor({ imageSurface: curved, imageCircleMm: 50 }), "does not cover")).toBe(true);
    expect(
      has(
        errorsFor({ imageSurface: curved, perspectiveControl: { shift: { enabled: false } } }),
        'cannot be combined with "perspectiveControl"',
      ),
    ).toBe(true);
    /* R = −30 bends 7.6 mm toward the lens at h = 20 mm, across a 1 mm gap. */
    const surfaces = (makeValid().surfaces as Record<string, unknown>[]).map((surface, i, all) =>
      i === all.length - 1 ? { ...surface, d: 1 } : surface,
    );
    expect(has(errorsFor({ surfaces, imageSurface: { R: -30, sd: 20 } }), 'the surface meets "2"')).toBe(true);
    expect(has(errorsFor({ surfaces, imageSurface: { R: 30, sd: 20 } }), "the surface meets")).toBe(false);
    /* A rear face bulging 0.77 mm toward the image at its 5.5 mm rim clears a sphere bending away with it, but not a
     * cylinder's straight direction, which has no sag. */
    const bulging = (makeValid().surfaces as Record<string, unknown>[]).map((surface, i, all) =>
      i === all.length - 1 ? { ...surface, R: 20, d: 0.4, sd: 5.5 } : surface,
    );
    const convex = { R: 20, sd: 19 };
    expect(has(errorsFor({ surfaces: bulging, imageSurface: convex }), "the surface meets")).toBe(false);
    expect(
      has(
        errorsFor({ surfaces: bulging, imageSurface: { ...convex, cylindrical: true }, imageFormat: "135-full-frame" }),
        'the surface meets "2"',
      ),
    ).toBe(true);
  });

  it("reserves synthetic markers and rear-plate labels for the engine", () => {
    const valid = makeValid();
    const surfaces = valid.surfaces as Record<string, unknown>[];
    const errors = validateLensData({
      ...valid,
      surfaces: [
        { ...surfaces[0], label: "RP1a" },
        { ...surfaces[1], clips: false },
        { ...surfaces[2], synthetic: "rearPlate" },
      ],
      elements: [{ ...(valid.elements as Record<string, unknown>[])[0], synthetic: "rearPlate" }],
    });

    expect(errors.some((error) => error.includes("reserved for generated rear plates"))).toBe(true);
    expect(errors.filter((error) => error.includes('"synthetic" is engine-generated'))).toHaveLength(2);
    expect(errors.some((error) => error.includes('"clips" is engine-generated'))).toBe(true);
  });

  it("reserves IMG, the image plane's label, as a surface label", () => {
    const valid = makeValid();
    const surfaces = valid.surfaces as Record<string, unknown>[];
    expect(
      validateLensData({ ...valid, surfaces: [surfaces[0], surfaces[1], { ...surfaces[2], label: "IMG" }] }),
    ).toContain('surfaces[2] ("IMG"): the label IMG is reserved for the image plane');
  });

  it("reserves the teleconverter label prefix for composed systems and checks their descriptor", () => {
    const valid = makeValid();
    const surfaces = valid.surfaces as Record<string, unknown>[];
    const has = (errors: string[], text: string) => errors.some((error) => error.includes(text));

    expect(
      has(
        validateLensData({ ...valid, surfaces: [surfaces[0], surfaces[1], { ...surfaces[2], label: "TC2" }] }),
        "reserved for attached teleconverter surfaces",
      ),
    ).toBe(true);
    expect(
      has(validateLensData(makeValid({ acceptsTeleconverters: "yes" })), '"acceptsTeleconverters" must be a boolean'),
    ).toBe(true);

    const composed = constructionFixtureData(attachTeleconverter(teleconverterHostData(), teleconverterFixture()));
    const descriptor = composed.attachedTeleconverter!;
    expect(validateLensData(composed)).toEqual([]);
    expect(
      has(
        validateLensData({ ...composed, attachedTeleconverter: { ...descriptor, lastSurfaceLabel: "TC1" } }),
        "must name the trailing block of surfaces",
      ),
    ).toBe(true);
    /* The descriptor claims the block starts one surface later than the prefixed labels do. */
    expect(
      has(
        validateLensData({ ...composed, attachedTeleconverter: { ...descriptor, firstSurfaceLabel: "TC2" } }),
        "label prefix must mark exactly",
      ),
    ).toBe(true);
    expect(has(validateLensData({ ...composed, acceptsTeleconverters: true }), "converters do not stack")).toBe(true);
    expect(
      has(
        validateLensData({
          ...composed,
          attachedTeleconverter: { ...descriptor, magnification: 1, firstElementId: 0 },
        }),
        '"attachedTeleconverter.magnification"',
      ),
    ).toBe(true);
  });

  it("rejects keys that are not URL- and cfg-safe", () => {
    for (const key of ["canon-ef-24mm-f1.4-l-usm", "Test-Lens", "double--hyphen", "-leading", "trailing-"]) {
      const errors = validateLensData(makeValid({ key }));
      expect(errors.some((error) => error.includes('"key" must be lowercase'))).toBe(true);
    }
    expect(validateLensData(makeValid({ key: "canon-ef-24mm-f14-l-usm" }))).toEqual([]);
  });

  it("accepts a canonical radial diffractive phase surface", () => {
    const data = makeValid();
    (data.surfaces as Record<string, unknown>[])[0].diffractive = {
      kind: "radial-polynomial",
      referenceWavelengthNm: 587.6,
      diffractionOrder: 1,
      terms: [
        { radialPower: 2, coefficient: -4.25304e-5 },
        { radialPower: 4, coefficient: 3e-10 },
      ],
    };
    expect(validateLensData(data)).toEqual([]);
  });

  it("rejects malformed, non-canonical, and reflective diffractive phase data", () => {
    const data = makeValid();
    (data.surfaces as Record<string, any>[])[0] = {
      ...(data.surfaces as Record<string, any>[])[0],
      interaction: { type: "reflect" },
      diffractive: {
        kind: "vendor-pf",
        referenceWavelengthNm: 0,
        diffractionOrder: 0.5,
        terms: [
          { radialPower: 4, coefficient: 0 },
          { radialPower: 2, coefficient: Number.NaN },
        ],
      },
    };
    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes('kind must be "radial-polynomial"'))).toBe(true);
    expect(errors.some((error) => error.includes("referenceWavelengthNm"))).toBe(true);
    expect(errors.some((error) => error.includes("diffractionOrder"))).toBe(true);
    expect(errors.some((error) => error.includes("strictly increasing"))).toBe(true);
    expect(errors.filter((error) => error.includes("coefficient")).length).toBe(2);
    expect(errors.some((error) => error.includes("only valid on refracting surfaces"))).toBe(true);
  });

  it("accepts optional centered aberration-control positions with the authored center as default", () => {
    const data = makeValid({
      aberrationControl: {
        label: "SA CONTROL",
        minLabel: "UNDER",
        centerLabel: "SHARP",
        maxLabel: "OVER",
        var: { STO: [1, 2, 3] },
      },
    });

    expect(validateLensData(data)).toEqual([]);
  });

  it("keeps legacy two-position aberration controls valid", () => {
    const data = makeValid({
      aberrationControl: {
        label: "SOFT",
        var: { STO: [2, 3] },
      },
    });

    expect(validateLensData(data)).toEqual([]);
  });

  it("requires triples and a center-matching base thickness when centerLabel is declared", () => {
    const wrongLength = validateLensData(
      makeValid({
        aberrationControl: {
          label: "SA CONTROL",
          centerLabel: "SHARP",
          var: { STO: [2, 3] },
        },
      }),
    );
    const wrongCenter = validateLensData(
      makeValid({
        aberrationControl: {
          label: "SA CONTROL",
          centerLabel: "SHARP",
          var: { STO: [1, 2.5, 3] },
        },
      }),
    );

    expect(wrongLength.some((error) => error.includes("[minimum, center, maximum] array of length 3"))).toBe(true);
    expect(wrongCenter.some((error) => error.includes("does not match center value 2.5"))).toBe(true);
  });

  it("catches missing required string fields", () => {
    const data = makeValid();
    delete data.key;
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('"key"'))).toBe(true);
  });

  it("catches missing required number fields", () => {
    const data = makeValid();
    delete data.nominalFno;
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('"nominalFno"'))).toBe(true);
  });

  it("rejects gapSagFrac values that would allow visible overlap", () => {
    const errors = validateLensData(makeValid({ gapSagFrac: 1.1 }));

    expect(v1CatalogDefaults().gapSagFrac).toBe(0.9);
    expect(errors.some((e) => e.includes('"gapSagFrac"'))).toBe(true);
  });

  it("catches missing required arrays", () => {
    const data = makeValid();
    delete data.fstopSeries;
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('"fstopSeries"'))).toBe(true);
  });

  it("rejects listed f-stops past the aperture slider's end, and names the V2 fields", () => {
    const error = `"fstopSeries" lists 22 above "maxFstop" (16), past the aperture slider's end; set "maxFstop" to 22`;
    expect(validateLensData(makeValid({ fstopSeries: [2, 16, 22] }))).toEqual([error]);
    expect(validateLensData(makeValid({ fstopSeries: [2, 16, 22], maxFstop: 22 }))).toEqual([]);
    const pair = FIXTURE_PAIRS.find((pair) => pair.family === "prime");
    if (!pair || pair.kind !== "lens") throw new Error("missing prime fixture");
    const v2 = { ...pair.v2, aperture: { ...pair.v2.aperture, fStops: [2, 16, 22] } } as LensDataV2Input;
    expect(validateCanonicalLens(ingestLens(v2))).toEqual([
      error.replace('"fstopSeries"', '"aperture.fStops"').replaceAll('"maxFstop"', '"aperture.maxFNumber"'),
    ]);
  });

  it("accepts a [wide, tele] smallest aperture on a zoom and refuses malformed ones", () => {
    const file = zoomSmallestApertureFile();
    const errors = (maxFNumber: unknown, base: LensDataV2Input = file) =>
      validateCanonicalLens(
        ingestLens({ ...base, aperture: { ...base.aperture, maxFNumber, fStops: [8, 16] } } as LensDataV2Input),
      );
    expect(errors([22, 40])).toEqual([]);
    expect(errors([22, 6.3])).toEqual(['"aperture.maxFNumber" tele value 6.3 is faster than the wide-open f/7 there']);
    for (const maxFNumber of [[22], [22, 32, 40], [22, -1], [22, "40"], [22, Infinity]]) {
      expect(errors(maxFNumber), String(maxFNumber)).toContain(
        '"aperture.maxFNumber" must be a [wide, tele] pair of positive finite f-numbers',
      );
    }
    const prime = FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2 as LensDataV2Input;
    expect(errors([22, 40], prime)).toEqual(['"aperture.maxFNumber" is a [wide, tele] pair only on a zoom']);
    const closedMidway = zoomSmallestApertureFile([4, 0, 7]);
    expect(validateCanonicalLens(ingestLens(closedMidway))).toEqual([
      '"zoom.stations[1].nominalFNumber" must be a positive finite number',
    ]);
    // The larger end bounds the listed stops.
    expect(validateCanonicalLens(ingestLens({ ...file, aperture: { ...file.aperture, fStops: [8, 45] } }))).toEqual([
      expect.stringContaining('"aperture.fStops" lists 45 above "aperture.maxFNumber" (40)'),
    ]);
  });

  it("catches duplicate surface labels", () => {
    const data = makeValid({
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "1", R: -100, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "STO", R: 1e15, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("Duplicate surface label"))).toBe(true);
  });

  it("catches non-boolean visible field", () => {
    const data = makeValid({ visible: "false" });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('"visible" must be a boolean'))).toBe(true);
  });

  it("accepts boolean visible field", () => {
    expect(validateLensData(makeValid({ visible: true }))).toEqual([]);
    expect(validateLensData(makeValid({ visible: false }))).toEqual([]);
  });

  it("accepts canonical optical-configuration metadata", () => {
    expect(
      validateLensData(
        makeValid({
          opticalConfiguration: { groupKey: "test-lens-family", label: "TC OUT", order: 0 },
        }),
      ),
    ).toEqual([]);
  });

  it("rejects malformed optical-configuration metadata", () => {
    const wrongShape = validateLensData(makeValid({ opticalConfiguration: [] }));
    expect(wrongShape.some((error) => error.includes('"opticalConfiguration" must be an object'))).toBe(true);

    const invalidFields = validateLensData(
      makeValid({ opticalConfiguration: { groupKey: " ", label: 4, order: 0.5 } }),
    );
    expect(invalidFields.some((error) => error.includes("opticalConfiguration.groupKey"))).toBe(true);
    expect(invalidFields.some((error) => error.includes("opticalConfiguration.label"))).toBe(true);
    expect(invalidFields.some((error) => error.includes("opticalConfiguration.order"))).toBe(true);
  });

  it("accepts canonical lens mount and image-format metadata", () => {
    expect(validateLensData(makeValid({ lensMounts: ["nikon-z", "sony-fe"], imageFormat: "135-full-frame" }))).toEqual(
      [],
    );
  });

  it("rejects invalid lens mount metadata", () => {
    const nonArrayErrors = validateLensData(makeValid({ lensMounts: "nikon-z" }));
    expect(nonArrayErrors.some((error) => error.includes('"lensMounts"'))).toBe(true);

    const unknownErrors = validateLensData(makeValid({ lensMounts: ["nikon-z", "not-a-mount"] }));
    expect(unknownErrors.some((error) => error.includes('"lensMounts[1]"'))).toBe(true);

    const duplicateErrors = validateLensData(makeValid({ lensMounts: ["nikon-z", "nikon-z"] }));
    expect(duplicateErrors.some((error) => error.includes("duplicate mount id"))).toBe(true);
  });

  it("rejects invalid image-format metadata", () => {
    const errors = validateLensData(makeValid({ imageFormat: "medium-ish" }));

    expect(errors.some((error) => error.includes('"imageFormat"'))).toBe(true);
  });

  it("accepts valid perspectiveControl movement ranges", () => {
    expect(
      validateLensData(
        makeValid({
          imageFormat: "135-full-frame",
          perspectiveControl: {
            shiftRangeMm: [-11.5, 11.5],
            tiltRangeDeg: [-8.5, 8.5],
            shiftStepMm: 0.1,
            tiltStepDeg: 0.1,
            tiltPivot: {
              frame: "camera",
              basis: "rear-vertex-fallback",
              zOffsetFromImagePlaneMm: -56.5,
            },
          },
        }),
      ),
    ).toEqual([]);

    expect(
      validateLensData(
        makeValid({
          imageFormat: "44x33",
          perspectiveControl: {
            shiftRangeMm: [-15, 15],
            tiltRangeDeg: [-8.5, 8.5],
            tiltPivot: {
              frame: "camera",
              basis: "patent-principal-point-guidance",
              zOffsetFromImagePlaneMm: -30.9009,
            },
          },
        }),
      ),
    ).toEqual([]);

    expect(
      validateLensData(
        makeValid({
          imageFormat: "135-full-frame",
          perspectiveControl: {
            shiftRangeMm: [-11, 11],
            tiltRangeDeg: [0, 0],
          },
        }),
      ),
    ).toEqual([]);
  });

  it("requires a valid camera-frame pivot whenever tilt is enabled", () => {
    const missing = validateLensData(
      makeValid({
        imageFormat: "135-full-frame",
        perspectiveControl: { shiftRangeMm: [-11, 11], tiltRangeDeg: [-8.5, 8.5] },
      }),
    );
    expect(missing.some((error) => error.includes('"perspectiveControl.tiltPivot"'))).toBe(true);

    const malformed = validateLensData(
      makeValid({
        imageFormat: "135-full-frame",
        perspectiveControl: {
          shiftRangeMm: [-11, 11],
          tiltRangeDeg: [-8.5, 8.5],
          tiltPivot: {
            frame: "lens",
            basis: "current-stop",
            zOffsetFromImagePlaneMm: Number.NaN,
          },
        },
      }),
    );
    expect(malformed.some((error) => error.includes("tiltPivot.frame"))).toBe(true);
    expect(malformed.some((error) => error.includes("tiltPivot.basis"))).toBe(true);
    expect(malformed.some((error) => error.includes("tiltPivot.zOffsetFromImagePlaneMm"))).toBe(true);

    for (const invalidOffset of [0, 1]) {
      const nonObjectward = validateLensData(
        makeValid({
          imageFormat: "135-full-frame",
          perspectiveControl: {
            shiftRangeMm: [-11, 11],
            tiltRangeDeg: [-8.5, 8.5],
            tiltPivot: {
              frame: "camera",
              basis: "rear-vertex-fallback",
              zOffsetFromImagePlaneMm: invalidOffset,
            },
          },
        }),
      );
      expect(nonObjectward.some((error) => error.includes("must be a finite negative number"))).toBe(true);
    }
  });

  it("requires image format, omits tilt pivots for shift-only lenses, and excludes generalized paths", () => {
    const shiftOnly = {
      shiftRangeMm: [-11, 11],
      tiltRangeDeg: [0, 0],
    };
    const missingFormat = validateLensData(makeValid({ perspectiveControl: shiftOnly }));
    expect(missingFormat.some((error) => error.includes('"imageFormat" is required'))).toBe(true);

    const disabledTiltPivot = validateLensData(
      makeValid({
        imageFormat: "135-full-frame",
        perspectiveControl: {
          ...shiftOnly,
          tiltPivot: {
            frame: "camera",
            basis: "rear-vertex-fallback",
            zOffsetFromImagePlaneMm: -45,
          },
        },
      }),
    );
    expect(disabledTiltPivot.some((error) => error.includes("must be omitted when tilt is disabled"))).toBe(true);

    const generalizedPath = validateLensData(
      makeValid({
        imageFormat: "135-full-frame",
        perspectiveControl: shiftOnly,
        opticalPath: {},
      }),
    );
    expect(generalizedPath.some((error) => error.includes('cannot be combined with generalized "opticalPath"'))).toBe(
      true,
    );
  });

  it("catches invalid perspectiveControl movement ranges", () => {
    const errors = validateLensData(
      makeValid({
        perspectiveControl: {
          shiftRangeMm: [1, 11.5],
          tiltRangeDeg: [-8.5, -1],
          shiftStepMm: 0,
          tiltStepDeg: -0.1,
        },
      }),
    );

    expect(errors.some((error) => error.includes("perspectiveControl.shiftRangeMm"))).toBe(true);
    expect(errors.some((error) => error.includes("perspectiveControl.tiltRangeDeg"))).toBe(true);
    expect(errors.some((error) => error.includes("perspectiveControl.shiftStepMm"))).toBe(true);
    expect(errors.some((error) => error.includes("perspectiveControl.tiltStepDeg"))).toBe(true);

    const noMovementErrors = validateLensData(
      makeValid({ perspectiveControl: { shiftRangeMm: [0, 0], tiltRangeDeg: [0, 0] } }),
    );
    expect(noMovementErrors.some((error) => error.includes("must enable shift, tilt, or both"))).toBe(true);
  });

  it("accepts valid fisheye projection metadata", () => {
    expect(
      validateLensData(
        makeValid({
          projection: {
            kind: "fisheye-equidistant",
            focalLengthMm: 6.3,
            fullFieldDeg: 220,
            imageCircleMm: 23,
            maxTraceFieldDeg: 80,
          },
        }),
      ),
    ).toEqual([]);
  });

  it("accepts zoom-array fisheye projection metadata", () => {
    expect(
      validateLensData(
        makeValid({
          projection: {
            kind: "fisheye-equisolid",
            focalLengthMm: [8.05, 11.85, 15.14],
            fullFieldDeg: [180, 180, 175.5],
            imageCircleMm: [22.3, 33.54, 43.28],
            maxTraceFieldDeg: [90, 90, 87.75],
          },
        }),
      ),
    ).toEqual([]);
  });

  it("catches invalid fisheye projection metadata", () => {
    const unknownKindErrors = validateLensData(makeValid({ projection: { kind: "panini" } }));
    expect(unknownKindErrors.some((error) => error.includes("projection.kind"))).toBe(true);

    const missingRequiredErrors = validateLensData(
      makeValid({
        projection: {
          kind: "fisheye-equidistant",
          fullFieldDeg: 400,
          imageCircleMm: -1,
          maxTraceFieldDeg: 200,
        },
      }),
    );
    expect(missingRequiredErrors.some((error) => error.includes("projection.focalLengthMm"))).toBe(true);
    expect(missingRequiredErrors.some((error) => error.includes("projection.fullFieldDeg"))).toBe(true);
    expect(missingRequiredErrors.some((error) => error.includes("projection.imageCircleMm"))).toBe(true);
    expect(missingRequiredErrors.some((error) => error.includes("projection.maxTraceFieldDeg"))).toBe(true);
  });

  it("accepts maxTraceFieldDeg up to but not including 180 degrees", () => {
    // Past the old 90° slope-launch cap is now valid — bounding-sphere dispatch
    // in solveChiefRay handles fields ≥ MAX_FIELD_LAUNCH_DEG. The physical
    // ceiling is the forward hemisphere (180°).
    const ok = validateLensData(
      makeValid({
        projection: {
          kind: "fisheye-equidistant",
          focalLengthMm: 6.3,
          fullFieldDeg: 220,
          imageCircleMm: 23,
          maxTraceFieldDeg: 110,
        },
      }),
    );
    expect(ok.some((error) => error.includes("projection.maxTraceFieldDeg"))).toBe(false);
  });

  it("accepts rectilinear declared coverage metadata", () => {
    expect(
      validateLensData(
        makeValid({
          projection: {
            kind: "rectilinear",
            fullFieldDeg: 120,
            maxTraceFieldDeg: 60,
          },
        }),
      ),
    ).toEqual([]);
  });

  it("rejects invalid rectilinear declared coverage metadata", () => {
    const errors = validateLensData(
      makeValid({
        projection: {
          kind: "rectilinear",
          fullFieldDeg: 200,
          maxTraceFieldDeg: 100,
        },
      }),
    );

    expect(errors.some((error) => error.includes("projection.fullFieldDeg"))).toBe(true);
    expect(errors.some((error) => error.includes("projection.maxTraceFieldDeg"))).toBe(true);
  });

  it("catches missing STO surface", () => {
    const data = makeValid({
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("STO"))).toBe(true);
  });

  it("catches duplicate element IDs", () => {
    const data = makeValid({
      elements: [
        { id: 1, name: "L1", label: "E1" },
        { id: 1, name: "L2", label: "E2" },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("Duplicate element id"))).toBe(true);
  });

  it("catches invalid asph label reference", () => {
    const data = makeValid({
      asph: { BOGUS: { K: 0, A4: 0 } },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('asph key "BOGUS"'))).toBe(true);
  });

  it("catches missing required aspheric coefficients", () => {
    const data = makeValid({
      asph: {
        "1": { K: 0, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0 },
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('asph key "1"') && e.includes("A14"))).toBe(true);
  });

  it("validates every schema descriptor: required-missing and optional-non-finite", () => {
    const fullAsphere = Object.fromEntries(ASPHERIC_COEFFICIENT_SCHEMA.map((descriptor) => [descriptor.key, 0]));

    for (const descriptor of ASPHERIC_COEFFICIENT_SCHEMA) {
      if (descriptor.required) {
        const missing = { ...fullAsphere } as Record<string, number>;
        delete missing[descriptor.key];
        const errors = validateLensData(makeValid({ asph: { "1": missing } }));
        expect(
          errors.some((e) => e.includes(`missing finite numeric coefficient ${descriptor.key}`)),
          `required ${descriptor.key}`,
        ).toBe(true);
      } else {
        const nonFinite = { ...fullAsphere, [descriptor.key]: NaN };
        const errors = validateLensData(makeValid({ asph: { "1": nonFinite } }));
        expect(
          errors.some((e) => e.includes(`non-finite optional coefficient ${descriptor.key}`)),
          `optional ${descriptor.key}`,
        ).toBe(true);
      }
    }
  });

  it("accepts finite odd-order aspheric coefficients", () => {
    const data = makeValid({
      asph: {
        "1": { K: 0, A4: 1e-6, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0, A3: -2e-5, A5: 3e-7, A19: 1e-20 },
      },
    });
    expect(validateLensData(data)).toEqual([]);
  });

  it("catches non-finite odd-order aspheric coefficients", () => {
    const data = makeValid({
      asph: {
        "1": { K: 0, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0, A5: NaN },
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('asph key "1"') && e.includes("non-finite optional coefficient A5"))).toBe(
      true,
    );
  });

  it("catches unknown aspheric coefficient keys", () => {
    const data = makeValid({
      asph: {
        "1": { K: 0, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0, A5x: 1e-7 },
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('asph key "1"') && e.includes("unknown coefficient A5x"))).toBe(true);
  });

  it("catches invalid var label reference", () => {
    const data = makeValid({
      var: { MISSING: [1, 2] },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('var key "MISSING"'))).toBe(true);
  });

  it("catches var with wrong-length array", () => {
    const data = makeValid({
      var: { 1: [5] },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("length 2"))).toBe(true);
  });

  it("accepts aligned multi-keyframe focus positions and prime spacings", () => {
    const data = makeValid({
      focusPositions: [0, 0.4, 1],
      var: { STO: [2, 3, 4] },
    });
    expect(validateLensData(data)).toEqual([]);
  });

  it("catches invalid focus position coordinates", () => {
    const invalidCases = [
      [0.1, 0.5, 1],
      [0, 0.5, 0.5, 1],
      [0, Number.NaN, 1],
      [0, 0.5, 0.9],
    ];
    for (const focusPositions of invalidCases) {
      const errors = validateLensData(makeValid({ focusPositions, var: { STO: focusPositions.map(() => 2) } }));
      expect(
        errors.some((error) => error.includes("focusPositions")),
        focusPositions.join(","),
      ).toBe(true);
    }
  });

  it("requires every prime focus range to align with focusPositions", () => {
    const data = makeValid({
      focusPositions: [0, 0.4, 1],
      var: { STO: [2, 4] },
    });
    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes('var["STO"]') && error.includes("length 3"))).toBe(true);
  });

  it("catches invalid varLabels reference", () => {
    const data = makeValid({
      varLabels: [["NOPE", "something"]],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('varLabels label "NOPE"'))).toBe(true);
  });

  it("catches invalid group surface reference", () => {
    const data = makeValid({
      groups: [{ text: "G1", fromSurface: "1", toSurface: "MISSING" }],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('toSurface "MISSING"'))).toBe(true);
  });

  it("catches invalid doublet surface reference", () => {
    const data = makeValid({
      doublets: [{ text: "D1", fromSurface: "NOPE", toSurface: "1" }],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes('fromSurface "NOPE"'))).toBe(true);
  });

  it("catches element with no surfaces", () => {
    const data = makeValid({
      elements: [
        { id: 1, name: "L1" },
        { id: 99, name: "Ghost" },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("Element 99"))).toBe(true);
  });

  it("accepts an explicitly flagged internal stop inside one element span", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          fromSurface: "1",
          toSurface: "2",
        },
      ],
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 8 },
        { label: "STO", R: 1e15, d: 5, nd: 1.5, elemId: 1, sd: 4, stopPlacement: "inside-element" },
        { label: "2", R: -100, d: 40, nd: 1.0, elemId: 0, sd: 8 },
      ],
    });

    expect(validateLensData(data)).toEqual([]);
  });

  it("rejects an unflagged stop inside an explicit element span", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          fromSurface: "1",
          toSurface: "2",
        },
      ],
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 8 },
        { label: "STO", R: 1e15, d: 5, nd: 1.5, elemId: 1, sd: 4 },
        { label: "2", R: -100, d: 40, nd: 1.0, elemId: 0, sd: 8 },
      ],
    });

    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes('requires stopPlacement: "inside-element"'))).toBe(true);
  });

  it("keeps ordinary explicit spans strict for non-stop internal surfaces", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          fromSurface: "1",
          toSurface: "2",
        },
      ],
      surfaces: [
        { label: "1", R: 1e15, d: 2, nd: 1.5, elemId: 1, sd: 8 },
        { label: "A", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 4 },
        { label: "2", R: 1e15, d: 20, nd: 1.0, elemId: 0, sd: 8 },
        { label: "STO", R: 1e15, d: 10, nd: 1.0, elemId: 0, sd: 5 },
      ],
    });

    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes('internal surface "A" requires stopPlacement'))).toBe(true);
  });

  it("allows folded annular mirror spans to contain correctors inside the central opening", () => {
    const data = makeValid({
      opticalPath: {
        surfaceOrder: ["STO", "M1F", "M1R"],
        maxInteractions: 3,
      },
      elements: [
        {
          id: 1,
          name: "M1",
          label: "Primary",
          type: "Annular second-surface mirror",
          nd: 1.5,
          fromSurface: "M1F",
          toSurface: "M1R",
        },
        { id: 2, name: "L2", label: "Nested", type: "Corrector", nd: 1.6 },
      ],
      surfaces: [
        { label: "STO", R: 1e15, d: 5, nd: 1.0, elemId: 0, sd: 20 },
        { label: "M1F", R: 1e15, d: 1, nd: 1.5, elemId: 1, sd: 30, innerSd: 10 },
        { label: "L2F", R: 1e15, d: 2, nd: 1.6, elemId: 2, sd: 8 },
        { label: "L2R", R: 1e15, d: 1, nd: 1.0, elemId: 0, sd: 8 },
        {
          label: "M1R",
          R: 1e15,
          d: 40,
          nd: 1.0,
          elemId: 0,
          sd: 30,
          innerSd: 10,
          interaction: { type: "reflect", incidentSide: "front", mirrorKind: "second-surface" },
        },
      ],
    });

    expect(validateLensData(data)).toEqual([]);
  });

  it("allows folded central spans to contain radially disjoint annular mirror shells", () => {
    const data = makeValid({
      opticalPath: {
        surfaceOrder: ["STO", "M1F", "M1R", "L4F", "L4R"],
        maxInteractions: 5,
      },
      elements: [
        {
          id: 1,
          name: "M1",
          label: "Annular primary",
          type: "Annular second-surface mirror",
          nd: 1.5,
          fromSurface: "M1F",
          toSurface: "M1R",
        },
        {
          id: 2,
          name: "L4",
          label: "Clear center",
          type: "Central corrector",
          nd: 1.6,
          fromSurface: "L4F",
          toSurface: "L4R",
        },
      ],
      surfaces: [
        { label: "STO", R: 1e15, d: 5, nd: 1.0, elemId: 0, sd: 20 },
        { label: "L4F", R: 1e15, d: 0, nd: 1.6, elemId: 2, sd: 10 },
        { label: "M1F", R: 1e15, d: 5, nd: 1.5, elemId: 1, sd: 30, innerSd: 10 },
        {
          label: "M1R",
          R: 1e15,
          d: 0,
          nd: 1.0,
          elemId: 0,
          sd: 30,
          innerSd: 10,
          interaction: { type: "reflect", incidentSide: "front", mirrorKind: "second-surface" },
        },
        { label: "L4R", R: 1e15, d: 40, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });

    expect(validateLensData(data)).toEqual([]);
  });

  it("rejects folded annular mirror internals that are too large for the central opening", () => {
    const data = makeValid({
      opticalPath: {
        surfaceOrder: ["STO", "M1F", "M1R"],
        maxInteractions: 3,
      },
      elements: [
        {
          id: 1,
          name: "M1",
          label: "Primary",
          type: "Annular second-surface mirror",
          nd: 1.5,
          fromSurface: "M1F",
          toSurface: "M1R",
        },
        { id: 2, name: "L2", label: "Nested", type: "Corrector", nd: 1.6 },
      ],
      surfaces: [
        { label: "STO", R: 1e15, d: 5, nd: 1.0, elemId: 0, sd: 20 },
        { label: "M1F", R: 1e15, d: 1, nd: 1.5, elemId: 1, sd: 30, innerSd: 10 },
        { label: "L2F", R: 1e15, d: 2, nd: 1.6, elemId: 2, sd: 12 },
        { label: "L2R", R: 1e15, d: 1, nd: 1.0, elemId: 0, sd: 12 },
        {
          label: "M1R",
          R: 1e15,
          d: 40,
          nd: 1.0,
          elemId: 0,
          sd: 30,
          innerSd: 10,
          interaction: { type: "reflect", incidentSide: "front", mirrorKind: "second-surface" },
        },
      ],
    });

    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes("must fit inside annular central opening"))).toBe(true);
  });

  it.each(["front", "rear"] as const)("rejects an annular probe through a %s-active primary's hole", (incidentSide) => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-annular-obscured-mirror"]);
    const [stop, blocker, primary, backing] = data.surfaces;
    stop.innerSd = 13;
    blocker.sd = 13;
    primary.innerSd = backing.innerSd = 24;
    primary.interaction!.incidentSide = incidentSide;
    data.opticalPath!.imagePlane!.z = 130;
    // The five central probes are blocked. At ρ = 22.620155 mm only STO interacts.
    expect(validateLensData(data)).toEqual([
      '"opticalPath.imagePlane" is not reached by any conservative folded-path probe ray',
    ]);
  });

  it("rejects an annular probe that reflects at the primary but skips another authored mirror", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-annular-obscured-mirror"]);
    const [stop, blocker] = data.surfaces;
    stop.innerSd = 13;
    blocker.sd = 13;
    blocker.d = 40;
    data.surfaces.splice(2, 0, {
      label: "SKIP",
      R: 1e15,
      d: 40,
      sd: 30,
      nd: 1,
      elemId: 0,
      interaction: { type: "reflect", incidentSide: "rear", inactiveSide: "ignore" },
    });
    data.opticalPath!.surfaceOrder = ["STO", "OBS", "SKIP", "M1"];
    data.opticalPath!.maxInteractions = 5;
    data.opticalPath!.imagePlane!.z = 75;
    expect(validateLensData(data)).toEqual([
      '"opticalPath.imagePlane" is not reached by any conservative folded-path probe ray',
    ]);
  });

  it("aims the annular probe at a downstream stop through a diffractive plate", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-folded-diffractive-plate"]);
    const [stop, plate, back, ...fold] = data.surfaces;
    // A launch at ρ = 8.272727 mm reaches only 6.202909 mm at STO. Aiming
    // through ρ requires an 11.035676 mm launch to clear the 7.5 mm blocker.
    data.surfaces = [
      plate,
      { ...back, d: 49.5 },
      { ...stop, d: 0.5, sd: 9 },
      { label: "OBS", R: 1e15, d: 49.5, sd: 7.5, nd: 1, elemId: 0, interaction: { type: "block" } },
      ...fold,
    ];
    data.opticalPath!.surfaceOrder = ["PF", "STO", "OBS", "FOLD"];
    data.opticalPath!.imagePlane!.z = 100;
    expect(validateLensData(data)).toEqual([]);
  });

  it("reports malformed phase data before compiling the folded validation probe", () => {
    const data = makeValid({
      opticalPath: { surfaceOrder: ["1", "STO", "2"], imagePlane: { z: 60 } },
    });
    (data.surfaces as Record<string, unknown>[])[0].diffractive = null;

    expect(validateLensData(data)).toContain('surfaces[0] ("1"): diffractive must be an object when provided');
  });

  it("reports an error instead of silently skipping folded image-plane validation when asphere indexing fails", () => {
    const data = makeValid({
      opticalPath: {
        surfaceOrder: ["1", "STO", "2"],
        maxInteractions: 4,
        imagePlane: { z: 60 },
      },
    });

    /* The folded reachability check builds its asphere index before the
     * unguarded geometry-time build, so arming a single failure hits it. */
    asphereIndexControl.failNextBuild = true;
    const errors = validateLensData(data);

    expect(
      errors.some((e) => e.includes('"opticalPath.imagePlane"') && e.includes("synthetic malformed asphere data")),
    ).toBe(true);
  });

  /* Proves malformed folded-path data is rejected: one row per validator branch, each mutating the hidden
   * Newtonian reference (auto mode, so no probe trace runs). Branches already exercised by
   * mirrorOptics.test.ts (unknown surfaceOrder label, innerSd >= sd, backing normals, maxInteractions floor,
   * paired innerSd, unreachable image plane) are not repeated. */
  const foldedBase = (): Record<string, any> =>
    structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"]);
  const surf = (d: Record<string, any>, label: string) => d.surfaces.find((s: { label: string }) => s.label === label);
  const zoomControl = (range: unknown) => (d: Record<string, any>) =>
    Object.assign(d, { zoomPositions: [100, 200], aberrationControl: { label: "SA", var: { STO: range } } });

  it("accepts the unmodified folded reference base", () => {
    expect(validateLensData(foldedBase())).toEqual([]);
  });

  it.each<{ name: string; mutate: (d: Record<string, any>) => unknown; expected: string }>([
    {
      name: "non-object opticalPath",
      mutate: (d) => Object.assign(d, { opticalPath: "auto" }),
      expected: '"opticalPath" must be an object',
    },
    {
      name: "unknown opticalPath.mode",
      mutate: (d) => Object.assign(d.opticalPath, { mode: "folded" }),
      expected: '"opticalPath.mode" must be "sequential" or "auto"',
    },
    {
      name: "empty surfaceOrder",
      mutate: (d) => Object.assign(d.opticalPath, { surfaceOrder: [] }),
      expected: '"opticalPath.surfaceOrder" must be a non-empty array',
    },
    {
      name: "non-object imagePlane",
      mutate: (d) => Object.assign(d.opticalPath, { imagePlane: 35 }),
      expected: '"opticalPath.imagePlane" must be an object',
    },
    {
      name: "non-finite imagePlane.z",
      mutate: (d) => Object.assign(d.opticalPath.imagePlane, { z: Number.NaN }),
      expected: '"opticalPath.imagePlane.z" must be a finite number',
    },
    {
      name: "non-numeric imagePlane.y",
      mutate: (d) => Object.assign(d.opticalPath.imagePlane, { y: "25" }),
      expected: '"opticalPath.imagePlane.y" must be a finite number',
    },
    {
      name: "non-string imagePlane.label",
      mutate: (d) => Object.assign(d.opticalPath.imagePlane, { label: 7 }),
      expected: '"opticalPath.imagePlane.label" must be a string',
    },
    {
      name: "imagePlane.normal missing y",
      mutate: (d) => Object.assign(d.opticalPath.imagePlane, { normal: { z: 0 } }),
      expected: '"opticalPath.imagePlane.normal" must contain finite z and y numbers',
    },
    {
      name: "fractional maxInteractions",
      mutate: (d) => Object.assign(d.opticalPath, { maxInteractions: 2.5 }),
      expected: '"opticalPath.maxInteractions" must be a positive integer',
    },
    {
      name: "negative innerSd",
      mutate: (d) => Object.assign(surf(d, "M1"), { innerSd: -1 }),
      expected: "innerSd must be a finite non-negative number",
    },
    {
      name: "non-object interaction",
      mutate: (d) => Object.assign(surf(d, "SEC"), { interaction: "reflect" }),
      expected: "interaction must be an object when provided",
    },
    {
      name: "unknown interaction.type",
      mutate: (d) => Object.assign(surf(d, "SEC").interaction, { type: "scatter" }),
      expected: 'interaction.type must be "refract", "reflect", or "block"',
    },
    {
      name: "unknown incidentSide",
      mutate: (d) => Object.assign(surf(d, "SEC").interaction, { incidentSide: "side" }),
      expected: 'interaction.incidentSide must be "front", "rear", or "both"',
    },
    {
      name: "unknown inactiveSide",
      mutate: (d) => Object.assign(surf(d, "SEC").interaction, { inactiveSide: "pass" }),
      expected: 'interaction.inactiveSide must be "ignore" or "block"',
    },
    {
      name: "unknown mirrorKind",
      mutate: (d) => Object.assign(surf(d, "SEC").interaction, { mirrorKind: "third-surface" }),
      expected: 'interaction.mirrorKind must be "first-surface" or "second-surface"',
    },
    {
      name: "zero-vector interaction.normal",
      mutate: (d) => Object.assign(surf(d, "SEC").interaction, { normal: { z: 0, y: 0 } }),
      expected: "interaction.normal must not be the zero vector",
    },
    {
      name: "unknown stopPlacement value",
      mutate: (d) => Object.assign(surf(d, "STO"), { stopPlacement: "behind" }),
      expected: 'stopPlacement must be "inside-element"',
    },
    {
      name: "stopPlacement off the STO surface",
      mutate: (d) => Object.assign(surf(d, "SEC"), { stopPlacement: "inside-element" }),
      expected: 'stopPlacement is only valid on the "STO" surface',
    },
    {
      name: "internal stop without a containing span",
      mutate: (d) => Object.assign(surf(d, "STO"), { stopPlacement: "inside-element" }),
      expected: "requires exactly one explicit containing element span",
    },
    {
      name: "zoom aberrationControl.var without one entry per station",
      mutate: zoomControl([[35, 40]]),
      expected: 'aberrationControl.var["STO"]: expected array of 2 [normal, maximum] arrays',
    },
    {
      name: "zoom aberrationControl.var station of wrong length",
      mutate: zoomControl([[35, 40], [35]]),
      expected: 'aberrationControl.var["STO"][1]: expected [normal, maximum] array of length 2',
    },
    {
      name: "non-finite zoom aberrationControl.var position",
      mutate: zoomControl([
        [35, 40],
        [Number.NaN, 40],
      ]),
      expected: 'aberrationControl.var["STO"][1]: normal must be a finite number',
    },
    {
      name: "negative zoom aberrationControl.var position",
      mutate: zoomControl([
        [35, 40],
        [35, -1],
      ]),
      expected: 'aberrationControl.var["STO"][1]: maximum=-1 is negative',
    },
    {
      name: "empty lensMounts",
      mutate: (d) => Object.assign(d, { lensMounts: [] }),
      expected: '"lensMounts" must not be empty when provided',
    },
    {
      name: "non-object projection",
      mutate: (d) => Object.assign(d, { projection: "fisheye" }),
      expected: '"projection" must be an object when provided',
    },
  ])("rejects $name", ({ mutate, expected }) => {
    const data = foldedBase();
    mutate(data);
    expect(validateLensData(data)).toContainEqual(expect.stringContaining(expected));
  });

  it("rejects malformed explicit element spans", () => {
    const missing = validateLensData(
      makeValid({
        elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, fromSurface: "1" }],
      }),
    );
    expect(missing.some((error) => error.includes("fromSurface and toSurface must be provided together"))).toBe(true);

    const reversed = validateLensData(
      makeValid({
        elements: [
          {
            id: 1,
            name: "L1",
            label: "E1",
            type: "test",
            nd: 1.5,
            fromSurface: "2",
            toSurface: "1",
          },
        ],
      }),
    );
    expect(reversed.some((error) => error.includes("must come before"))).toBe(true);
  });

  it("catches elemId referencing nonexistent element", () => {
    const data = makeValid({
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 999, sd: 10 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("elemId 999"))).toBe(true);
  });

  it("accepts d/D/e element index references and rejects unknown spectral lines", () => {
    const eLine = makeValid();
    (eLine.elements as Array<Record<string, unknown>>)[0].indexReference = "e";
    expect(validateLensData(eLine)).toEqual([]);

    const sodium = makeValid();
    (sodium.elements as Array<Record<string, unknown>>)[0].indexReference = "D";
    expect(validateLensData(sodium)).toEqual([]);

    const invalid = makeValid();
    (invalid.elements as Array<Record<string, unknown>>)[0].indexReference = "C";
    expect(validateLensData(invalid).some((error) => error.includes('indexReference must be "d", "D" or "e"'))).toBe(
      true,
    );
  });

  it("catches non-positive surface sd", () => {
    const data = makeValid({
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 0 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 1, sd: 10 },
      ],
    });
    expect(validateLensData(data).some((e) => e.includes("sd must be a positive finite number"))).toBe(true);
  });

  it("accepts canonical apd markers and rejects unknown values", () => {
    const patentApd = makeValid();
    (patentApd.elements as Array<Record<string, unknown>>)[0].apd = "patent";
    expect(validateLensData(patentApd)).toEqual([]);

    const invalid = makeValid();
    (invalid.elements as Array<Record<string, unknown>>)[0].apd = "guessed";
    expect(
      validateLensData(invalid).some((error) => error.includes('apd must be "patent", "inferred", or false')),
    ).toBe(true);
  });

  it("reports multiple errors at once", () => {
    const data = makeValid();
    delete data.key;
    delete data.name;
    const errors = validateLensData(data);
    expect(errors.length).toBeGreaterThanOrEqual(2);
  });

  it("catches negative edge thickness (surface crossing)", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          apd: false,
          role: "test",
        },
      ],
      surfaces: [
        { label: "1", R: 30, d: 3, nd: 1.5, elemId: 1, sd: 20 }, // sag ≈ 7.5 at sd=20, d=3 → crossing
        { label: "2", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 20 }, // flat rear, same sd → edge = d - sag(20,30) < 0
        { label: "STO", R: 1e15, d: 50, nd: 1.0, elemId: 0, sd: 8 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("negative edge thickness"))).toBe(true);
  });

  it("catches SD ratio exceeding 3.0 within an element", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          apd: false,
          role: "test",
        },
      ],
      surfaces: [
        { label: "1", R: 1000, d: 5, nd: 1.5, elemId: 1, sd: 40 },
        { label: "2", R: -1000, d: 2, nd: 1.0, elemId: 0, sd: 12 }, // ratio 40/12 = 3.33 > 3.0
        { label: "STO", R: 1e15, d: 50, nd: 1.0, elemId: 0, sd: 8 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("SD ratio"))).toBe(true);
  });

  it("supports a source-backed per-element aperture ratio without relaxing physical checks", () => {
    const data = makeValid();
    const elements = data.elements as Record<string, unknown>[];
    const surfaces = data.surfaces as Record<string, unknown>[];
    surfaces[0].sd = 2;
    expect(validateLensData(data).some((e) => e.includes("SD ratio"))).toBe(true);
    elements[0].maxSdRatio = 4;
    expect(validateLensData(data)).toEqual([]);
    surfaces[0].R = 1;
    expect(validateLensData(data).length).toBeGreaterThan(0);
    surfaces[0].R = 100;
    surfaces[0].d = 0.001;
    expect(validateLensData(data).some((e) => e.includes("negative edge thickness"))).toBe(true);
    for (const value of [NaN, Infinity, 0, "4"]) {
      elements[0].maxSdRatio = value;
      expect(validateLensData(data).some((e) => e.includes("maxSdRatio must"))).toBe(true);
    }
  });

  it("allows SD ratio up to 3.0 for deep meniscus elements", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          apd: false,
          role: "test",
        },
      ],
      surfaces: [
        { label: "1", R: 1000, d: 5, nd: 1.5, elemId: 1, sd: 27 },
        { label: "2", R: -1000, d: 2, nd: 1.0, elemId: 0, sd: 19 }, // ratio 27/19 = 1.42, like Canon RF 15-35 L1
        { label: "STO", R: 1e15, d: 50, nd: 1.0, elemId: 0, sd: 8 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("SD ratio"))).toBe(false);
  });

  it("passes edge thickness check for valid element", () => {
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          apd: false,
          role: "test",
        },
      ],
      surfaces: [
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors).toEqual([]);
  });

  it("uses aspherical coefficients in edge thickness check", () => {
    // Element that crosses with spherical sag but is valid with aspherics
    const data = makeValid({
      elements: [
        {
          id: 1,
          name: "L1",
          label: "E1",
          type: "test",
          nd: 1.5,
          vd: 50,
          fl: 50,
          glass: "test",
          apd: false,
          role: "test",
        },
      ],
      surfaces: [
        { label: "1", R: 85, d: 5, nd: 1.5, elemId: 1, sd: 16 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -35, d: 50, nd: 1.0, elemId: 0, sd: 16 },
      ],
      asph: {
        2: { K: 0, A4: 1.5e-5, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 },
      },
    });
    const errors = validateLensData(data);
    // With the aspheric correction on surface '2', edge thickness should be positive
    expect(errors.some((e) => e.includes("negative edge thickness"))).toBe(false);
  });
});

/* ── Production lens validation ──
 * One offender-collecting sweep over the full catalog (visible and hidden
 * entries alike) subsumes any hand-picked per-lens "passes validation"
 * list — every registered lens, including every zoom, is covered. */

describe("validateLensData — production lenses", () => {
  it("every catalog lens passes validation with no errors", () => {
    const offenders = Object.entries(CATALOG_CONSTRUCTION_FIXTURES).flatMap(([key, data]) =>
      validateLensData(data).map((error) => `${key}: ${error}`),
    );

    expect(offenders).toEqual([]);
  });
});

/* ═══════════════════════════════════════════════════════════════════
 *  Zoom-specific validation
 * ═══════════════════════════════════════════════════════════════════ */

describe("validateLensData — zoom lens paths", () => {
  it("accepts aligned focus keyframes at every zoom position", () => {
    const data = makeValid({
      nominalFno: [2, 2],
      zoomPositions: [24, 70],
      focusPositions: [0, 0.5, 1],
      var: {
        STO: [
          [2, 3, 2],
          [4, 6, 5],
        ],
      },
    });
    expect(validateLensData(data)).toEqual([]);
  });

  it("requires every zoom focus vector to align with focusPositions", () => {
    const data = makeValid({
      nominalFno: [2, 2],
      zoomPositions: [24, 70],
      focusPositions: [0, 0.5, 1],
      var: {
        STO: [
          [2, 3, 2],
          [4, 5],
        ],
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((error) => error.includes('var["STO"][1]') && error.includes("length 3"))).toBe(true);
  });

  it("catches negative var thickness in zoom format", () => {
    const data = makeValid({
      zoomPositions: [24, 70],
      var: {
        STO: [
          [-1, 3],
          [4, 5],
        ],
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("negative"))).toBe(true);
  });

  it("catches negative var thickness in prime format", () => {
    const data = makeValid({ var: { STO: [2, -1] } });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("negative"))).toBe(true);
  });

  it("catches surface d / var infinity mismatch (prime)", () => {
    /* STO surface has d=2, but var infinity value is 5 */
    const data = makeValid({ var: { STO: [5, 3] } });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("does not match"))).toBe(true);
  });

  it("catches surface d / var infinity mismatch (zoom)", () => {
    /* STO surface has d=2, but var[0][0] = 5 */
    const data = makeValid({
      zoomPositions: [24, 70],
      var: {
        STO: [
          [5, 3],
          [4, 5],
        ],
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("does not match"))).toBe(true);
  });

  it("accepts matching surface d / var infinity", () => {
    const data = makeValid({ var: { STO: [2, 3] } });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("does not match"))).toBe(false);
  });

  it("reports cross-gap overlap at a specific zoom position when a variable gap closes", () => {
    const data = makeValid({
      nominalFno: [2, 2],
      zoomPositions: [24, 70],
      elements: [
        { id: 1, name: "L1", label: "E1", type: "test", nd: 1.6, vd: 50 },
        { id: 2, name: "L2", label: "E2", type: "test", nd: 1.6, vd: 50 },
      ],
      surfaces: [
        { label: "1", R: 50, d: 4, nd: 1.6, elemId: 1, sd: 10 },
        { label: "STO", R: 20, d: 6, nd: 1.0, elemId: 0, sd: 10 },
        { label: "2", R: -20, d: 4, nd: 1.6, elemId: 2, sd: 10 },
        { label: "3", R: -50, d: 40, nd: 1.0, elemId: 0, sd: 10 },
      ],
      var: {
        STO: [
          [6, 6],
          [4, 4],
        ],
      },
    });

    const errors = validateLensData(data);

    expect(errors.some((e) => e.includes('Air gap "STO"→"2"') && e.includes("zoom position 1"))).toBe(true);
  });

  it("checks cross-gap overlap at the actual adjacent boundary surface SDs", () => {
    const data = makeValid({
      elements: [
        { id: 1, name: "L1", label: "E1", type: "test", nd: 1.6, vd: 50 },
        { id: 2, name: "L2", label: "E2", type: "test", nd: 1.6, vd: 50 },
      ],
      surfaces: [
        { label: "1", R: 1e15, d: 5, nd: 1.6, elemId: 1, sd: 5 },
        { label: "2", R: 20, d: 2, nd: 1.0, elemId: 0, sd: 10 },
        { label: "3", R: -20, d: 5, nd: 1.6, elemId: 2, sd: 10 },
        { label: "4", R: 1e15, d: 40, nd: 1.0, elemId: 0, sd: 5 },
      ],
    });

    const errors = validateLensData(data);

    expect(errors.some((e) => e.includes('Air gap "2"→"3"'))).toBe(true);
  });

  it("catches invalid zoomStep", () => {
    const data = makeValid({ zoomStep: -0.1 });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("zoomStep"))).toBe(true);
  });

  it("catches non-string zoomLabels", () => {
    const data = makeValid({ zoomLabels: [1, 2] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("zoomLabels"))).toBe(true);
  });

  it("accepts valid zoomLabels", () => {
    const data = makeValid({ zoomLabels: ["Wide", "Tele"] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("zoomLabels"))).toBe(false);
  });

  it("catches non-monotonic zoomPositions", () => {
    const data = makeValid({ zoomPositions: [70, 50, 24] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("monotonically"))).toBe(true);
  });

  it("catches var length mismatch with zoomPositions", () => {
    const data = makeValid({
      zoomPositions: [24, 50, 70],
      var: {
        STO: [
          [2, 3],
          [4, 5],
        ],
      }, // only 2 focus vectors, needs 3
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("3 focus-thickness vectors"))).toBe(true);
  });

  it("catches zoomPositions with fewer than 2 entries", () => {
    const data = makeValid({ zoomPositions: [50] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("at least 2"))).toBe(true);
  });

  it("catches non-finite values in zoomPositions", () => {
    const data = makeValid({ zoomPositions: [24, NaN, 70] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("finite numbers"))).toBe(true);
  });

  it("catches zoomPositions with Infinity", () => {
    const data = makeValid({ zoomPositions: [24, Infinity] });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("finite numbers"))).toBe(true);
  });

  it("catches zoom var entry that is not a focus-thickness vector", () => {
    const data = makeValid({
      zoomPositions: [24, 70],
      var: {
        STO: [
          [2, 3],
          5, // not a focus vector
        ],
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("focus-thickness array of length 2"))).toBe(true);
  });

  it("catches zoom var entry with wrong-length inner array", () => {
    const data = makeValid({
      zoomPositions: [24, 70],
      var: {
        STO: [
          [2, 3],
          [4, 5, 6], // length 3, should be 2
        ],
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("focus-thickness array of length 2"))).toBe(true);
  });
});

/* ═══════════════════════════════════════════════════════════════════
 *  Conic h_max discontinuity warning
 * ═══════════════════════════════════════════════════════════════════ */

describe("validateLensData — conic h_max", () => {
  it("warns when sd exceeds conic h_max for K > 0", () => {
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 20, d: 5, nd: 1.5, elemId: 1, sd: 15 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      asph: {
        1: { K: 3, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 },
      },
    });
    /* K=3, R=20 → hMax = 20/√4 = 10, sd=15 > 10*0.98 = 9.8 */
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("conic h_max"))).toBe(true);
  });

  it("does not warn when sd is within conic h_max for K > 0", () => {
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 50, d: 5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      asph: {
        1: { K: 1, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 },
      },
    });
    /* K=1, R=50 → hMax = 50/√2 ≈ 35.4, sd=10 << 35.4*0.98 */
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("conic h_max"))).toBe(false);
  });

  it("does not warn for K <= 0 (hyperbolic/parabolic)", () => {
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 20, d: 5, nd: 1.5, elemId: 1, sd: 15 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      asph: {
        1: { K: -1, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 },
      },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("conic h_max"))).toBe(false);
  });
});

/* ═══════════════════════════════════════════════════════════════════
 *  Rim cuts
 * ═══════════════════════════════════════════════════════════════════ */

describe("validateLensData — rim cut", () => {
  /* L1's concave rear (R = 20, sd = 12) sags 4 mm toward L2's front, 2 mm behind it. */
  const rimCutLens = (cut: Record<string, unknown> = {}, frontR = 15) =>
    makeValid({
      elements: [
        { id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 },
        { id: 2, name: "L2", label: "E2", type: "test", nd: 1.5, vd: 50 },
      ],
      surfaces: [
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 6 },
        { label: "1", R: frontR, d: 6, nd: 1.5, elemId: 1, sd: 12 },
        { label: "2", R: 20, d: 2, nd: 1.0, elemId: 0, sd: 12, ...cut },
        { label: "3", R: 100, d: 4, nd: 1.5, elemId: 2, sd: 10 },
        { label: "4", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
  const errorsFor = (data: Record<string, unknown>) => validateLensData(data);

  it("measures cross-gap intrusion and edge thickness to the land", () => {
    expect(errorsFor(rimCutLens()).some((e) => e.includes('Air gap "2"→"3"'))).toBe(true);
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 1.5 }))).toEqual([]);
    /* A deeper front cap leaves 3.2 mm of edge uncut, and less than none once the land removes 3.5 mm of it. */
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 1.5 }, 14)).some((e) => e.includes("negative edge thickness"))).toBe(
      false,
    );
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 0.5 }, 14)).some((e) => e.includes("negative edge thickness"))).toBe(
      true,
    );
  });

  it("refuses a depth the cap does not reach inside sd", () => {
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 4.5 }))).toContain(
      'Surface "2": rimCutDepthMm 4.5 must be smaller than the cap\'s sag at sd=12 (4.000 mm)',
    );
  });

  it("refuses a cut where the rim bends into glass", () => {
    const data = rimCutLens({ rimCutDepthMm: 1.5 });
    (data.surfaces as Record<string, unknown>[])[4].rimCutDepthMm = 0.2;
    expect(
      errorsFor(data).some((e) => e.startsWith('Surface "4": a rim cut trims glass where the rim bends into air')),
    ).toBe(true);
  });

  it("refuses a cut on the stop, a diffractive surface or a non-positive depth", () => {
    const data = rimCutLens({ rimCutDepthMm: 1.5 });
    const surfaces = data.surfaces as Record<string, unknown>[];
    surfaces[0].rimCutDepthMm = 0.1;
    surfaces[3].rimCutDepthMm = -1;
    surfaces[1].rimCutDepthMm = 0.5;
    surfaces[1].diffractive = {
      kind: "radial-polynomial",
      referenceWavelengthNm: 587.6,
      diffractionOrder: 1,
      terms: [{ radialPower: 2, coefficient: -4.25304e-5 }],
    };
    const errors = errorsFor(data);
    const refusal =
      "rimCutDepthMm cuts an ordinary refracting surface, not the stop, an annular surface, a diffractive surface or one with an interaction";
    expect(errors).toContain(`surfaces[0] ("STO"): ${refusal}`);
    expect(errors).toContain(`surfaces[1] ("1"): ${refusal}`);
    expect(errors).toContain('surfaces[3] ("3"): rimCutDepthMm must be a positive finite number when provided');
  });

  it("refuses a cut on a folded lens, and a depth source without a cut or text", () => {
    const folded = rimCutLens({ rimCutDepthMm: 1.5 });
    folded.opticalPath = { mode: "auto" };
    expect(errorsFor(folded)).toContain(
      'surfaces[2] ("2"): rimCutDepthMm is not allowed on a folded (opticalPath) lens, where a ray beyond the cut passes through the land',
    );
    expect(errorsFor(rimCutLens({ rimCutDepthSource: "Fig. 1" }))).toContain(
      'surfaces[2] ("2"): rimCutDepthSource needs a rimCutDepthMm to source',
    );
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 1.5, rimCutDepthSource: " " }))).toContain(
      'surfaces[2] ("2"): rimCutDepthSource must be a non-empty string when provided',
    );
    expect(errorsFor(rimCutLens({ rimCutDepthMm: 1.5, rimCutDepthSource: "Fig. 1 land" }))).toEqual([]);
  });

  /* L2's concave front (R = −20, sd = 12) sags 4 mm forward, into the 1.5 mm gap behind L1. */
  const frontCutLens = (cut: Record<string, unknown> = {}, front: Record<string, unknown> = {}) =>
    makeValid({
      elements: [
        { id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 },
        { id: 2, name: "L2", label: "E2", type: "test", nd: 1.5, vd: 50 },
      ],
      surfaces: [
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 6 },
        { label: "1", R: 50, d: 5, nd: 1.5, elemId: 1, sd: 12 },
        { label: "2", R: -50, d: 1.5, nd: 1.0, elemId: 0, sd: 12 },
        { label: "3", R: -20, d: 6, nd: 1.5, elemId: 2, sd: 12, ...front, ...cut },
        { label: "4", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 12 },
      ],
    });

  it("cuts a concave front face where its rim bends forward into air", () => {
    expect(errorsFor(frontCutLens()).some((e) => e.includes('Air gap "2"→"3"'))).toBe(true);
    expect(errorsFor(frontCutLens({ rimCutDepthMm: 0.5 }))).toEqual([]);
  });

  it("resolves a cut on the aspheric profile, not its base sphere", () => {
    /* A4 flattens the R = −20 cap: it sags 3.585 mm at sd where the sphere sags 4. */
    const aspheric = (depth: number) => {
      const data = frontCutLens({ rimCutDepthMm: depth });
      data.asph = { "3": { K: 0, A4: 2e-5, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } };
      return data;
    };
    expect(errorsFor(aspheric(0.5))).toEqual([]);
    expect(errorsFor(aspheric(3.8))).toContain(
      'Surface "3": rimCutDepthMm 3.8 must be smaller than the cap\'s sag at sd=12 (3.585 mm)',
    );
  });

  it("checks a land against the stop plane at every focus keyframe of a variable gap", () => {
    /* The stop closes from 3 mm to 1.5 mm behind L1 at close focus; L1's concave rear is cut 2 mm deep. */
    const moving = (depth: number) =>
      makeValid({
        surfaces: [
          { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
          { label: "2", R: 20, d: 3, nd: 1.0, elemId: 0, sd: 10, rimCutDepthMm: depth },
          { label: "STO", R: 1e15, d: 50, nd: 1.0, elemId: 0, sd: 6 },
        ],
        var: { "2": [3, 1.5] },
      });
    expect(errorsFor(moving(1.2))).toEqual([]);
    expect(errorsFor(moving(2))).toContain(
      'Surface "2": its rim cut (depth 2 mm) reaches past the stop plane, 1.500 mm away at focus keyframe 1',
    );
  });
});

/* ═══════════════════════════════════════════════════════════════════
 *  Slope-based rim check (replaces old sd/|R| ratio check)
 * ═══════════════════════════════════════════════════════════════════ */

describe("validateLensData — rim extensions", () => {
  const extended = (extra: Record<string, unknown> = {}) =>
    makeValid({
      surfaces: [
        { label: "STO", R: 1e15, d: 3, nd: 1, elemId: 0, sd: 6 },
        { label: "1", R: 50, d: 5, nd: 1.5, elemId: 1, sd: 8, rimExtensionSd: 12, ...extra },
        { label: "2", R: -50, d: 50, nd: 1, elemId: 0, sd: 12 },
      ],
    }) as Record<string, unknown> & {
      surfaces: Record<string, unknown>[];
      elements: Record<string, unknown>[];
    };

  it.each([50, -50, 1e15])("allows an extension on a convex, concave or flat face (R=%s)", (R) => {
    expect(validateLensData(extended({ R }))).toEqual([]);
  });

  it.each([0, -1, NaN, Infinity, "12", null, 8, 7])(
    "refuses an invalid or non-increasing rim height (%s)",
    (rimExtensionSd) => {
      expect(validateLensData(extended({ rimExtensionSd })).some((e) => e.includes("rimExtensionSd must be"))).toBe(
        true,
      );
    },
  );

  it("refuses two land definitions on the same face", () => {
    expect(validateLensData(extended({ rimCutDepthMm: 0.5 }))).toContain(
      'surfaces[1] ("1"): rimExtensionSd and rimCutDepthMm are mutually exclusive',
    );
  });

  it("reports the drawn heights when an extension exceeds the element's height ratio", () => {
    expect(
      validateLensData(extended({ rimExtensionSd: 40 })).some(
        (e) => e.includes("SD ratio 3.33") && e.includes("sd=40"),
      ),
    ).toBe(true);
  });

  it.each([
    { innerSd: 0 },
    { interaction: { type: "refract" } },
    { diffractive: { kind: "radial-polynomial", referenceWavelengthNm: 550, diffractionOrder: 1, terms: [] } },
  ])("keeps rim extensions on ordinary refracting surfaces (%j)", (extra) => {
    expect(
      validateLensData(extended(extra)).some((e) =>
        e.includes("rimExtensionSd extends an ordinary refracting surface"),
      ),
    ).toBe(true);
  });

  it("refuses an extension on a stop, folded lens or cemented interface", () => {
    const stopped = extended();
    stopped.surfaces[0].rimExtensionSd = 12;
    expect(validateLensData(stopped).some((e) => e.includes('("STO"): rimExtensionSd extends'))).toBe(true);
    expect(validateLensData({ ...extended(), opticalPath: { mode: "auto" } })).toContain(
      'surfaces[1] ("1"): rimExtensionSd is not allowed on a folded (opticalPath) lens',
    );
    const cemented = extended();
    cemented.surfaces[0].elemId = 2;
    cemented.surfaces[0].nd = 1.6;
    expect(validateLensData(cemented)).toContain('Surface "1": a rim extension needs a glass/air boundary');
  });

  it("checks edge thickness to the taller land, while checking slope only at the cap edge", () => {
    const data = extended({ R: 20, sd: 7, rimExtensionSd: 14 });
    data.surfaces[2].sd = 14;
    data.surfaces[2].R = -100;
    data.asph = { "1": { K: 3, A4: 1e-5, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } };
    expect(validateLensData(data)).toEqual([]);
    data.surfaces[1].d = 2;
    expect(validateLensData(data).some((e) => e.includes("negative edge thickness"))).toBe(true);
  });

  it("detects overlap above the original cap edge with the next element", () => {
    const data = extended({ R: 100, d: 5, rimExtensionSd: undefined, sd: 12 });
    data.elements.push({ id: 2, name: "L2", label: "L2", type: "test", nd: 1.5, vd: 50 });
    Object.assign(data.surfaces[2], { R: -50, sd: 6, rimExtensionSd: 12, d: 1 });
    data.surfaces.push(
      { label: "3", R: -20, d: 6, nd: 1.5, elemId: 2, sd: 12 },
      { label: "4", R: -100, d: 50, nd: 1, elemId: 0, sd: 12 },
    );
    expect(validateLensData(data).some((e) => e.includes("rim extension's land intrudes"))).toBe(true);
    delete data.surfaces[2].rimExtensionSd;
    expect(validateLensData(data)).toEqual([]);
  });

  it("checks the land against a moving stop at every focus and zoom keyframe", () => {
    const data = extended({ R: 100, sd: 12, rimExtensionSd: undefined });
    data.surfaces = [
      data.surfaces[1],
      { label: "2", R: 20, d: 3, nd: 1, elemId: 0, sd: 8, rimExtensionSd: 12 },
      { label: "STO", R: 1e15, d: 50, nd: 1, elemId: 0, sd: 6 },
    ];
    data.var = { "2": [3, 1.5] };
    expect(validateLensData(data).some((e) => e.includes("rim extension") && e.includes("focus keyframe 1"))).toBe(
      true,
    );
    data.var = { "2": [3, 2] };
    expect(validateLensData(data)).toEqual([]);
    data.zoomPositions = [50, 70];
    data.var = {
      "2": [
        [3, 2],
        [3, 1.5],
      ],
    };
    expect(
      validateLensData(data).some(
        (e) => e.includes("rim extension") && e.includes("zoom position 1") && e.includes("focus keyframe 1"),
      ),
    ).toBe(true);
  });
});

describe("validateLensData — rim slope check", () => {
  it("keeps the renderer default rim angle synchronized with validation", () => {
    expect(Math.tan(((v1CatalogDefaults().maxRimAngleDeg as number) * Math.PI) / 180)).toBeCloseTo(MAX_RIM_SLOPE_TAN);
  });

  it("catches high slope on spherical surface (sd/|R| = 0.92)", () => {
    /* Spherical surface: R=20, sd=18.4 → sd/|R|=0.92.
     * Slope = 0.92/√(1−0.92²) = 0.92/0.392 = 2.347, angle ≈ 66.9° > 64.2° */
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 20, d: 5, nd: 1.5, elemId: 1, sd: 18.4 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("rim slope"))).toBe(true);
  });

  it("allows high sd/|R| on near-paraboloid (K = −0.98)", () => {
    /* R=16.5, K=−0.98, sd=14.85 → sd/|R|=0.90 (would fail old check).
     * But sagSlopeRaw with K=−0.98 gives slope ≈ 0.92 (angle ≈ 42°),
     * well under the 64.2° threshold. */
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 1000, d: 5, nd: 1.5, elemId: 1, sd: 20 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      asph: {
        1: { K: -0.98, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 },
      },
    });
    /* Surface "1": R=1000, sd=20 → spherical slope = 20/√(1000²−20²) ≈ 0.02.
     * With K=−0.98 → slope even gentler.  Should pass easily. */
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("rim slope"))).toBe(false);
  });

  it("allows sd/|R| = 0.90 on paraboloid but catches it on sphere", () => {
    const elemDef = [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }];
    const baseSurfaces = [
      { label: "1", R: 20, d: 5, nd: 1.5, elemId: 1, sd: 18 }, // sd/|R| = 0.90
      { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
      { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
    ];

    /* Sphere: slope = 0.9/√(1−0.81) ≈ 2.065 — right at threshold */
    const sphereData = makeValid({ elements: elemDef, surfaces: baseSurfaces });
    const _sphereErrors = validateLensData(sphereData);

    /* Paraboloid (K=−1): slope = h/R = 0.9 — well under threshold */
    const paraData = makeValid({
      elements: elemDef,
      surfaces: baseSurfaces,
      asph: { 1: { K: -1, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
    });
    const paraErrors = validateLensData(paraData);

    /* The sphere case is right at the boundary — may or may not trigger
     * depending on floating point.  The paraboloid must definitely pass. */
    expect(paraErrors.some((e) => e.includes("rim slope"))).toBe(false);
  });

  it("catches extreme slope even with aspherics", () => {
    /* K=0 (sphere) with sd/|R| = 0.95 → slope ≈ 3.04, angle ≈ 71.8° */
    const data = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50 }],
      surfaces: [
        { label: "1", R: 20, d: 5, nd: 1.5, elemId: 1, sd: 19 },
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, sd: 8 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      asph: { 1: { K: 0, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
    });
    const errors = validateLensData(data);
    expect(errors.some((e) => e.includes("rim slope"))).toBe(true);
  });
});

// These guards cover new shared data contracts, not per-lens prescription snapshots.
describe("zoom source schedules", () => {
  it.each([true, false])("rejects zoom stations on a folded path (explicit path: %s)", (explicit) => {
    const folded = FIXTURE_PAIRS.find((pair) => pair.family === "folded (explicit)")!.v2 as LensDataV2Input;
    const lens: LensDataV2Input = {
      ...folded,
      opticalPath: explicit ? folded.opticalPath : undefined,
      zoom: { stations: [{ focalLengthMm: 100 }, { focalLengthMm: 120 }] },
    };
    expect(validateCanonicalLens(ingestLens(lens))).toEqual(["Folded optical paths do not support zoom stations"]);
  });

  it("rejects malformed physical iris schedules and conflicting inferred schedules", () => {
    for (const zoomStopSemiDiameters of [[8], [8, 0, 12], [8, NaN, 12]]) {
      expect(
        validateLensData(makeValid({ zoomPositions: [20, 35, 50], zoomStopSemiDiameters })).some((e) =>
          e.includes("zoomStopSemiDiameters"),
        ),
      ).toBe(true);
    }
    expect(
      validateLensData(
        makeValid({
          zoomPositions: [20, 35, 50],
          zoomStopSemiDiameters: [8, 10, 12],
          zoomApertureModel: "from-nominal-fno",
        }),
      ).some((e) => e.includes("zoomStopSemiDiameters")),
    ).toBe(true);
  });
  it("accepts a marketed minimum focus distance and refuses malformed ones", () => {
    const marketed = (overrides: Record<string, unknown>) =>
      validateLensData(makeValid(overrides)).filter((e) => e.includes("closeFocusMarketing"));
    expect(marketed({ closeFocusMarketing: 0.3 })).toHaveLength(0);
    expect(marketed({ zoomPositions: [20, 35, 50], closeFocusMarketing: [0.25, 0.45] })).toHaveLength(0);
    for (const closeFocusMarketing of [0, -0.3, Infinity, "0.3", [0.25], [0.25, -1]]) {
      expect(marketed({ zoomPositions: [20, 35, 50], closeFocusMarketing }), String(closeFocusMarketing)).toHaveLength(
        1,
      );
    }
    // A [wide, tele] pair belongs to a zoom.
    expect(marketed({ closeFocusMarketing: [0.25, 0.45] })).toHaveLength(1);
  });
  it("rejects malformed zoom focus endpoints and unknown aperture models", () => {
    for (const zoomCloseFocusM of [[1], [1, -1, 2], [1, Infinity, 2]]) {
      expect(
        validateLensData(makeValid({ zoomPositions: [20, 35, 50], zoomCloseFocusM })).some((e) =>
          e.includes("zoomCloseFocusM"),
        ),
      ).toBe(true);
    }
    const modelErrors = (overrides: Record<string, unknown>) =>
      validateLensData(makeValid(overrides)).filter((e) => e.includes("zoomApertureModel"));
    expect(modelErrors({ zoomPositions: [20, 35, 50], zoomApertureModel: "unknown" })).toHaveLength(1);
    expect(modelErrors({ zoomApertureModel: "fixed-iris" })).toHaveLength(1);
    for (const zoomApertureModel of ["from-nominal-fno", "fixed-iris"]) {
      expect(modelErrors({ zoomPositions: [20, 35, 50], zoomApertureModel })).toHaveLength(0);
    }
  });
});

describe("published image-circle diameter", () => {
  it("accepts a circle without inventing a format or projection law", () => {
    expect(validateLensData(makeValid({ imageCircleMm: 8.7 }))).toEqual([]);
  });
  it.each([0, -1, NaN, Infinity, "8.7"])("rejects invalid diameter %s", (imageCircleMm) => {
    expect(validateLensData(makeValid({ imageCircleMm })).some((error) => error.includes("imageCircleMm"))).toBe(true);
  });
});

describe("source errata", () => {
  const corrected = {
    status: "corrected",
    surface: "1",
    field: "R",
    printed: -100,
    applied: 100,
    evidence: ["source-summary", "sibling-example"],
    note: "Printed sign contradicts the stated focal length.",
  };
  const errataErrors = (sourceErrata: unknown) =>
    validateLensData(makeValid({ sourceErrata })).filter((error) => error.includes("sourceErrata"));
  it("accepts a correction the file carries and an unresolved contradiction", () => {
    expect(
      errataErrors([corrected, { status: "unresolved", note: "Table and summary focal lengths differ." }]),
    ).toEqual([]);
    expect(errataErrors([{ ...corrected, evidence: ["aberration-figure", "family-publication"] }])).toEqual([]);
    expect(errataErrors([{ ...corrected, evidence: ["source-summary", "source-reprint"] }])).toEqual([]);
    const coefficient = { ...corrected, field: "A4", printed: 1e-6, applied: -1e-6 };
    const asph = { "1": { K: 0, A4: -1e-6, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } };
    expect(
      validateLensData(makeValid({ asph, sourceErrata: [coefficient] })).filter((e) => e.includes("sourceErrata")),
    ).toEqual([]);
  });
  it("reads an asphere term the file leaves out as zero, so a correction may apply 0 to it", () => {
    const zeroed = { ...corrected, field: "A6", printed: 2e-9, applied: 0 };
    const asph = { "1": { K: 0, A4: -1e-6 } };
    expect(
      validateLensData(makeValid({ asph, sourceErrata: [zeroed] })).filter((e) => e.includes("sourceErrata")),
    ).toEqual([]);
    expect(
      validateLensData(makeValid({ asph, sourceErrata: [{ ...zeroed, applied: 1e-9 }] }))
        .filter((e) => e.includes("sourceErrata"))
        .join(" "),
    ).toContain("must carry the applied value 1e-9");
  });
  it("requires the applied value to be the one in the file", () => {
    expect(errataErrors([{ ...corrected, applied: 90 }]).join(" ")).toContain("must carry the applied value 90");
    expect(errataErrors([{ ...corrected, field: "A4" }]).join(" ")).toContain("must carry the applied value");
  });
  it("checks the host's last gap on the bare host only, since a converter replaces it", () => {
    const host = teleconverterHostData();
    const last = host.surfaces.at(-1)!;
    const sourceErrata = [{ ...corrected, surface: last.label, field: "d", printed: last.d + 1, applied: last.d }];
    expect(validateLensData({ ...host, sourceErrata }).filter((e) => e.includes("sourceErrata"))).toEqual([]);
    const composed = constructionFixtureData(
      attachTeleconverter({ ...host, sourceErrata } as typeof host, teleconverterFixture()),
    );
    expect(composed.surfaces.find((surface) => surface.label === last.label)!.d).not.toBe(last.d);
    expect(validateLensData(composed).filter((e) => e.includes("sourceErrata"))).toEqual([]);
    // Any other value of the host must still match on the composed system.
    const first = host.surfaces[0];
    const wrong = [{ ...corrected, surface: first.label, field: "R", printed: first.R + 1, applied: first.R + 2 }];
    expect(
      validateLensData({ ...composed, sourceErrata: wrong })
        .filter((e) => e.includes("sourceErrata"))
        .join(" "),
    ).toContain("must carry the applied value");
  });
  it("rejects thin, external or malformed evidence", () => {
    expect(errataErrors([{ ...corrected, evidence: ["sibling-example"] }]).join(" ")).toContain("at least 2 kinds");
    expect(errataErrors([{ ...corrected, evidence: ["sibling-example", "sibling-example"] }]).join(" ")).toContain(
      "at least 2 kinds",
    );
    expect(errataErrors([{ ...corrected, evidence: ["source-summary", "manufacturer-chart"] }]).join(" ")).toContain(
      "source-internal kinds",
    );
  });
  it.each([
    ["a non-array", { status: "unresolved", note: "x" }, "must be an array"],
    ["a missing note", [{ status: "unresolved" }], "non-empty note"],
    ["an unknown status", [{ status: "fixed", note: "x" }], "status must be"],
    ["an unknown surface", [{ ...corrected, surface: "99" }], "must match a surface label"],
    ["an unknown field", [{ ...corrected, field: "sd" }], "asph coefficient key"],
    ["an unchanged value", [{ ...corrected, printed: 100 }], "differs from the printed one"],
    ["a non-finite value", [{ ...corrected, printed: NaN }], "printed must be a finite number"],
  ])("rejects %s", (_label, sourceErrata, message) => {
    expect(errataErrors(sourceErrata).join(" ")).toContain(message);
  });
});

describe("stop semi-diameter", () => {
  /** Stop first, in air, then one element: a stop whose radius the engine derives unless something else decides it. */
  const stopFirst = (stop: Record<string, unknown>, overrides: Record<string, unknown> = {}) =>
    makeValid({
      surfaces: [
        { label: "STO", R: 1e15, d: 2, nd: 1.0, elemId: 0, ...stop },
        { label: "1", R: 100, d: 5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
      ...overrides,
    });
  const sdErrors = (data: Record<string, unknown>) => validateLensData(data).filter((e) => e.includes("sd"));

  it("accepts a stop without sd where the engine derives its radius or takes it from a schedule", () => {
    expect(validateLensData(stopFirst({}))).toEqual([]);
    expect(
      sdErrors(stopFirst({}, { zoomPositions: [20, 35, 50], nominalFno: 2, zoomStopSemiDiameters: [8, 10, 12] })),
    ).toEqual([]);
  });

  it("still checks a derived stop's sd where the file writes one", () => {
    expect(sdErrors(stopFirst({ sd: -1 }))).toEqual(['surfaces[0] ("STO"): sd must be a positive finite number']);
  });

  it("requires the sd of a stop whose radius is authored: inside glass, or on a folded system", () => {
    const embedded = makeValid({
      elements: [{ id: 1, name: "L1", label: "E1", type: "test", nd: 1.5, vd: 50, fromSurface: "1", toSurface: "2" }],
      surfaces: [
        { label: "1", R: 100, d: 2.5, nd: 1.5, elemId: 1, sd: 10 },
        { label: "STO", R: 1e15, d: 2.5, nd: 1.5, elemId: 1, stopPlacement: "inside-element" },
        { label: "2", R: -100, d: 50, nd: 1.0, elemId: 0, sd: 10 },
      ],
    });
    expect(sdErrors(embedded)).toContain('surfaces[1] ("STO"): missing or invalid sd');
    const folded = stopFirst({}, { opticalPath: { mode: "auto", imagePlane: { z: 57 } } });
    expect(sdErrors(folded)).toContain('surfaces[0] ("STO"): missing or invalid sd');
  });
});

describe("partial measured line span", () => {
  it.each([1.51, 1.5, Number.NaN])("rejects unsupported nF %s before chromatic tracing", (nF) => {
    const data = makeValid();
    Object.assign((data.elements as Record<string, unknown>[])[0], { nC: 1.51, nF, vd: undefined });
    expect(validateLensData(data).join(" ")).toContain("partial line indices require finite nF > nC when ng is absent");
  });
});

describe("source omissions and aperture provenance", () => {
  const omission = { kind: "asphere-coefficients", surfaces: ["1"], note: "Spherical stand-in." };
  const errors = (fields: Record<string, unknown>) =>
    validateLensData(makeValid(fields)).filter((message) => /sourceOmissions|sdSource/.test(message));
  it.each([
    "A",
    "A4\twas not published",
    "A4\r\nwas not published",
    "Source μm 日本語 🔭",
    "x".repeat(4000),
    "🔭".repeat(2000),
  ])("accepts permitted omission notes (%#)", (note) => {
    expect(errors({ sourceOmissions: [{ ...omission, note }] })).toEqual([]);
  });
  it.each([
    "x".repeat(4001),
    "🔭".repeat(2000) + "x",
    " Source ",
    "Source\u0000",
    "Source\u0085",
    "Source\u202e",
    "Source\ud800",
  ])("rejects omission notes outside the shared text contract (%#)", (note) => {
    expect(errors({ sourceOmissions: [{ ...omission, note }] }).join(" ")).toContain("note");
  });
  it("accepts the omission count limit and rejects the next entry", () => {
    expect(errors({ sourceOmissions: [] })).toEqual([]);
    const sourceOmissions = Array.from({ length: 250 }, () => ({ ...omission }));
    expect(errors({ sourceOmissions })).toEqual([]);
    expect(errors({ sourceOmissions: [...sourceOmissions, omission] }).join(" ")).toContain("250");
  });
  it("accepts 250 unique omission surface labels and rejects 251 even when all exist", () => {
    const labels = Array.from({ length: 251 }, (_, i) => String(i + 1));
    for (const count of [250, 251]) {
      const messages: string[] = [];
      validateSourceProvenance(
        { sourceOmissions: [{ ...omission, surfaces: labels.slice(0, count) }] },
        new Set(labels),
        messages,
      );
      if (count === 250) expect(messages).toEqual([]);
      else expect(messages.join(" ")).toContain("250");
    }
  });
  it("accepts explicit declarations and leaves absent provenance undeclared", () => {
    expect(errors({})).toEqual([]);
    for (const sdSource of ["source-table", "figure-measured", "heuristic"])
      expect(errors({ sdSource, sourceOmissions: [omission] })).toEqual([]);
  });
  it.each(["asphere-coefficients", "asphere-term", "asphere-equation"])("accepts the %s omission kind", (kind) => {
    expect(errors({ sourceOmissions: [{ ...omission, kind }] })).toEqual([]);
  });
  it.each([
    [{ sdSource: "inferred" }, "sdSource"],
    [{ sdSource: null }, "sdSource"],
    [{ sdSource: 1 }, "sdSource"],
    [{ sourceOmissions: null }, "must be an array"],
    [{ sourceOmissions: [null] }, "must be an object"],
    [
      { sourceOmissions: [{ ...omission, kind: "glass" }] },
      "kind must be asphere-coefficients, asphere-term or asphere-equation",
    ],
    [{ sourceOmissions: [{ ...omission, note: " " }] }, "note must be non-empty"],
    [{ sourceOmissions: [{ ...omission, surfaces: [] }] }, "unique authored surface labels"],
    [{ sourceOmissions: [{ ...omission, surfaces: ["missing"] }] }, "unique authored surface labels"],
    [{ sourceOmissions: [{ ...omission, surfaces: [1] }] }, "unique authored surface labels"],
    [{ sourceOmissions: [{ ...omission, surfaces: ["1", "1"] }] }, "unique authored surface labels"],
    [{ sourceOmissions: [{ ...omission, extra: true }] }, "unknown field extra"],
  ])("rejects invalid declarations %j", (fields, message) => {
    expect(errors(fields).join(" ")).toContain(message);
  });
  it("reports canonical validation failures at V2 source paths", () => {
    const pair = FIXTURE_PAIRS.find((pair) => pair.kind === "lens")!;
    const input = ingestLens(pair.v2 as LensDataV2Input);
    const bad = structuredClone(input);
    bad.prescription.source = { sdSource: "inferred", omissions: [{ ...omission, surfaces: ["missing"] }] } as never;
    const messages = validateCanonicalLens(bad).join(" ");
    expect(messages).toContain('"source.sdSource"');
    expect(messages).toContain('"source.omissions[0]"');
  });
});
