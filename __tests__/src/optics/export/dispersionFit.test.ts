import { describe, expect, it } from "vitest";
import { fitSchott, schottIndex } from "../../../../src/optics/export/dispersionFit.js";
import { evaluateSellmeier, resolveGlass } from "../../../../src/optics/glassCatalog.js";

const LINES_NM = [435.8343, 479.9914, 486.1327, 546.074, 587.5618, 589.2938, 643.8469, 656.2725];

describe("Schott fit", () => {
  it("evaluates the published formula with wavelengths in micrometres", () => {
    /* HOYA FC5 as its own catalog prints it, nd 1.48749. */
    const fc5 = [2.1894054, -9.9044908e-3, 8.640337e-3, 2.2263067e-4, -1.2291942e-5, 5.9386349e-7] as const;
    expect(schottIndex(fc5, 587.5618)).toBeCloseTo(1.48749, 5);
  });

  it("follows a catalog glass moved to another index, and holds the reference line exactly", () => {
    for (const name of ["N-BK7", "S-TIH53", "S-FPL53"]) {
      const glass = resolveGlass(name);
      if (!glass) throw new Error(`${name} is not in the catalog`);
      const indexAt = (nm: number) => evaluateSellmeier(glass, nm) + 0.0012;
      for (const referenceNm of [587.5618, 546.074]) {
        const fit = fitSchott(indexAt, referenceNm);
        expect(Math.abs(schottIndex(fit, referenceNm) - indexAt(referenceNm))).toBeLessThan(1e-14);
        for (const nm of LINES_NM) expect(Math.abs(schottIndex(fit, nm) - indexAt(nm))).toBeLessThan(5e-7);
      }
    }
  });

  it("keeps a glass without dispersion constant", () => {
    const fit = fitSchott(() => 1.5, 587.5618);
    expect(fit).toEqual([2.25, 0, 0, 0, 0, 0]);
  });
});
