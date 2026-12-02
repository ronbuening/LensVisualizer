import { describe, it, expect } from "vitest";
import ts from "typescript";
import { parseUntrustedDraft } from "../../../src/lensBuilder/untrusted.js";
import {
  createTemplate,
  cloneDraft,
  copyCatalogInput,
  setDraftFocusKind,
  validateDraft,
} from "../../../src/lensBuilder/draft.js";
import { ingestLens } from "../../../src/optics/buildLens.js";
import { finiteFocusLensFile } from "../optics/testLensFixtures.js";
import { exportDataTs, exportJson, importJson, draftFilename } from "../../../src/lensBuilder/serialize.js";
import { commonGlasses, findGlass, searchGlass, nearestGlass } from "../../../src/lensBuilder/glassSearch.js";
import { ALL_CATALOG_KEYS, authoredInputForKey } from "../../../src/utils/catalog/lensCatalog.js";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";

const authored = ALL_CATALOG_KEYS.map((k) => authoredInputForKey(k)!);
const catalog = authored.filter((d) => parseUntrustedDraft(d).ok);
const inputs = [
  catalog.find((d) => !d.zoom && !d.opticalPath)!,
  catalog.find((d) => d.zoom && d.gaps && d.surfaces.some((s) => s.asphere))!,
  catalog.find((d) => d.rearPlates?.length)!,
  authored.find((d) => d.source?.sdSource && d.source.omissions?.some((o) => o.kind === "asphere-coefficients"))!,
  authored.find((d) => d.source?.sdSource && d.source.omissions?.some((o) => o.kind === "asphere-term"))!,
];
const extensionInput = createTemplate();
extensionInput.surfaces[0].rimExtensionSd = extensionInput.surfaces[0].sd! + 2;
const sourceInput = createTemplate();
sourceInput.source = {
  issuer: "Synthetic source issuer",
  sdSource: "figure-measured",
  omissions: [{ note: "Unpublished coefficients; modeled as a sphere", surfaces: ["1"], kind: "asphere-coefficients" }],
  errata: [{ status: "unresolved", note: "Synthetic source inconsistency" }],
};
const literatureInput = createTemplate();
// A literature reconstruction describes no product, so it carries no image format.
delete literatureInput.catalog?.imageFormat;
literatureInput.source = {
  sdSource: "heuristic",
  literature: {
    locator: "p. 1, Fig. 1",
    year: 1899,
    title: "Synthetic treatise",
    authors: ["Synthetic Author"],
    url: "https://example.org/treatise.pdf#page=1",
  },
};

describe("lens builder authored model", () => {
  it("keeps the infinity spacing when switching through Fixed from the far end", () => {
    const input = createTemplate();
    const [far] = input.gaps!["6"].values[0];
    const fixed = setDraftFocusKind(input, "fixed");
    expect(fixed.gaps!["6"].values).toEqual([[far]]);
    expect(() => ingestLens(fixed)).not.toThrow();
    const reopened = setDraftFocusKind(fixed, "infinity");
    expect(reopened.gaps!["6"].values).toEqual([[far, far]]);
    expect(validateDraft(reopened).ok).toBe(true);
  });

  it("keeps the selected end and its distance when fixing a finite range", () => {
    const input = finiteFocusLensFile();
    const far = setDraftFocusKind(input, "fixed");
    expect(far.focus.closeFocusM).toBe(0.6);
    expect(far.gaps!["2"].values).toEqual([[52.5]]);
    expect(validateDraft(far).ok).toBe(true);
    const close = setDraftFocusKind(input, "fixed", 1);
    expect(close.focus.closeFocusM).toBe(0.3);
    expect(close.gaps!["2"].values).toEqual([[60]]);
    expect(validateDraft(close).ok).toBe(true);
    const reopened = setDraftFocusKind(far, "finite");
    expect(reopened.gaps!["2"].values).toEqual([[52.5, 52.5]]);
    expect(() => ingestLens(reopened)).not.toThrow();
  });

  it("reopens static back focus for editing and returns to the retained fixed geometry", () => {
    const input = finiteFocusLensFile();
    input.focus = { closeFocusM: 0.3, range: { kind: "fixed" } };
    delete input.gaps;
    input.surfaces.at(-1)!.d = 60;
    const reopened = setDraftFocusKind(input, "infinity");
    expect(() => ingestLens(reopened)).not.toThrow();
    expect(reopened.gaps!["2"].values).toEqual([[60, 60]]);
    expect(reopened.surfaces.at(-1)!.d).toBeUndefined();
    const fixed = setDraftFocusKind(reopened, "fixed");
    expect(validateDraft(fixed).ok).toBe(true);
    expect(fixed).toEqual(input);
  });

  it("builds the teaching template with exactly one stop and real glasses", () => {
    const result = validateDraft(createTemplate());
    expect(result.ok ? [] : result.issues).toEqual([]);
    expect(createTemplate().surfaces.filter((s) => s.label === "STO")).toHaveLength(1);
    expect(searchGlass("N-BK7")[0].name).toBe("N-BK7");
  });

  it("clones catalog inputs independently, retaining all authored details", () => {
    expect(authoredInputForKey("toString")).toBeUndefined();
    expect(authoredInputForKey("not-a-catalog-lens")).toBeUndefined();
    for (const input of inputs) {
      const copy = copyCatalogInput(input);
      expect(copy).toEqual({ ...input, key: `${input.key}-copy`, name: `${input.name} (copy)`, visible: false });
      copy.surfaces[0].R = 123;
      expect(input.surfaces[0].R).not.toBe(123);
      if (copy.source?.omissions) {
        copy.source.omissions[0].surfaces.push("STO");
        expect(input.source!.omissions![0].surfaces).not.toContain("STO");
      }
      const another = authoredInputForKey(input.key)!;
      expect(another).toEqual(input);
      expect(another.surfaces).not.toBe(input.surfaces);
    }
  });

  it("reports invalid geometry against the authored surface path", () => {
    const bad = cloneDraft(createTemplate());
    bad.surfaces[0].d = -1;
    const result = validateDraft(bad);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues.join(" ")).toMatch(/surfaces/);
  });
});

describe("builder transport", () => {
  it.each([...inputs, extensionInput, sourceInput, literatureInput])(
    "round-trips authored data ($key) through a complete TS file",
    (input) => {
      const source = exportDataTs(input);
      expect(source).toMatch(/^import type \{ LensDataV2Input \} from "\.\.\/types\/lensDataV2.js";/);
      expect(source).toContain("LENS DATA —");
      expect(source).toContain("const LENS_DATA = {");
      expect(source).toMatch(/} satisfies LensDataV2Input;\n\nexport default LENS_DATA;\n$/);
      const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
      const exports: { default?: LensDataV2Input } = {};
      new Function("exports", compiled)(exports);
      expect(exports.default).toEqual(input);
      expect(importJson(exportJson(input))).toEqual(input);
      if (input === sourceInput) {
        expect(Object.keys(exports.default!.source!)).toEqual(["errata", "omissions", "sdSource", "issuer"]);
        expect(Object.keys(exports.default!.source!.omissions![0])).toEqual(["kind", "surfaces", "note"]);
      }
      if (input === literatureInput) {
        expect(Object.keys(exports.default!.source!)).toEqual(["sdSource", "literature"]);
        expect(Object.keys(exports.default!.source!.literature!)).toEqual([
          "authors",
          "title",
          "year",
          "locator",
          "url",
        ]);
      }
    },
  );

  it("rejects malformed and invalid JSON with readable errors", () => {
    expect(() => importJson("{")).toThrow(/Invalid JSON/);
    expect(() => importJson("null")).toThrow(/schema: 2/);
    expect(() => importJson('{"schema":2}')).toThrow();
    const draft = createTemplate();
    draft.surfaces[0].R = 0;
    expect(() => importJson(exportJson(draft))).toThrow(/surfaces/);
    expect(draftFilename(createTemplate())).toBe("my-triplet.data.ts");
  });

  it("searches glass names and nearest coordinates, with vendors", () => {
    expect(searchGlass("n-bk7")[0]).toMatchObject({ name: "N-BK7", vendor: "Schott" });
    const [nearest] = nearestGlass(1.5168, 64.17);
    expect(nearest.nd).toBeCloseTo(1.5168, 4);
    expect(nearest.vd).toBeCloseTo(64.17, 1);
    expect(searchGlass("does-not-exist")).toEqual([]);
    expect(nearestGlass(NaN, 50)).toEqual([]);
    const common = commonGlasses();
    expect(common.length).toBeGreaterThan(4);
    expect(common.length).toBeLessThanOrEqual(8);
    expect(common.map((g) => g.name)).toContain("N-BK7");
    expect(findGlass("n-bk7", 1.5168)).toMatchObject({ name: "N-BK7", vendor: "Schott" });
    expect(findGlass("N-F2", 1.62004)).toMatchObject({ name: "F2", vendor: "Schott" });
    expect(findGlass("not-a-glass")).toBeUndefined();
  });
});
