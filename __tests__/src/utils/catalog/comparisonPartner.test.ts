import { describe, expect, it } from "vitest";
import { suggestComparisonPartner } from "../../../../src/utils/catalog/comparisonPartner.js";
import type { LensSummary } from "../../../../src/utils/catalog/lensSummaries.js";

function summary(key: string, fields: Partial<LensSummary>): LensSummary {
  return { key, name: key, visible: true, imageFormat: "135-full-frame", ...fields };
}

const SUMMARIES: Record<string, LensSummary> = Object.fromEntries(
  [
    summary("a-135-f18", { focalLengthMarketing: 135, apertureMarketing: 1.8, patentYear: 2022 }),
    summary("b-50-f18-1978", { focalLengthMarketing: 50, apertureMarketing: 1.8, patentYear: 1978 }),
    summary("c-50-f18-2016", { focalLengthMarketing: 50, apertureMarketing: 1.8, patentYear: 2016 }),
    summary("d-50-f12", { focalLengthMarketing: 50, apertureMarketing: 1.2, patentYear: 2019 }),
    summary("e-50-f18-apsc", { focalLengthMarketing: 50, apertureMarketing: 1.8, imageFormat: "aps-c" }),
    summary("f-24-70", { focalLengthMarketing: [24, 70], apertureMarketing: 2.8 }),
    summary("g-28-75", { focalLengthMarketing: [28, 75], apertureMarketing: 2.8 }),
    summary("h-35", { focalLengthMarketing: 35, apertureMarketing: 2.8 }),
    summary("n-50-f18-2019", { focalLengthMarketing: 50, apertureMarketing: 1.8, patentYear: 2019 }),
    summary("u-undated", {}),
    summary("v-ext-out", {
      focalLengthMarketing: [200, 400],
      opticalConfiguration: { groupKey: "v", label: "OUT", order: 0 },
    }),
    summary("w-ext-in", {
      focalLengthMarketing: [280, 560],
      opticalConfiguration: { groupKey: "v", label: "IN", order: 1 },
    }),
  ].map((entry) => [entry.key, entry]),
);
const KEYS = Object.keys(SUMMARIES);

describe("suggestComparisonPartner", () => {
  const suggest = (key: string, keys: readonly string[] = KEYS) => suggestComparisonPartner(key, keys, SUMMARIES);

  it("prefers the same format, focal length and aperture, then the nearest patent year", () => {
    /* Not the first lens in the catalog, the faster 50, the APS-C 50 or the older twin. */
    expect(suggest("n-50-f18-2019")).toBe("c-50-f18-2016");
    expect(suggest("d-50-f12")).toBe("n-50-f18-2019");
  });

  it("pairs a zoom with the zoom of the nearest range, not with a prime inside it", () => {
    expect(suggest("f-24-70")).toBe("g-28-75");
    /* Another position of the same built-in extender is the same lens. */
    expect(suggest("v-ext-out")).not.toBe("w-ext-in");
  });

  it("falls back to the catalog neighbor without a focal length, and to null without another lens", () => {
    expect(suggest("u-undated")).toBe("v-ext-out");
    expect(suggest("w-ext-in", ["v-ext-out", "w-ext-in"])).toBeNull();
    expect(suggest("h-35", ["h-35"])).toBeNull();
  });
});
