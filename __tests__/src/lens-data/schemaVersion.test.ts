import { describe, expect, it } from "vitest";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";
import { lensDataVersion } from "../../../src/optics/lensDataConversion.js";

const CATALOG = import.meta.glob<{ default: object }>("../../../src/lens-data/**/*.{data,teleconverter}.ts", {
  eager: true,
});

describe("catalog schema version", () => {
  it("discovers catalog files", () => {
    expect(Object.keys(CATALOG).length).toBeGreaterThan(0);
  });

  it("records a sensor glass review on every lens and an identity on every rear plate", () => {
    const missing = [];
    for (const [path, file] of Object.entries(CATALOG)) {
      const { sensorStack, rearPlates } = file.default as LensDataV2Input;
      if (path.endsWith(".data.ts") && !sensorStack) missing.push(path);
      if (rearPlates?.some((plate) => !plate.identity)) missing.push(path);
    }
    expect(missing).toEqual([]);
  });

  it.each(Object.entries(CATALOG).sort(([a], [b]) => a.localeCompare(b)))("%s is V2", (_path, file) => {
    expect(lensDataVersion(file.default), "Run npm run organize:lens-data and review the conversion report").toBe(2);
  });
});
