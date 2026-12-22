/**
 * Pupil aberration profile tests.
 *
 * The entrance-pupil (EP) and exit-pupil (XP) describe blocks are the canonical
 * owners of structure/metadata/on-axis/zoom coverage. computeBothPupilAberrationProfiles
 * replicates (rather than delegates to) the two standalone loops, so its coverage
 * rides on the agreement describe below: it proves both.ep / both.xp match the
 * standalone functions field-by-field on a prime and a zoom (wide + tele ends) at
 * a non-default sampleCount. Those behaviors are therefore not re-asserted on the
 * combined pass; only Both-specific behavior (its own sampleCount clamp, its
 * precomputed-geometry shortcut, current-state baselines, folded fixtures) is.
 */
import { createHash } from "node:crypto";
import { describe, it, expect } from "vitest";
import {
  computePupilAberrationProfile,
  computeExitPupilAberrationProfile,
  computeBothPupilAberrationProfiles,
  PUPIL_ABERRATION_SAMPLE_COUNT,
} from "../../../../../src/optics/analysis/pupils/pupilAberration.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "../../constructionFixtures.js";
import { annularFieldReference } from "../../../../../src/optics/field/annularFieldReference.js";
import { computeAnalysisFieldGeometryAtState } from "../../../../../src/optics/state/fieldAdapters.js";
import MinoltaAF100MacroRaw from "../../../../../src/lens-data/minolta/MinoltaAF100mmf28Macro.data.js";
import ReferenceAnnularObscuredMirrorRaw from "../../../../../src/lens-data/reference/ReferenceAnnularObscuredMirror.data.js";
import ReferenceCassegrainBackFocusRaw from "../../../../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.js";
import ReferenceGregorianSecondaryRaw from "../../../../../src/lens-data/reference/ReferenceGregorianSecondary.data.js";
import ReferenceMaksutovCassegrainMeniscusRaw from "../../../../../src/lens-data/reference/ReferenceMaksutovCassegrainMeniscus.data.js";
import ReferenceNewtonianSideFocusRaw from "../../../../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.js";
import SonyFE400Raw from "../../../../../src/lens-data/sony/SonyFE400mmF28GMOSS.data.js";
import { analysisRequestAt, build, sharedNikkorZ70200, sharedSonnar50f15 } from "../../testLensFixtures.js";

import RingBlocker from "../../../../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.js";
import ConcentricMirror from "../../../../../src/lens-data/reference/ReferenceConcentricMirrorCurvedFocus.data.js";
import ManginMirror from "../../../../../src/lens-data/reference/ReferenceManginSecondSurfaceMirror.data.js";
import SphericalPrimary from "../../../../../src/lens-data/reference/ReferenceSphericalPrimaryMirror.data.js";

describe("coaxial folded exit-pupil shift with a clear stop", () => {
  it.each([
    ["ring blocker", RingBlocker, -120, 0],
    ["concentric mirror", ConcentricMirror, 100, 0],
    ["Mangin mirror", ManginMirror, 163, -0.778073117],
    ["spherical primary", SphericalPrimary, Infinity, 0],
  ] as const)("projects the baseline and chief from a common frame for the %s", (_name, raw, baseline, shift) => {
    const request = analysisRequestAt(build(raw), {});
    const combined = computeBothPupilAberrationProfiles(request).xp;
    expect(computeExitPupilAberrationProfile(request)).toEqual(combined);
    expect(combined.samples.length).toBeGreaterThan(1);
    if (baseline === Infinity) {
      expect(combined.paraxialXpZRelLastSurf).toBe(Infinity);
      expect(combined.maxAbsShiftMm).toBe(0);
    } else {
      expect(Math.abs(combined.paraxialXpZRelLastSurf - baseline)).toBeLessThanOrEqual(1e-9 * Math.abs(baseline));
      const edge = combined.samples.at(-1)!;
      expect(Math.abs(edge.xpZRelLastSurf! - (baseline + shift))).toBeLessThanOrEqual(
        1e-9 * Math.abs(baseline + shift),
      );
      expect(edge.xpShiftMm).toBeCloseTo(shift, 7);
      expect(combined.maxAbsShiftMm).toBeCloseTo(Math.abs(shift), 7);
    }
  });
});

type Lens = ReturnType<typeof sharedSonnar50f15>;

describe("pupil aberration profiles — sampleCount handling", () => {
  // Each entry maps a sampleCount argument to the sample arrays the function produced,
  // so one test covers default/custom/clamp behavior for all three entry points
  // (computeBothPupilAberrationProfiles has its own clamp, not covered by agreement).
  const sampleCountCases = [
    [
      "computePupilAberrationProfile",
      (L: Lens, sampleCount?: number) => [
        computePupilAberrationProfile(
          analysisRequestAt(L, { focusT: 0, zoomT: 0, sampling: { pupilAberrationSampleCount: sampleCount } }),
        ).samples,
      ],
    ],
    [
      "computeExitPupilAberrationProfile",
      (L: Lens, sampleCount?: number) => [
        computeExitPupilAberrationProfile(
          analysisRequestAt(L, { focusT: 0, zoomT: 0, sampling: { pupilAberrationSampleCount: sampleCount } }),
        ).samples,
      ],
    ],
    [
      "computeBothPupilAberrationProfiles",
      (L: Lens, sampleCount?: number) => {
        const both = computeBothPupilAberrationProfiles(
          analysisRequestAt(L, { focusT: 0, zoomT: 0, sampling: { pupilAberrationSampleCount: sampleCount } }),
        );
        return [both.ep.samples, both.xp.samples];
      },
    ],
  ] as const;

  it.each(sampleCountCases)("%s defaults, honors custom counts, and clamps to a minimum of 2", (_name, samplesFor) => {
    const L = sharedSonnar50f15();
    for (const samples of samplesFor(L)) expect(samples).toHaveLength(PUPIL_ABERRATION_SAMPLE_COUNT);
    for (const samples of samplesFor(L, 5)) expect(samples).toHaveLength(5);
    for (const samples of samplesFor(L, 17)) expect(samples).toHaveLength(17);
    for (const samples of samplesFor(L, 1)) expect(samples).toHaveLength(2);
    for (const samples of samplesFor(L, 0)) expect(samples).toHaveLength(2);
  });
});

// ─── Entrance Pupil Aberration ────────────────────────────────────────────────

describe("computePupilAberrationProfile — structure", () => {
  it("field samples run monotonically from 0 to 1 (fieldFrac) and 0 to halfFieldDeg (fieldDeg)", () => {
    const L = sharedSonnar50f15();
    const { samples, halfFieldDeg } = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(samples[0].fieldFrac).toBe(0);
    expect(samples[0].fieldDeg).toBe(0);
    expect(samples[samples.length - 1].fieldFrac).toBe(1);
    expect(samples[samples.length - 1].fieldDeg).toBeCloseTo(halfFieldDeg, 10);
    for (let i = 1; i < samples.length; i++) {
      expect(samples[i].fieldFrac).toBeGreaterThan(samples[i - 1].fieldFrac);
      expect(samples[i].fieldDeg).toBeGreaterThan(samples[i - 1].fieldDeg);
    }
  });

  it("all chiefRayCorrection values are finite and positive and all epShiftMm values are finite", () => {
    const L = sharedSonnar50f15();
    const { samples } = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    for (const s of samples) {
      expect(isFinite(s.chiefRayCorrection)).toBe(true);
      expect(s.chiefRayCorrection).toBeGreaterThan(0);
      expect(isFinite(s.epShiftMm)).toBe(true);
    }
  });
});

describe("computePupilAberrationProfile — on-axis sample", () => {
  it("has chiefRayCorrection = 1 (paraxial regime) and epShiftMm = 0", () => {
    const L = sharedSonnar50f15();
    const { samples } = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(samples[0].fieldDeg).toBe(0);
    expect(samples[0].chiefRayCorrection).toBe(1);
    expect(samples[0].epShiftMm).toBe(0);
  });
});

describe("computePupilAberrationProfile — profile metadata", () => {
  it("reports the paraxial EP baseline, a positive half-field, and maxAbsShiftMm = max |epShiftMm|", () => {
    const L = sharedSonnar50f15();
    const profile = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(profile.paraxialEpZRelStop).toBeCloseTo(L.epZRelStop, 10);
    expect(profile.halfFieldDeg).toBeGreaterThan(0);
    const expected = Math.max(...profile.samples.map((s) => Math.abs(s.epShiftMm)));
    expect(profile.maxAbsShiftMm).toBeCloseTo(expected, 10);
    expect(profile.maxAbsShiftMm).toBeGreaterThanOrEqual(0);
  });
});

describe("computePupilAberrationProfile — pre-computed geometry shortcut", () => {
  it("produces the same result when geometry is pre-computed vs derived internally", () => {
    const L = sharedSonnar50f15();
    const geom = computeAnalysisFieldGeometryAtState(0, 0, L);
    const withGeom = computePupilAberrationProfile(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        sampling: { pupilAberrationSampleCount: PUPIL_ABERRATION_SAMPLE_COUNT },
        fieldGeometry: geom,
      }),
    );
    const withoutGeom = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(withGeom.halfFieldDeg).toBeCloseTo(withoutGeom.halfFieldDeg, 10);
    expect(withGeom.paraxialEpZRelStop).toBeCloseTo(withoutGeom.paraxialEpZRelStop, 10);
    expect(withGeom.maxAbsShiftMm).toBeCloseTo(withoutGeom.maxAbsShiftMm!, 10);
    for (let i = 0; i < withGeom.samples.length; i++) {
      expect(withGeom.samples[i].chiefRayCorrection).toBeCloseTo(withoutGeom.samples[i].chiefRayCorrection, 8);
      expect(withGeom.samples[i].epShiftMm).toBeCloseTo(withoutGeom.samples[i].epShiftMm, 8);
    }
  });
});

describe("computePupilAberrationProfile — zoom lens", () => {
  it("returns valid profiles at both zoom ends, with a narrower half-field at the tele end", () => {
    const L = sharedNikkorZ70200();
    const wide = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    const tele = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 1 }));
    for (const profile of [wide, tele]) {
      expect(profile.samples).toHaveLength(PUPIL_ABERRATION_SAMPLE_COUNT);
      expect(profile.halfFieldDeg).toBeGreaterThan(0);
      expect(isFinite(profile.paraxialEpZRelStop)).toBe(true);
    }
    expect(tele.halfFieldDeg).toBeLessThan(wide.halfFieldDeg);
  });

  it("on-axis sample always has correction=1 and shift=0 regardless of zoom", () => {
    const L = sharedNikkorZ70200();
    for (const zoomT of [0, 0.5, 1]) {
      const { samples } = computePupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: zoomT }));
      expect(samples[0].chiefRayCorrection).toBe(1);
      expect(samples[0].epShiftMm).toBe(0);
    }
  });
});

// ─── Exit Pupil Aberration ────────────────────────────────────────────────────

describe("computeExitPupilAberrationProfile — structure", () => {
  it("field samples run monotonically from 0 to 1 (fieldFrac) and 0 to halfFieldDeg (fieldDeg)", () => {
    const L = sharedSonnar50f15();
    const { samples, halfFieldDeg } = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(samples[0].fieldFrac).toBe(0);
    expect(samples[0].fieldDeg).toBe(0);
    expect(samples[samples.length - 1].fieldFrac).toBe(1);
    expect(samples[samples.length - 1].fieldDeg).toBeCloseTo(halfFieldDeg, 10);
    for (let i = 1; i < samples.length; i++) {
      expect(samples[i].fieldFrac).toBeGreaterThan(samples[i - 1].fieldFrac);
      expect(samples[i].fieldDeg).toBeGreaterThan(samples[i - 1].fieldDeg);
    }
  });

  it("all xpZRelLastSurf and xpShiftMm values are finite", () => {
    const L = sharedSonnar50f15();
    const { samples } = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    for (const s of samples) {
      expect(Number.isFinite(s.xpZRelLastSurf)).toBe(true);
      expect(Number.isFinite(s.xpShiftMm)).toBe(true);
    }
  });
});

describe("computeExitPupilAberrationProfile — on-axis sample", () => {
  it("has xpShiftMm = 0 and xpZRelLastSurf equal to the paraxial baseline", () => {
    const L = sharedSonnar50f15();
    const profile = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(profile.samples[0].fieldDeg).toBe(0);
    expect(profile.samples[0].xpShiftMm).toBe(0);
    expect(profile.samples[0].xpZRelLastSurf).toBe(profile.paraxialXpZRelLastSurf);
  });
});

describe("computeExitPupilAberrationProfile — profile metadata", () => {
  it("reports the paraxial XP baseline, a positive half-field, and maxAbsShiftMm = max |xpShiftMm|", () => {
    const L = sharedSonnar50f15();
    const profile = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(profile.paraxialXpZRelLastSurf).toBeCloseTo(L.xpZRelLastSurf, 10);
    expect(profile.halfFieldDeg).toBeGreaterThan(0);
    const expected = Math.max(...profile.samples.map((s) => Math.abs(s.xpShiftMm!)));
    expect(profile.maxAbsShiftMm).toBeCloseTo(expected, 10);
    expect(profile.maxAbsShiftMm).toBeGreaterThanOrEqual(0);
  });
});

describe("computeExitPupilAberrationProfile — pre-computed geometry shortcut", () => {
  it("produces the same result when geometry is pre-computed vs derived internally", () => {
    const L = sharedSonnar50f15();
    const geom = computeAnalysisFieldGeometryAtState(0, 0, L);
    const withGeom = computeExitPupilAberrationProfile(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        sampling: { pupilAberrationSampleCount: PUPIL_ABERRATION_SAMPLE_COUNT },
        fieldGeometry: geom,
      }),
    );
    const withoutGeom = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    expect(withGeom.halfFieldDeg).toBeCloseTo(withoutGeom.halfFieldDeg, 10);
    expect(withGeom.paraxialXpZRelLastSurf).toBeCloseTo(withoutGeom.paraxialXpZRelLastSurf, 10);
    expect(withGeom.maxAbsShiftMm).toBeCloseTo(withoutGeom.maxAbsShiftMm!, 10);
    for (let i = 0; i < withGeom.samples.length; i++) {
      expect(withGeom.samples[i].xpZRelLastSurf).toBeCloseTo(withoutGeom.samples[i].xpZRelLastSurf!, 8);
      expect(withGeom.samples[i].xpShiftMm).toBeCloseTo(withoutGeom.samples[i].xpShiftMm!, 8);
    }
  });
});

describe("computeExitPupilAberrationProfile — zoom lens", () => {
  it("returns valid profiles at both zoom ends", () => {
    const L = sharedNikkorZ70200();
    for (const zoomT of [0, 1]) {
      const profile = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: zoomT }));
      expect(profile.samples).toHaveLength(PUPIL_ABERRATION_SAMPLE_COUNT);
      expect(profile.halfFieldDeg).toBeGreaterThan(0);
      expect(isFinite(profile.paraxialXpZRelLastSurf)).toBe(true);
    }
  });

  it("on-axis sample always has xpShiftMm = 0 regardless of zoom", () => {
    const L = sharedNikkorZ70200();
    for (const zoomT of [0, 0.5, 1]) {
      const { samples } = computeExitPupilAberrationProfile(analysisRequestAt(L, { focusT: 0, zoomT: zoomT }));
      expect(samples[0].xpShiftMm).toBe(0);
    }
  });
});

// ─── Both Profiles ────────────────────────────────────────────────────────────

describe("computeBothPupilAberrationProfiles — agreement with separate functions", () => {
  const agreementCases = [
    ["Sonnar 50mm f/1.5 prime", sharedSonnar50f15, 0],
    ["Nikkor Z 70-200 zoom at the wide end", sharedNikkorZ70200, 0],
    ["Nikkor Z 70-200 zoom at the tele end", sharedNikkorZ70200, 1],
  ] as const;
  const sampleCount = 9; // deliberately non-default (PUPIL_ABERRATION_SAMPLE_COUNT is 17)

  it.each(agreementCases)(
    "matches the standalone EP/XP profiles field-by-field for the %s",
    (_label, makeLens, zoomT) => {
      const L = makeLens();
      const both = computeBothPupilAberrationProfiles(
        analysisRequestAt(L, { focusT: 0, zoomT: zoomT, sampling: { pupilAberrationSampleCount: sampleCount } }),
      );
      const ep = computePupilAberrationProfile(
        analysisRequestAt(L, { focusT: 0, zoomT: zoomT, sampling: { pupilAberrationSampleCount: sampleCount } }),
      );
      const xp = computeExitPupilAberrationProfile(
        analysisRequestAt(L, { focusT: 0, zoomT: zoomT, sampling: { pupilAberrationSampleCount: sampleCount } }),
      );

      // Top-level convenience fields are exact mirrors of the nested profile fields.
      expect(both.halfFieldDeg).toBe(both.ep.halfFieldDeg);
      expect(both.halfFieldDeg).toBe(both.xp.halfFieldDeg);
      expect(both.halfFieldDeg).toBeGreaterThan(0);
      expect(both.maxAbsEpShiftMm).toBe(both.ep.maxAbsShiftMm);
      expect(both.maxAbsXpShiftMm).toBe(both.xp.maxAbsShiftMm);

      // On-axis samples degenerate exactly as in the standalone functions.
      expect(both.ep.samples[0].chiefRayCorrection).toBe(1);
      expect(both.ep.samples[0].epShiftMm).toBe(0);
      expect(both.xp.samples[0].xpShiftMm).toBe(0);

      // EP profile agreement.
      expect(both.ep.samples).toHaveLength(ep.samples.length);
      expect(both.ep.paraxialEpZRelStop).toBeCloseTo(ep.paraxialEpZRelStop, 10);
      expect(both.ep.halfFieldDeg).toBeCloseTo(ep.halfFieldDeg, 10);
      expect(both.ep.maxAbsShiftMm).toBeCloseTo(ep.maxAbsShiftMm, 8);
      for (let i = 0; i < ep.samples.length; i++) {
        expect(both.ep.samples[i].fieldFrac).toBe(ep.samples[i].fieldFrac);
        expect(both.ep.samples[i].fieldDeg).toBeCloseTo(ep.samples[i].fieldDeg, 10);
        expect(both.ep.samples[i].chiefRayCorrection).toBeCloseTo(ep.samples[i].chiefRayCorrection, 8);
        expect(both.ep.samples[i].epShiftMm).toBeCloseTo(ep.samples[i].epShiftMm, 8);
      }

      // XP profile agreement.
      expect(both.xp.samples).toHaveLength(xp.samples.length);
      expect(both.xp.paraxialXpZRelLastSurf).toBeCloseTo(xp.paraxialXpZRelLastSurf, 10);
      expect(both.xp.halfFieldDeg).toBeCloseTo(xp.halfFieldDeg, 10);
      expect(both.xp.maxAbsShiftMm).toBeCloseTo(xp.maxAbsShiftMm!, 8);
      for (let i = 0; i < xp.samples.length; i++) {
        expect(both.xp.samples[i].fieldFrac).toBe(xp.samples[i].fieldFrac);
        expect(both.xp.samples[i].fieldDeg).toBeCloseTo(xp.samples[i].fieldDeg, 10);
        expect(both.xp.samples[i].xpZRelLastSurf).toBeCloseTo(xp.samples[i].xpZRelLastSurf!, 8);
        expect(both.xp.samples[i].xpShiftMm).toBeCloseTo(xp.samples[i].xpShiftMm!, 8);
      }
    },
  );
});

describe("computeBothPupilAberrationProfiles — pre-computed geometry shortcut", () => {
  it("keeps the combined EP/XP profile identical with precomputed geometry", () => {
    const L = sharedSonnar50f15();
    const geom = computeAnalysisFieldGeometryAtState(0.25, 0, L);
    expect(
      computeBothPupilAberrationProfiles(
        analysisRequestAt(L, {
          focusT: 0.25,
          zoomT: 0,
          sampling: { pupilAberrationSampleCount: PUPIL_ABERRATION_SAMPLE_COUNT },
          fieldGeometry: geom,
        }),
      ),
    ).toEqual(computeBothPupilAberrationProfiles(analysisRequestAt(L, { focusT: 0.25, zoomT: 0 })));
  });
});

describe("computeBothPupilAberrationProfiles — current-state pupil baselines", () => {
  it("updates pupil baselines at close focus for a floating-focus macro lens", () => {
    const L = build(MinoltaAF100MacroRaw);
    const infinity = computeBothPupilAberrationProfiles(analysisRequestAt(L, { focusT: 0, zoomT: 0 }));
    const close = computeBothPupilAberrationProfiles(analysisRequestAt(L, { focusT: 1, zoomT: 0 }));

    expect(infinity.ep.paraxialEpZRelStop).toBeCloseTo(L.epZRelStop, 10);
    expect(infinity.xp.paraxialXpZRelLastSurf).toBeCloseTo(L.xpZRelLastSurf, 10);
    expect(close.ep.paraxialEpZRelStop).not.toBeCloseTo(infinity.ep.paraxialEpZRelStop, 3);
    expect(close.xp.paraxialXpZRelLastSurf).not.toBeCloseTo(infinity.xp.paraxialXpZRelLastSurf, 3);
  });
});

describe("computeBothPupilAberrationProfiles — folded fixtures", () => {
  const foldedFixtures = [
    ["annular obscured mirror", ReferenceAnnularObscuredMirrorRaw, []],
    ["cassegrain back focus", ReferenceCassegrainBackFocusRaw, [1, 2, 3, 4]],
    ["gregorian secondary", ReferenceGregorianSecondaryRaw, [2, 3, 4]],
    ["maksutov cassegrain meniscus", ReferenceMaksutovCassegrainMeniscusRaw, [2, 3, 4]],
    ["newtonian side focus", ReferenceNewtonianSideFocusRaw, []],
  ] as const;

  it.each(foldedFixtures)("reports measured or explicitly missing pupil shifts for %s", (_label, raw, missing) => {
    const L = build(raw);
    expect(L.isFoldedOptics).toBe(true);

    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const request = analysisRequestAt(L, { fieldGeometry: geometry, sampling: { pupilAberrationSampleCount: 5 } });
    const profiles = computeBothPupilAberrationProfiles(request);

    expect(profiles.ep.samples).toHaveLength(5);
    expect(profiles.xp.samples.map((sample) => sample.fieldFrac)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(profiles.xp.samples.flatMap((sample, i) => (sample.xpShiftMm === null ? [i] : []))).toEqual(missing);
    expect(profiles.halfFieldDeg).toBeGreaterThan(0);
    expect(Number.isFinite(profiles.maxAbsEpShiftMm)).toBe(true);

    for (const sample of profiles.ep.samples) {
      expect(Number.isFinite(sample.fieldDeg)).toBe(true);
      expect(Number.isFinite(sample.chiefRayCorrection)).toBe(true);
      expect(Number.isFinite(sample.epShiftMm)).toBe(true);
    }
    const measuredShifts: number[] = [];
    for (const sample of profiles.xp.samples) {
      expect(Number.isFinite(sample.fieldDeg)).toBe(true);
      if (sample.xpShiftMm !== null) {
        expect(Number.isFinite(sample.xpShiftMm)).toBe(true);
        measuredShifts.push(Math.abs(sample.xpShiftMm));
      } else {
        const reference = annularFieldReference(request.preparedGeometry, { fieldAngleDeg: sample.fieldDeg, geometry });
        expect(sample.reason).toBe(reference?.whole ? "annular-pupil-undefined" : "incomplete-annulus-pair");
        expect(sample.xpZRelLastSurf).toBeNull();
      }
    }
    expect(profiles.maxAbsXpShiftMm).toBe(measuredShifts.length ? Math.max(...measuredShifts) : null);
  });

  it("reports the returning beam's negative exit-pupil shift at quarter field", () => {
    const L = build(ReferenceAnnularObscuredMirrorRaw);
    const request = analysisRequestAt(L, { sampling: { pupilAberrationSampleCount: 5 } });
    const { samples } = computeBothPupilAberrationProfiles(request).xp;

    expect(samples[1].fieldFrac).toBe(0.25);
    // Independent meridional trace in review1, signed along the final leg.
    expect(samples[1].xpShiftMm).toBeCloseTo(-217.555737, 6);
  });
});

describe("production reflex exit pupils", () => {
  // SHA-256 covers every whole sample (field, position and shift) on the default 17-point grid.
  // Captured before changing the profile so the whole-sample values must match byte for byte.
  const baseline = [
    [
      "nikon-reflex-nikkor-1000mm-f11",
      [],
      "50454570605e5814133d35f1889140ca8118c3641dc7466d03673db7ad5f0677",
      4.276447922232904,
    ],
    [
      "nikon-reflex-nikkor-c-500mm-f8",
      [0.9375, 1],
      "ced565bddfd05c24125c6fb2de1d35eade2726cff43a6c02544094fb64166fbe",
      0.08249011506538295,
    ],
    [
      "nikon-reflex-nikkor-500mm-f8-new",
      [],
      "e1ab508778c3b9ca7cba92cbc51e4a6d0494ec4a9fbf56246d745563f8782255",
      1.6572859188255933,
    ],
    [
      "minolta-af-reflex-500mm-f8",
      [0.6875, 0.75, 0.8125, 0.875, 0.9375, 1],
      "9414d2365e8ab8d21389e2fb9bf54dc0d736a7520677f276742367758893ab7c",
      0.3246644268700436,
    ],
    [
      "minolta-250mm-f56-rf",
      [0.75, 0.8125, 0.875, 0.9375, 1],
      "dcf500898aae92ce464679ccb1bd708c4378a34858eac1b154e74cf6bd8e5a41",
      0.10397828093391581,
    ],
    [
      "carl-zeiss-mirotar-500f45",
      [1],
      "b824ef31d8f4dc7d197d6fd201db125900cf240c4ae7354ece8287611dba382a",
      0.7740449742012174,
    ],
    ["vivitar-s1-450-f45", [], "90168d028dac96abc56a1d49a859a77d129ff2287df153c02644cd2ae5337c17", 0.4831977112346806],
  ] as const;

  it.each(baseline)("keeps only whole annulus-pair samples for %s", (key, missing, wholeDigest, oldMax) => {
    const L = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const request = analysisRequestAt(L, { fieldGeometry: geometry });
    const profiles = computeBothPupilAberrationProfiles(request);
    const whole = [];
    const lostFields = [];
    for (const sample of profiles.xp.samples) {
      const reference = annularFieldReference(request.preparedGeometry, { fieldAngleDeg: sample.fieldDeg, geometry });
      if (reference?.whole) {
        whole.push(sample);
      } else {
        lostFields.push(sample.fieldFrac);
        expect.soft(sample).toMatchObject({
          xpShiftMm: null,
          xpZRelLastSurf: null,
          reason: "incomplete-annulus-pair",
        });
      }
    }
    expect(lostFields).toEqual(missing);
    expect(createHash("sha256").update(JSON.stringify(whole)).digest("hex")).toBe(wholeDigest);
    const max = Math.max(...whole.map((s) => Math.abs(s.xpShiftMm!)));
    expect(max).toBe(oldMax);
    expect(profiles.xp.maxAbsShiftMm).toBe(max);
    expect(profiles.maxAbsXpShiftMm).toBe(max);
    expect(computeExitPupilAberrationProfile(request)).toStrictEqual(profiles.xp);
  });
});

describe("computeBothPupilAberrationProfiles — below one degree", () => {
  // Fields 0°, 0.01°, …, 1.01° on a 400 mm telephoto, whose real entrance pupil moves 1.3 mm by 1°.
  const L = build(SonyFE400Raw);
  const geometry = { ...computeAnalysisFieldGeometryAtState(0, 0, L), halfFieldDeg: 1.01 };
  const { ep, xp } = computeBothPupilAberrationProfiles(
    analysisRequestAt(L, { fieldGeometry: geometry, sampling: { pupilAberrationSampleCount: 102 } }),
  );
  const at = (deg: number) => Math.round(deg / 0.01);

  it("solves a real chief ray at every field off the axis", () => {
    for (const sample of ep.samples.slice(1, at(1))) {
      expect(sample.chiefRayCorrection).not.toBe(1);
      expect(sample.epShiftMm).not.toBe(0);
    }
  });

  it("is continuous through one degree", () => {
    // Pupil shifts grow as the square of the field near the axis.
    const square = (0.99 / 1.01) ** 2;
    expect(ep.samples[at(0.99)].epShiftMm / ep.samples[at(1.01)].epShiftMm).toBeCloseTo(square, 3);
    expect(xp.samples[at(0.99)].xpShiftMm! / xp.samples[at(1.01)].xpShiftMm!).toBeCloseTo(square, 2);
  });

  it("tends to the paraxial pupils without noise as the field goes to zero", () => {
    for (let i = 2; i < ep.samples.length; i++) {
      expect(ep.samples[i].epShiftMm).toBeGreaterThan(ep.samples[i - 1].epShiftMm);
      expect(Math.abs(xp.samples[i].xpShiftMm!)).toBeGreaterThan(Math.abs(xp.samples[i - 1].xpShiftMm!));
    }
    expect(Math.abs(ep.samples[1].epShiftMm)).toBeLessThan(1e-3);
    expect(Math.abs(xp.samples[1].xpShiftMm!)).toBeLessThan(1e-4);
  });
});
