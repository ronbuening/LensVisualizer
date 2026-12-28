import { describe, expect, it } from "vitest";
import {
  mtfErrorText,
  mtfLimitationText,
  mtfNoteText,
  mtfNotesText,
} from "../../../../../../src/components/display/analysis/mtf/mtfNoteText.js";
import { createLists } from "../../../../../../src/i18n/lists.js";
import { en } from "../../../../../../src/i18n/messages/en/index.js";
import { ja } from "../../../../../../src/i18n/messages/ja/index.js";
import { createMsg } from "../../../../../../src/i18n/msg.js";
import type { Words } from "../../../../../../src/i18n/viewerMsg.js";
import type { MtfDataLimitation, MtfNote } from "../../../../../../src/types/mtf.js";

const JAPANESE: Words = { msg: createMsg("ja", en, ja), ...createLists("ja") };

describe("MTF note text", () => {
  it.each<[MtfNote, string]>([
    [
      { code: "dispersion-estimated", glasses: 4, partialLine: 1, references: ["d", "e"] },
      "Dispersion of 4 glasses is estimated from nd and νd / ne and νe (3 glasses) and measured red/blue indices with an estimated g index (one glass).",
    ],
    [
      { code: "glasses-estimated", glasses: 3, partialLine: 2, references: ["d"] },
      "One glass has only nd and νd; its dispersion is estimated from normal-line partial dispersions. 2 glasses have measured red/blue indices with an estimated g index. Primary color stays exact but secondary spectrum is approximate.",
    ],
    [
      {
        code: "aim-failed",
        cells: 16,
        wavelengthNm: 587.5618,
        samples: { "aim-not-converged": 200, "trace-failed": 6 },
        chief: "stop-unreachable",
      },
      "No sample of the 16-cell stop lattice could be aimed at 587.6 nm (aim did not converge: 200, trace failed: 6). The stop-centre chief is unaimed too (stop unreachable).",
    ],
    [
      { code: "unresolved-samples", samples: 5, inBeam: 3, fluxFraction: 0.002, errorBound: 0.004, folded: false },
      "5 pupil samples could not be aimed or traced: 3 beside the transmitted beam carry 0.20% of flux and are omitted; MTF error ≤ 0.004. 2 touch no transmitted cell and are not counted.",
    ],
    [
      { code: "unresolved-samples", samples: 1, inBeam: 1, fluxFraction: 0.002, errorBound: 0.004, folded: true },
      "1 pupil sample could not be aimed or traced: 1 beside the transmitted beam carries 0.20% of flux and is omitted; MTF error from omitted flux ≤ 0.004.",
    ],
    [
      { code: "unresolved-samples", samples: 4, inBeam: 0, fluxFraction: 0, errorBound: null, folded: false },
      "4 pupil samples could not be aimed or traced: 4 touch no transmitted cell and are not counted.",
    ],
    [
      {
        code: "no-finer-curve",
        gridSize: 16,
        failedSize: 32,
        failure: [
          { code: "too-much-unresolved", inBeam: 6, fluxFraction: 0.0123 },
          { code: "samples-off-beam", samples: 2 },
        ],
      },
      "No grid finer than 16 cells gave a curve; at 32 cells: 6 pupil samples beside the transmitted beam could not be aimed or traced and carry 1.2% of its flux, too much for an MTF estimate. 2 more touch no transmitted cell.",
    ],
  ])("words $code with its values", (note, text) => {
    expect(mtfNoteText(note)).toBe(text);
  });

  it("words the same facts in another language, without spaces between Japanese sentences", () => {
    const notes: MtfNote[] = [{ code: "too-little-pupil" }, { code: "off-path", samples: 1200 }];
    expect(mtfNotesText(notes)).toBe(
      "Too little pupil remains to estimate MTF. 1200 off-path pupil samples were excluded from the transmitted beam.",
    );
    expect(mtfNotesText(notes, JAPANESE)).toBe(
      "残る瞳が小さすぎるため、MTFを推定できません。光路外の瞳の1200点を、通過する光束から除きました。",
    );
  });

  it("words known errors and passes unexpected ones through", () => {
    expect(mtfErrorText("held-plane-outside-legs")).toBe(
      "Held MTF image plane is outside the final physical ray legs.",
    );
    expect(mtfErrorText("TypeError: x is not a function")).toBe("TypeError: x is not a function");
  });
});

describe("MTF data limitation text", () => {
  const dispersion = {
    kind: "estimated-dispersion",
    blocking: true,
    spectrum: "photopic",
    lensElements: ["L1"],
    converterElements: [],
    converterMounted: false,
    partialLine: 0,
    glasses: 9,
    references: ["d"],
  } as const satisfies MtfDataLimitation;
  const omission = { surfaces: ["1", "2"], note: "See the audit." };

  it.each<[string, MtfDataLimitation, string]>([
    [
      "one glass",
      dispersion,
      "1 of 9 glasses (L1) is known only by nd and νd, so its dispersion is estimated. Primary color stays exact; secondary spectrum in these photopic curves is approximate.",
    ],
    [
      "a long list of glasses",
      { ...dispersion, spectrum: "cdf", lensElements: ["L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8"] },
      "8 of 9 glasses (L1, L2, L3, L4, L5, L6 and 2 more) are known only by nd and νd, so their dispersion is estimated. Primary color stays exact; secondary spectrum in these C/d/F curves is approximate.",
    ],
    [
      "every glass, at one wavelength",
      { ...dispersion, spectrum: "single", glasses: 1 },
      "Every glass is known only by nd and νd, so all dispersion is estimated. The refractive indices at the selected wavelength are estimated.",
    ],
    [
      "glasses of a lens and its converter, some with measured lines",
      {
        ...dispersion,
        lensElements: ["L1", "L2"],
        converterElements: ["TL1"],
        converterMounted: true,
        partialLine: 1,
      },
      "1 of 9 glasses has measured red/blue indices but no measured g index; g is estimated. Another 2 glasses are known only by nd and νd, so their dispersion is estimated. Estimated: L1, L2 in the lens; TL1 in the converter. Primary color stays exact; secondary spectrum in these photopic curves is approximate.",
    ],
    [
      "a field that ends just short of the corner",
      {
        kind: "short-field",
        blocking: true,
        edgeHeightMm: 21.596,
        referenceHeightMm: 21.6,
        uncharted: 1,
        fields: 11,
        annular: false,
      },
      "The modeled clear apertures end the field at 21.596 mm, short of the 21.600 mm format corner. 1 of 11 field positions lies beyond it and is not charted.",
    ],
    [
      "omissions, with the stand-in named last",
      {
        kind: "incomplete-prescription",
        blocking: true,
        omissions: [
          { kind: "asphere-term", ...omission },
          { kind: "asphere-coefficients", surfaces: ["3"], note: "A sphere is traced." },
        ],
      },
      "The source leaves individual aspheric terms blank for surfaces 1, 2: See the audit. These curves rest on taking those terms as zero. The source omits aspheric coefficients for surface 3: A sphere is traced. These curves describe the modeled stand-in, not the lens itself.",
    ],
    [
      "a printed plane, at a sweep's station",
      {
        kind: "source-erratum",
        blocking: false,
        station: "50 mm",
        errata: [
          {
            status: "corrected",
            surface: "1",
            field: "R",
            printed: 1e15,
            applied: 20.5,
            evidence: ["source-summary", "sibling-example"],
            note: "",
          },
        ],
      },
      "50 mm: A printed value (surface 1, R) contradicts the source's own data and is corrected here: the source prints a plane (infinite radius), this prescription uses 20.5.",
    ],
  ])("words %s", (_, limitation, text) => {
    expect(mtfLimitationText(limitation)).toBe(text);
  });
});
