import * as annularReference from "../../../../../src/optics/field/annularFieldReference.js";
import { analysisSectionAvailability } from "../../../../../src/optics/analysis.js";
import { computeFieldGeometry } from "../../../../../src/optics/field/geometry.js";
import {
  annularReferenceImageHeight,
  computeAnalysisFieldGeometry,
  invertChiefRayImageHeights,
} from "../../../../../src/optics/field/imageHeight.js";
import { LENS_CATALOG } from "../../../../../src/utils/catalog/lensCatalog.js";
import {
  buildFixtureLens,
  CATALOG_CONSTRUCTION_FIXTURES,
  obstructedConcentricMirror,
} from "../../constructionFixtures.js";
import { createAnalysisRequest } from "../../../../../src/optics/analysis/request.js";
import { prepareRuntimeState } from "../../../../../src/optics/state/runtimeAdapters.js";
import { stateWithZ } from "../../../../../src/optics/state/preparedGeometry.js";
import { describe, it, expect, vi } from "vitest";
import * as rayAdapters from "../../../../../src/optics/trace/rayAdapters.js";
import Canon14Raw from "../../../../../src/lens-data/canon/CanonEF14mmf28L.data.js";
import ApoLantharRaw from "../../../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";
import {
  computeDistortionCurve,
  computeDistortionFieldGrid,
} from "../../../../../src/optics/analysis/distortion/distortion.js";
import {
  computeAnalysisFieldGeometryAtState,
  chiefRayImageHeightAccurateForRuntimeLens as chiefRayImageHeightAccurate,
  paraxialObjectVergenceForRuntimeLens as paraxialObjectVergence,
  solveChiefRayForRuntimeLens as solveChiefRay,
  traceParaxialRayForRuntimeLens as traceParaxialRay,
} from "../../../../../src/optics/state/fieldAdapters.js";
import {
  doLayoutForRuntimeLens as doLayout,
  thickOrZero as thick,
} from "../../../../../src/optics/state/runtimeAdapters.js";
import { eflAtFocus } from "../../../../../src/optics/first-order/focusBreathing.js";
import { stopSemiDiameterForFNumber } from "../../../../../src/optics/optics.js";
import { skewImagePlaneIntercept, traceSkewRay } from "../../../../../src/optics/trace/rayAdapters.js";
import SigmaMacro180Raw from "../../../../../src/lens-data/sigma/SigmaAPOMacro180mmf28.data.js";
import Nikon13Raw from "../../../../../src/lens-data/nikon/NikonRUWAFNikkor13mmf28.data.js";
import NikonZ135Raw from "../../../../../src/lens-data/nikon/NikonZ135f18.data.js";
import NikonZ100400Raw from "../../../../../src/lens-data/nikon/NikonNikkorZ100400f4556.data.js";
import NikonFisheye6mmf28Raw from "../../../../../src/lens-data/nikon/NikonFisheyeNikkor6mmf28.data.js";
import MinoltaAF100MacroRaw from "../../../../../src/lens-data/minolta/MinoltaAF100mmf28Macro.data.js";
import {
  analysisRequestForLens,
  apertureAt,
  build,
  buildRecedingPupilFocusLens,
  buildVariableStopGapLens,
  sharedApoLanthar50f2,
  sharedNikkorZ70200,
  sharedSonnar50f15,
} from "../../testLensFixtures.js";
import type { RuntimeLens } from "../../../../../src/types/optics.js";

describe("computeDistortionCurve", () => {
  it.each([0, 1])("drops failed samples and reports the Nikon 13 mm corner unavailable at focus %s", (focusT) => {
    const L = build(Nikon13Raw);
    const { z } = doLayout(focusT, 0, L);
    const result = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, 0, 0), z),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(result.corner.status).toBe("unreachable");
    expect(result.cornerImageHeight).toBe(21.65);
    expect(result.samples.length).toBeGreaterThan(1);
    expect(result.samples.length).toBe(18);
    for (const sample of result.samples) {
      expect(
        Math.abs(chiefRayImageHeightAccurate(sample.fieldAngleDeg, z, focusT, 0, L) - sample.realHeight),
      ).toBeLessThan(1e-4);
    }
  });

  function curveAcrossJump() {
    const L = buildVariableStopGapLens([1, 1], "test-distortion-jump", undefined, { imageCircleMm: 60 });
    const { z } = doLayout(0, 0, L);
    const geometry = { ...computeAnalysisFieldGeometryAtState(0, 0, L), halfFieldDeg: 20 };
    const prepare = rayAdapters.prepareRayTraceForState;
    const prepared = vi.spyOn(rayAdapters, "prepareRayTraceForState").mockImplementation((...args) => {
      const adapter = prepare(...args);
      return {
        ...adapter,
        ray(y, u) {
          const result = adapter.ray(y, u);
          const angle = (Math.atan(-u) * 180) / Math.PI;
          return { ...result, y: -angle - (angle >= 12 ? 10 : 0), u: 0 };
        },
      };
    });
    try {
      return computeDistortionCurve(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), z),
          dynamicEFL: L.EFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: L.stopPhysSD,
          fieldGeometry: geometry,
          sampling: { distortionCurveSampleCount: 4 },
        }),
      );
    } finally {
      prepared.mockRestore();
    }
  }

  it("keeps a valid corner available after an earlier height jump", () => {
    const result = curveAcrossJump();
    expect(result.corner.status).toBe("reached");
    expect(result.samples.at(-1)!.imageHeight).toBeCloseTo(-30, 10);
    expect(result.samples.at(-1)!.normalizedImageHeight).toBe(1);
  });

  it("drops an invalid middle sample and retains valid samples on both sides", () => {
    const result = curveAcrossJump();
    expect(result.samples.map((sample) => Math.round(sample.imageHeight))).toEqual([0, -10, -30]);
    expect(result.samples.map((sample) => sample.normalizedImageHeight)).toEqual([0, 1 / 3, 1]);
  });

  // Hold forward residuals so solver changes are checked against physical target accuracy.
  // The baseline counts include table construction and final distortion-reference rays.
  it.each([
    { data: ApoLantharRaw, baselineCount: 242 },
    { data: Canon14Raw, baselineCount: 272 },
  ])("validates every sample with fewer rays than bisection for $data.key", ({ data, baselineCount }) => {
    const L = build(data);
    const { z } = doLayout(0, 0, L);
    let boundScalarCount = 0;
    let boundVectorCount = 0;
    const prepare = rayAdapters.prepareRayTraceForState;
    const prepared = vi.spyOn(rayAdapters, "prepareRayTraceForState").mockImplementation((...args) => {
      const adapter = prepare(...args);
      return {
        ...adapter,
        ray(y, u) {
          boundScalarCount++;
          return adapter.ray(y, u);
        },
        vector(input) {
          boundVectorCount++;
          return adapter.vector(input);
        },
      };
    });
    const scalar = vi.spyOn(rayAdapters, "traceRay");
    const vector = vi.spyOn(rayAdapters, "traceRayVector");
    try {
      const result = computeDistortionCurve(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), z),
          dynamicEFL: L.EFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: L.stopPhysSD,
          fieldGeometry: undefined,
          sampling: undefined,
        }),
      );
      expect(result.corner.status).toBe("reached");
      expect(result.samples).toHaveLength(21);
      expect(scalar.mock.calls.length + boundScalarCount).toBeLessThan(baselineCount);
      for (const sample of result.samples) {
        expect(
          Math.abs(chiefRayImageHeightAccurate(sample.fieldAngleDeg, z, 0, 0, L) - sample.realHeight),
        ).toBeLessThan(1e-4);
      }
      expect(boundVectorCount).toBe(0);
      expect(vector).not.toHaveBeenCalled();
    } finally {
      prepared.mockRestore();
      scalar.mockRestore();
      vector.mockRestore();
    }
  });

  it("keeps the axis finite when the projection inverse cannot supply an angle", () => {
    const L = build(SigmaMacro180Raw);
    const { z } = doLayout(1, 0, L);
    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 1, 0, 0), z),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples.length).toBeGreaterThan(0);
    expect(samples[0].idealFieldAngleDeg).toBe(0);
  });

  /* ── Basic curve shape ── */

  it("returns at least 9 samples for Sonnar 50/1.5", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples.length).toBeGreaterThanOrEqual(9);
  });

  it("first sample is at 0° with exactly 0% distortion", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples[0].fieldAngleDeg).toBe(0);
    expect(samples[0].distortionPercent).toBe(0);
  });

  it("field angles span from 0 to near the current field edge", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples.length).toBeGreaterThan(1);

    const halfField = computeAnalysisFieldGeometryAtState(0, 0, L).halfFieldDeg;
    const lastAngle = samples[samples.length - 1].fieldAngleDeg;
    expect(lastAngle).toBeGreaterThan(0);
    expect(lastAngle).toBeLessThanOrEqual(halfField);
    expect(lastAngle).toBeGreaterThan(halfField * 0.9);
  });

  it("all samples have finite values", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    for (const s of samples) {
      expect(isFinite(s.fieldAngleDeg)).toBe(true);
      expect(isFinite(s.distortionPercent)).toBe(true);
      expect(isFinite(s.realHeight)).toBe(true);
      expect(isFinite(s.idealHeight)).toBe(true);
      expect(isFinite(s.imageHeight)).toBe(true);
      expect(isFinite(s.normalizedImageHeight)).toBe(true);
      expect(isFinite(s.idealFieldAngleDeg)).toBe(true);
    }
  });

  /* ── Edge cases ── */

  it("ignores the legacy dynamicEFL input and still computes the curve", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: 0,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples.length).toBeGreaterThanOrEqual(9);
  });

  it("matches exactly when using precomputed field geometry", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0.25, 0, L);
    const dynamicEFL = eflAtFocus(0.25, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0.2);
    const geometry = computeAnalysisFieldGeometryAtState(0.25, 0, L);

    expect(
      computeDistortionCurve(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0.25, 0, 0), zPos),
          dynamicEFL: dynamicEFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: currentPhysStopSD,
          fieldGeometry: geometry,
          sampling: undefined,
        }),
      ),
    ).toEqual(
      computeDistortionCurve(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0.25, 0, 0), zPos),
          dynamicEFL: dynamicEFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: currentPhysStopSD,
          fieldGeometry: undefined,
          sampling: undefined,
        }),
      ),
    );
    expect(
      computeDistortionFieldGrid(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0.25, 0, 0), zPos),
          dynamicEFL: L.EFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: currentPhysStopSD,
          fieldGeometry: geometry,
          sampling: undefined,
        }),
      ),
    ).toEqual(
      computeDistortionFieldGrid(
        createAnalysisRequest({
          preparedState: stateWithZ(prepareRuntimeState(L, 0.25, 0, 0), zPos),
          dynamicEFL: L.EFL,
          currentEPSD: L.EP.epSD,
          currentPhysStopSD: currentPhysStopSD,
          fieldGeometry: undefined,
          sampling: undefined,
        }),
      ),
    );
  });

  /* ── Zoom lens ── */

  it("produces samples for a zoom lens at tele position", () => {
    const L = sharedNikkorZ70200();
    if (!L.isZoom) return; // skip if not zoom
    const { z: zPos } = doLayout(0, 1, L);
    const dynamicEFL = eflAtFocus(0, 1, L);
    const { currentPhysStopSD } = apertureAt(L, 1, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 1, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    expect(samples.length).toBeGreaterThanOrEqual(9);
    expect(samples[0].distortionPercent).toBe(0);
  });

  /* ── Distortion direction ── */

  it("ApoLanthar 50/2 shows non-zero distortion at field edge", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    const edgeSample = samples[samples.length - 1];
    /* Just verify it's non-zero — specific direction depends on lens design */
    expect(edgeSample.distortionPercent).not.toBe(0);
  });

  it("field angles are monotonically increasing", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    for (let i = 1; i < samples.length; i++) {
      expect(samples[i].fieldAngleDeg).toBeGreaterThan(samples[i - 1].fieldAngleDeg);
    }
  });

  it("image heights are monotonically increasing in magnitude", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    for (let i = 1; i < samples.length; i++) {
      expect(Math.abs(samples[i].imageHeight)).toBeGreaterThan(Math.abs(samples[i - 1].imageHeight));
      expect(samples[i].normalizedImageHeight).toBeGreaterThan(samples[i - 1].normalizedImageHeight);
    }
  });

  it("keeps close-focus distortion bounded for Nikon Z 135mm f/1.8", () => {
    const L = build(NikonZ135Raw);
    const { z: zPos } = doLayout(1, 0, L);
    const dynamicEFL = eflAtFocus(1, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 1, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    const maxAbs = samples.reduce((m, s) => Math.max(m, Math.abs(s.distortionPercent)), 0);
    expect(maxAbs).toBeLessThan(10);
  });

  it("keeps tele close-focus distortion bounded for Nikon Z 100-400mm", () => {
    const L = build(NikonZ100400Raw);
    const { z: zPos } = doLayout(1, 1, L);
    const dynamicEFL = eflAtFocus(1, 1, L);
    const { currentPhysStopSD } = apertureAt(L, 1, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 1, 1, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    const maxAbs = samples.reduce((m, s) => Math.max(m, Math.abs(s.distortionPercent)), 0);
    expect(maxAbs).toBeLessThan(15);
  });

  it("uses the declared equidistant projection reference for fisheye lenses", () => {
    const L = build(NikonFisheye6mmf28Raw);
    const { z: zPos } = doLayout(0, 0, L);
    const dynamicEFL = eflAtFocus(0, 0, L);
    const { currentPhysStopSD } = apertureAt(L, 0, 0);
    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);

    // halfFieldDeg matches the declared maxTraceFieldDeg (Step 7: fisheyes
    // skip the paraxial-chief-ray bisection that would narrow it).
    expect(geometry.halfFieldDeg).toBeCloseTo(110, 6);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: geometry,
        sampling: undefined,
      }),
    );
    // Samples that can't be solved past the slope-launch cap (~89°) drop out
    // naturally; the curve covers the slope-launchable range and labels
    // everything against the fisheye-equidistant reference.
    expect(samples.length).toBeGreaterThan(5);
    expect(samples.every((sample) => sample.referenceKind === "fisheye-equidistant")).toBe(true);

    const outerSample = samples[samples.length - 1];
    const thetaRad = (outerSample.fieldAngleDeg * Math.PI) / 180;
    expect(outerSample.idealHeight).toBeCloseTo(-6.3 * thetaRad, 5);
  });

  describe("finite-conjugate reference", () => {
    // A positive element ahead of the stop images it with strong pupil aberration, so the real chief ray misses the
    // paraxial entrance-pupil centre and F-tan(theta) of its object-space angle is not its object point's image.
    const L = build({
      key: "test-distortion-front-element-rear-stop",
      name: "Front element, rear stop",
      closeFocusM: 0.5,
      yScFill: 0.55,
      nominalFno: 4,
      fstopSeries: [4, 5.6, 8],
      elements: [{ id: 1, name: "Front element", label: "L1", type: "positive", nd: 1.5168, vd: 64.17 }],
      surfaces: [
        { label: "1", R: 30, nd: 1.5168, sd: 20, d: 10, elemId: 1 },
        { label: "2", R: 1e15, nd: 1.0, sd: 20, d: 25, elemId: 0 },
        { label: "STO", R: 1e15, nd: 1.0, sd: 4, d: 26.5, elemId: 0 },
      ],
      var: { STO: [26.5, 46.5] },
    });
    const curveAt = (focusT: number) => {
      const { z } = doLayout(focusT, 0, L);
      const geometry = computeAnalysisFieldGeometryAtState(focusT, 0, L);
      return {
        geometry,
        samples: computeDistortionCurve(
          createAnalysisRequest({
            preparedState: stateWithZ(prepareRuntimeState(L, focusT, 0, 0), z),
            dynamicEFL: L.EFL,
            currentEPSD: L.EP.epSD,
            currentPhysStopSD: L.stopPhysSD,
            fieldGeometry: geometry,
            sampling: undefined,
          }),
        ).samples,
      };
    };
    const tanDeg = (deg: number) => Math.tan((deg * Math.PI) / 180);
    const paraxialImageOfField = (
      lens: RuntimeLens,
      focusT: number,
      fieldAngleDeg: number,
      geometry: ReturnType<typeof computeAnalysisFieldGeometryAtState>,
    ) => {
      // An axial object at s in front of the first vertex launches y = s·u; the parallel ray's height is the magnification.
      const imageGap = thick(lens.N - 1, focusT, 0, lens);
      const imageHeight = (y0: number, u0: number) => {
        const ray = traceParaxialRay(y0, u0, focusT, 0, lens);
        return ray.y + imageGap * ray.u;
      };
      const objectDistance = -imageHeight(0, 1) / imageHeight(1, 0);
      const chief = solveChiefRay(fieldAngleDeg, focusT, 0, lens, geometry);
      return { objectDistance, paraxialImage: imageHeight(1, 0) * (chief.yLaunch - chief.uField * objectDistance) };
    };

    it("keeps the F-tan(theta) reference at infinity", () => {
      const samples = curveAt(0).samples.slice(1);
      const scale = samples[0].idealHeight / tanDeg(samples[0].fieldAngleDeg);
      for (const sample of samples) expect(sample.idealHeight).toBeCloseTo(scale * tanDeg(sample.fieldAngleDeg), 9);
    });

    it("measures finite focus against the paraxial image of the chief ray's object point", () => {
      const focusT = 1;
      const { geometry, samples } = curveAt(focusT);
      const edge = samples.at(-1)!;
      const { objectDistance, paraxialImage } = paraxialImageOfField(L, focusT, edge.fieldAngleDeg, geometry);
      const infinityConjugateIdeal =
        (samples[1].idealHeight / tanDeg(samples[1].fieldAngleDeg)) * tanDeg(edge.fieldAngleDeg);

      expect(objectDistance).toBeGreaterThan(0);
      expect(Math.abs(edge.idealHeight / paraxialImage - 1)).toBeLessThan(1e-4);
      expect(Math.abs(infinityConjugateIdeal / paraxialImage - 1)).toBeGreaterThan(1e-2);
    });

    // A macro lens's entrance pupil can recede through infinity before 1:1 and come back beyond the object. A field
    // then lands on the other side of the axis, and around the crossing the whole field spans a fraction of a degree.
    it.each([
      { pupil: "at infinity", key: "test-distortion-pupil-at-infinity", closeStopGapMm: 47.54 },
      { pupil: "beyond the near object", key: "test-distortion-pupil-beyond-object", closeStopGapMm: 60 },
    ])("measures every field with the entrance pupil $pupil", ({ key, closeStopGapMm }) => {
      const macro = buildRecedingPupilFocusLens(key, { closeStopGapMm });
      const { z } = doLayout(1, 0, macro);
      const geometry = computeAnalysisFieldGeometryAtState(1, 0, macro);
      const request = analysisRequestForLens(macro, 1);
      const { samples } = computeDistortionCurve(request);

      expect(samples).toHaveLength(21);
      for (const sample of samples.slice(1)) {
        const traced = chiefRayImageHeightAccurate(sample.fieldAngleDeg, z, 1, 0, macro, geometry);
        expect(Math.abs(traced - sample.realHeight)).toBeLessThan(1e-4);
        const { paraxialImage } = paraxialImageOfField(macro, 1, sample.fieldAngleDeg, geometry);
        expect(Math.abs(sample.idealHeight / paraxialImage - 1)).toBeLessThan(1e-3);
      }
      const points = computeDistortionFieldGrid(request).lines.flatMap((line) => line.points);
      const usable = points.filter((point) => point.usable);
      expect(usable.length).toBeGreaterThan(0);
      for (const { idealX, idealY, tracedX, tracedY } of usable) {
        expect(tracedX! * idealX + tracedY! * idealY).toBeGreaterThanOrEqual(0);
      }
    });
  });
});

describe("computeDistortionFieldGrid", () => {
  function tracedGridAtState(L: RuntimeLens, focusT: number, zoomT: number) {
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentPhysStopSD } = apertureAt(L, zoomT, 0);
    return computeDistortionFieldGrid(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
  }

  it("returns a paired horizontal and vertical grid set", () => {
    const L = sharedSonnar50f15();
    const grid = tracedGridAtState(L, 0, 0);

    expect(grid.idealFieldRadius).toBeGreaterThan(0);
    expect(grid.lines.length).toBe(10);
    expect(grid.lines.filter((line) => line.orientation === "vertical").length).toBe(5);
    expect(grid.lines.filter((line) => line.orientation === "horizontal").length).toBe(5);
    expect(grid.lines.every((line) => line.points.length === 17)).toBe(true);
  });

  it("keeps the center point fixed", () => {
    const L = sharedSonnar50f15();
    const grid = tracedGridAtState(L, 0, 0);
    const centerLine = grid.lines.find((line) => line.orientation === "vertical" && line.idealCoordinate === 0);
    expect(centerLine).toBeDefined();
    const centerPoint = centerLine!.points.find((point) => point.idealY === 0);
    expect(centerPoint).toBeDefined();
    expect(centerPoint!.insideImageCircle).toBe(true);
    expect(centerPoint!.usable).toBe(true);
    expect(centerPoint!.tracedX).toBeCloseTo(0, 8);
    expect(centerPoint!.tracedY).toBeCloseTo(0, 8);
  });

  it("marks corner samples outside the current image circle as unavailable", () => {
    const L = sharedSonnar50f15();
    const grid = tracedGridAtState(L, 0, 0);
    const topLine = grid.lines.find((line) => line.orientation === "horizontal" && line.idealCoordinate === 1);

    expect(topLine).toBeDefined();
    expect(topLine!.points[0].insideImageCircle).toBe(false);
    expect(topLine!.points[0].usable).toBe(false);
    expect(topLine!.points[topLine!.points.length - 1].insideImageCircle).toBe(false);
    expect(topLine!.points[topLine!.points.length - 1].usable).toBe(false);
  });

  it("moves the traced axis edge point in the same direction as the 1D edge distortion sign", () => {
    const L = sharedApoLanthar50f2();
    const focusT = 0;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const dynamicEFL = eflAtFocus(focusT, zoomT, L);
    const { currentPhysStopSD } = apertureAt(L, zoomT, 0);

    const { samples } = computeDistortionCurve(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    const edgeSample = samples[samples.length - 1];
    const grid = computeDistortionFieldGrid(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: undefined,
        sampling: undefined,
      }),
    );
    const centerLine = grid.lines.find((line) => line.orientation === "horizontal" && line.idealCoordinate === 0);

    expect(centerLine).toBeDefined();
    const edgePoint = centerLine!.points[centerLine!.points.length - 1];
    expect(edgePoint.insideImageCircle).toBe(true);
    expect(edgePoint.usable).toBe(true);
    expect(edgePoint.tracedX).not.toBeNull();

    const tracedRadius = Math.abs(edgePoint.tracedX!);
    const idealRadius = Math.abs(edgePoint.idealX);
    if (edgeSample.distortionPercent > 0) {
      expect(tracedRadius).toBeGreaterThan(idealRadius);
    } else if (edgeSample.distortionPercent < 0) {
      expect(tracedRadius).toBeLessThan(idealRadius);
    } else {
      expect(tracedRadius).toBeCloseTo(idealRadius, 8);
    }
  });

  it("keeps usable traced grid points finite", () => {
    const L = sharedNikkorZ70200();
    const grid = tracedGridAtState(L, 0, 1);

    for (const line of grid.lines) {
      for (const point of line.points) {
        expect(isFinite(point.idealX)).toBe(true);
        expect(isFinite(point.idealY)).toBe(true);
        if (!point.usable) continue;
        expect(point.tracedX).not.toBeNull();
        expect(point.tracedY).not.toBeNull();
        expect(isFinite(point.tracedX!)).toBe(true);
        expect(isFinite(point.tracedY!)).toBe(true);
      }
    }
  });

  it("projects close-focus grid points to the current variable image plane", () => {
    const L = build(MinoltaAF100MacroRaw);
    const focusT = 1;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);
    const grid = computeDistortionFieldGrid(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: geometry,
        sampling: undefined,
      }),
    );
    const centerLine = grid.lines.find((line) => line.orientation === "horizontal" && line.idealCoordinate === 0);

    expect(centerLine).toBeDefined();
    const edgePoint = centerLine!.points[centerLine!.points.length - 1];
    expect(edgePoint).toBeDefined();
    expect(edgePoint.usable).toBe(true);
    expect(grid.idealFieldRadius).toBeGreaterThan(0);

    const rectilinearScale = grid.idealFieldRadius / Math.tan((geometry.halfFieldDeg * Math.PI) / 180);
    const paraxialSlopeX = edgePoint.idealX / rectilinearScale;
    const paraxialSlopeY = -edgePoint.idealY / rectilinearScale;
    const paraxialSlope = Math.hypot(paraxialSlopeX, paraxialSlopeY);
    const pupilCorrection = (angleDeg: number) => {
      const paraxialYChief = geometry.epRatio * Math.tan((angleDeg * Math.PI) / 180);
      const solvedYChief = solveChiefRay(angleDeg, focusT, zoomT, L, geometry).yLaunch;
      return Math.abs(paraxialYChief) > 1e-12 ? solvedYChief / paraxialYChief : 1;
    };
    // Aim the chief ray at the object point whose paraxial image is the ideal grid point.
    const pupilVergence = geometry.epRatio * paraxialObjectVergence(focusT, zoomT, L);
    let correction = pupilCorrection(Math.min((Math.atan(paraxialSlope) * 180) / Math.PI, geometry.halfFieldDeg));
    let slopeScale = 1;
    for (let pass = 0; pass < 4; pass++) {
      slopeScale = (1 + pupilVergence) / (1 + pupilVergence * correction);
      correction = pupilCorrection(
        Math.min((Math.atan(slopeScale * paraxialSlope) * 180) / Math.PI, geometry.halfFieldDeg),
      );
    }
    const fieldSlopeX = paraxialSlopeX * slopeScale;
    const fieldSlopeY = paraxialSlopeY * slopeScale;
    const correctedEpRatio = geometry.epRatio * correction;
    const trace = traceSkewRay(
      -correctedEpRatio * fieldSlopeX,
      -correctedEpRatio * fieldSlopeY,
      fieldSlopeX,
      fieldSlopeY,
      focusT,
      zoomT,
      currentPhysStopSD,
      true,
      L,
    );

    const lastSurfZ = zPos[L.N - 1];
    const currentImage = skewImagePlaneIntercept(
      trace.x,
      trace.y,
      trace.ux,
      trace.uy,
      lastSurfZ,
      lastSurfZ + thick(L.N - 1, focusT, zoomT, L),
      null,
    );
    const staleImage = skewImagePlaneIntercept(
      trace.x,
      trace.y,
      trace.ux,
      trace.uy,
      lastSurfZ,
      lastSurfZ + L.S[L.N - 1].d,
      null,
    );

    expect(currentImage).not.toBeNull();
    expect(staleImage).not.toBeNull();
    // The grid interpolates the pupil correction between solved fields; this check solves it exactly.
    expect(edgePoint.tracedX).toBeCloseTo(currentImage!.x, 5);
    expect(edgePoint.tracedY).toBeCloseTo(-currentImage!.y, 5);
    expect(Math.abs(edgePoint.tracedX! - staleImage!.x)).toBeGreaterThan(1);
  });

  it("uses equidistant ideal grid coordinates for fisheye projection residuals", () => {
    const L = build(NikonFisheye6mmf28Raw);
    const focusT = 0;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);
    const grid = computeDistortionFieldGrid(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: geometry,
        sampling: undefined,
      }),
    );

    expect(grid.referenceKind).toBe("fisheye-equidistant");
    expect(grid.idealFieldRadius).toBeCloseTo(6.3 * ((geometry.halfFieldDeg * Math.PI) / 180), 5);
  });

  it("Nikon 6mm fisheye: angular grid sampler produces a properly-typed grid", () => {
    // After Step 7 the Nikon 6mm reports halfFieldDeg=110°, well past the
    // slope-launch cap. The angular sampler successfully forward-maps for all
    // grid points (no `null` from inverse-mapping past π/2 as the legacy
    // image-space sampler used to produce); chief-ray usability at the
    // resulting angles depends on the lens's individual chief-ray geometry
    // (the Nikon 6mm's paraxial chief ray clips past ~10° regardless of
    // launch surface), so we only assert structural invariants here.
    const L = build(NikonFisheye6mmf28Raw);
    const focusT = 0;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);
    const grid = computeDistortionFieldGrid(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: currentPhysStopSD,
        fieldGeometry: geometry,
        sampling: undefined,
      }),
    );

    expect(grid.referenceKind).toBe("fisheye-equidistant");
    expect(grid.lines.length).toBeGreaterThan(0);
    // On-axis grid points (the center line) are always usable: the angular
    // sampler doesn't fail there regardless of halfFieldDeg.
    const centerLine = grid.lines.find((line) => line.idealCoordinate === 0);
    expect(centerLine).toBeDefined();
    const centerPoint = centerLine!.points.find((p) => p.radiusNormalized < 1e-6);
    expect(centerPoint?.usable).toBe(true);
  });
});

const tanDeg = (angle: number) => Math.tan((angle * Math.PI) / 180);

/** Intersect a collimated ray with the 200 mm sphere centred on the stop, reflect, and intersect z = 100. */
function concentricMirrorHeight(angleDeg: number, rho = 62 / 3): number {
  const angle = (angleDeg * Math.PI) / 180;
  const dy = -Math.sin(angle);
  const dz = Math.cos(angle);
  const landing = (y: number) => {
    const distance = -y * dy + Math.sqrt(200 ** 2 - (y * dz) ** 2);
    const hitY = y + distance * dy;
    const hitZ = distance * dz;
    const twiceDot = (2 * (dy * hitY + dz * hitZ)) / 200 ** 2;
    return hitY + ((100 - hitZ) * (dy - twiceDot * hitY)) / (dz - twiceDot * hitZ);
  };
  return (landing(rho) + landing(-rho)) / 2;
}

function foldedRequest(L: RuntimeLens, halfFieldDeg?: number, focusT = 0, stopSemiDiameterMm = L.stopPhysSD) {
  const preparedState = prepareRuntimeState(L, focusT, 0);
  return createAnalysisRequest({
    preparedState,
    dynamicEFL: L.EFL,
    currentEPSD: L.EP.epSD,
    currentPhysStopSD: stopSemiDiameterMm,
    fieldGeometry: halfFieldDeg === undefined ? undefined : { ...computeFieldGeometry(preparedState), halfFieldDeg },
  });
}

describe("folded distortion", () => {
  it.each([0.5, 1, 2])("uses the independent annulus landing and distortion at %s°", (angle) => {
    const request = foldedRequest(obstructedConcentricMirror(), angle);
    const curve = computeDistortionCurve(request);
    const edge = curve.samples.at(-1)!;
    expect(curve.fieldReference?.kind).toBe("annulus-pair");
    const probe = curve.fieldReference!.probeAngleDeg!;
    const independentScale = concentricMirrorHeight(probe) / tanDeg(probe);
    const independentIdeal = independentScale * tanDeg(angle);
    const independentReal = concentricMirrorHeight(angle);
    expect(Math.abs(edge.realHeight - independentReal)).toBeLessThan(1e-6);
    expect(Math.abs(edge.distortionPercent / 100 - (independentReal / independentIdeal - 1))).toBeLessThan(1e-7);
    expect(Math.abs(edge.realHeight + concentricMirrorHeight(-angle))).toBeLessThan(1e-9);
    expect(curve.samples[0].distortionPercent).toBe(0);
    const reverse = annularReferenceImageHeight(request.preparedGeometry, { fieldAngleDeg: -angle })!;
    expect(Math.abs(edge.realHeight + reverse.heightMm)).toBeLessThan(1e-9);
  });

  it("limits the annulus inversion and field grid to the first whole branch", () => {
    const request = foldedRequest(obstructedConcentricMirror(), 4);
    const curve = computeDistortionCurve(request);
    expect(curve.corner).toMatchObject({ status: "unreachable", reason: "field-limit" });
    // The outgoing ray through +62/3 mm hits the 30 mm rim at this field.
    const cutoffTan = (30 - 62 / 3) / Math.sqrt(200 ** 2 - 30 ** 2);
    const rimCutoffDeg = (Math.atan(cutoffTan) * 180) / Math.PI;
    const grid = computeDistortionFieldGrid(request);
    const points = grid.lines.flatMap((line) => line.points);
    const insideGap = points.filter((point) => point.insideImageCircle && !point.usable);
    expect(insideGap.length).toBeGreaterThan(0);
    expect(insideGap.every((point) => point.tracedX === null && point.tracedY === null)).toBe(true);
    for (const point of points.filter((p) => p.insideImageCircle)) {
      expect(point.usable).toBe(
        Math.hypot(point.idealX, point.idealY) / curve.fieldReference!.plateScaleMm! <= cutoffTan,
      );
    }
    const rotated = points.find((point) => point.usable && point.idealX > 0 && point.idealY > 0)!;
    const radius = Math.hypot(rotated.idealX, rotated.idealY);
    const angle = (Math.atan(radius / curve.fieldReference!.plateScaleMm!) * 180) / Math.PI;
    const factor = Math.abs(concentricMirrorHeight(angle) / radius);
    expect(Math.abs(rotated.tracedX! - rotated.idealX * factor)).toBeLessThan(1e-9);
    expect(Math.abs(rotated.tracedY! - rotated.idealY * factor)).toBeLessThan(1e-9);

    const state = request.preparedGeometry;
    expect(Math.abs(curve.fieldReference!.limitFieldAngleDeg! - rimCutoffDeg)).toBeLessThan(1e-8);
    const targets = [
      ...curve.samples.map((sample) => sample.realHeight),
      concentricMirrorHeight(rimCutoffDeg - 1e-5),
      concentricMirrorHeight(rimCutoffDeg + 1e-5),
    ];
    const inversions = invertChiefRayImageHeights(state, {
      targetImageHeights: targets,
      zPos: state.z,
      geometry: request.fieldGeometry ?? undefined,
    });
    for (const [index, sample] of curve.samples.entries()) {
      const inversion = inversions[index];
      expect(inversion.status).toBe("reached");
      const height = annularReferenceImageHeight(state, { fieldAngleDeg: inversion.fieldAngleDeg! })!;
      expect(height.partial).toBe(false);
      expect(Math.abs(height.heightMm - sample.realHeight)).toBeLessThan(1e-4);
    }
    expect(inversions.at(-2)?.status).toBe("reached");
    expect(inversions.at(-1)).toMatchObject({ status: "unreachable", reason: "field-limit" });
  });

  it.each([
    ["reference-annular-obscured-mirror", 5.6],
    ["reference-annular-obscured-mirror", 8],
    ["reference-cassegrain-back-focus", 5.6],
    ["reference-cassegrain-moving-focus", 11],
  ] as const)("inverts %s at f/%s using the active annulus", (key, fNumber) => {
    const lens = build(LENS_CATALOG[key]);
    const stopSemiDiameterMm = stopSemiDiameterForFNumber(fNumber, 0, lens);
    const request = foldedRequest(lens, undefined, 0, stopSemiDiameterMm);
    const state = request.preparedGeometry;
    const geometry = computeAnalysisFieldGeometry(state);
    const { samples } = computeDistortionCurve(request);
    expect(samples).toHaveLength(21);
    const inversions = invertChiefRayImageHeights(state, {
      targetImageHeights: samples.map((sample) => sample.realHeight),
      zPos: state.z,
      geometry,
      stopSemiDiameterMm,
    });
    for (const [index, sample] of samples.entries()) {
      expect(inversions[index].status).toBe("reached");
      const pair = annularReference.annularFieldReference(state, {
        fieldAngleDeg: inversions[index].fieldAngleDeg!,
        geometry,
        stopSemiDiameterMm,
      })!;
      expect(pair.whole).toBe(true);
      expect(Math.abs(pair.heightMm - sample.realHeight)).toBeLessThan(1e-4);
    }
  });

  it.each(["off-node interruption", "smooth turning point"])("shares the branch limit at an %s", (fault) => {
    const trace = annularReference.annularFieldReference;
    const interrupted = fault === "off-node interruption";
    const spy = vi.spyOn(annularReference, "annularFieldReference").mockImplementation((state, request, design) => {
      const pair = trace(state, request, design);
      if (!pair?.whole) return pair;
      const angle = request.fieldAngleDeg;
      if (!interrupted) return { ...pair, heightMm: -angle * (1.98 - angle) };
      if (angle < 1.105 || angle > 1.115) return pair;
      return { ...pair, whole: false, partial: true, rays: [pair.rays[0], null], direction: null };
    });
    try {
      const request = foldedRequest(obstructedConcentricMirror(), 2);
      const state = request.preparedGeometry;
      const curve = computeDistortionCurve(request);
      const limit = interrupted ? 1.105 : 0.99;
      const edge = curve.samples.at(-1)!;
      expect(curve.samples).toHaveLength(21);
      expect(edge.fieldAngleDeg).toBeCloseTo(limit, 7);
      expect(curve.fieldReference!.limitFieldAngleDeg).toBe(edge.fieldAngleDeg);

      const grid = computeDistortionFieldGrid(request);
      const points = grid.lines.flatMap((line) => line.points).filter((point) => point.insideImageCircle);
      for (const point of points) {
        const tan = Math.hypot(point.idealX, point.idealY) / curve.fieldReference!.plateScaleMm!;
        expect(point.usable).toBe(tan <= tanDeg(limit));
      }

      const lastReachable = interrupted ? edge.realHeight : 0.9801;
      const beyond = interrupted ? trace(state, { fieldAngleDeg: 2 })!.heightMm : 0.98011;
      const inversions = invertChiefRayImageHeights(state, {
        targetImageHeights: [beyond, lastReachable, beyond],
        zPos: state.z,
        geometry: request.fieldGeometry ?? undefined,
      });
      expect(inversions.map((result) => result.status)).toEqual(["unreachable", "reached", "unreachable"]);
      expect(inversions[1].fieldAngleDeg).toBeCloseTo(limit, 7);
    } finally {
      spy.mockRestore();
    }
  });

  it("uses the same limit for the curve, grid, and inversions across a narrow interruption", () => {
    const request = foldedRequest(obstructedConcentricMirror(), 2);
    const state = request.preparedGeometry;
    const trace = annularReference.annularFieldReference;
    const target = (fieldAngleDeg: number) => trace(state, { fieldAngleDeg })!.heightMm;
    const spy = vi.spyOn(annularReference, "annularFieldReference").mockImplementation((state, request, design) => {
      const pair = trace(state, request, design);
      if (!pair?.whole || request.fieldAngleDeg < 1.098 || request.fieldAngleDeg > 1.102) return pair;
      return { ...pair, whole: false, partial: true, rays: [pair.rays[0], null], direction: null };
    });
    try {
      const options = {
        zPos: state.z,
        geometry: request.fieldGeometry ?? undefined,
        stopSemiDiameterMm: request.aperture.stopSemiDiameterMm,
      };
      const single = invertChiefRayImageHeights(state, { ...options, targetImageHeights: [target(2)] });
      expect(single[0]).toMatchObject({ status: "unreachable", reason: "field-limit" });

      const curve = computeDistortionCurve(request);
      expect(curve.samples).toHaveLength(21);
      expect(curve.samples.at(-1)!.fieldAngleDeg).toBeCloseTo(1.098, 7);
      const grid = computeDistortionFieldGrid(request);
      const points = grid.lines.flatMap((line) => line.points).filter((point) => point.insideImageCircle);
      expect(points.some((point) => point.usable)).toBe(true);
      expect(points.some((point) => !point.usable)).toBe(true);
      for (const point of points) {
        const tangent = Math.hypot(point.idealX, point.idealY) / curve.fieldReference!.plateScaleMm!;
        expect(point.usable).toBe(tangent <= tanDeg(1.098));
      }

      const inversions = invertChiefRayImageHeights(state, {
        ...options,
        targetImageHeights: [target(2), target(1.1), target(2), target(1)],
      });
      expect(inversions[0]).toEqual(single[0]);
      expect(inversions.map((result) => result.status)).toEqual([
        "unreachable",
        "unreachable",
        "unreachable",
        "reached",
      ]);
    } finally {
      spy.mockRestore();
    }
  });

  it.each(["partial pair", "reversed height"])("does not reopen the curve beyond a %s", (fault) => {
    const trace = annularReference.annularFieldReference;
    const spy = vi.spyOn(annularReference, "annularFieldReference").mockImplementation((state, request, design) => {
      const pair = trace(state, request, design);
      if (!pair?.whole || request.fieldAngleDeg < 1 || request.fieldAngleDeg > 1.25) return pair;
      if (fault === "reversed height") return { ...pair, heightMm: pair.heightMm * 0.5 };
      return {
        ...pair,
        whole: false,
        partial: true,
        rays: [pair.rays[0], null],
        direction: null,
      };
    });
    try {
      const request = foldedRequest(obstructedConcentricMirror(), 2);
      const state = request.preparedGeometry;
      const curve = computeDistortionCurve(request);
      expect(curve.corner).toMatchObject({ status: "unreachable", reason: "field-limit" });
      expect(curve.samples.at(-1)!.fieldAngleDeg).toBeCloseTo(1, 7);
      expect(curve.samples.at(-1)!.fieldAngleDeg).toBeLessThan(1);
      const recovered = trace(state, { fieldAngleDeg: 2 })!;
      expect(recovered.whole).toBe(true);
      expect(
        invertChiefRayImageHeights(state, {
          targetImageHeights: [recovered.heightMm],
          zPos: state.z,
          geometry: request.fieldGeometry ?? undefined,
        }),
      ).toEqual([{ status: "unreachable", reason: "field-limit" }]);
    } finally {
      spy.mockRestore();
    }
  });

  it("uses a real chief on a clear concentric mirror and refuses the side image plane", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"]);
    data.surfaces[0].d = 200;
    data.opticalPath = { ...data.opticalPath!, imagePlane: { z: 100, label: "IMG" } };
    const clear = buildFixtureLens(data);
    const curve = computeDistortionCurve(foldedRequest(clear, 2));
    expect(curve.fieldReference?.kind).toBe("chief-ray");
    expect(Math.abs(curve.samples.at(-1)!.realHeight - concentricMirrorHeight(2, 0))).toBeLessThan(1e-6);
    const side = build(LENS_CATALOG["reference-newtonian-side-focus"]);
    expect(analysisSectionAvailability("distortion", null, side).available).toBe(false);
    expect(computeDistortionCurve(foldedRequest(side)).samples).toEqual([]);
    expect(computeDistortionFieldGrid(foldedRequest(side)).lines).toEqual([]);
    const state = prepareRuntimeState(side, 0, 0);
    expect(invertChiefRayImageHeights(state, { targetImageHeights: [1], zPos: state.z })).toEqual([
      { status: "unreachable", reason: "field-limit" },
    ]);
  });

  const reflex = [
    "carl-zeiss-mirotar-500f45",
    "minolta-250mm-f56-rf",
    "minolta-af-reflex-500mm-f8",
    "nikon-reflex-nikkor-1000mm-f11",
    "nikon-reflex-nikkor-500mm-f8-new",
    "nikon-reflex-nikkor-c-500mm-f8",
    "vivitar-s1-450-f45",
  ].map((key) => build(LENS_CATALOG[key]));

  it.each(["nikon-reflex-nikkor-1000mm-f11", "nikon-reflex-nikkor-500mm-f8-new", "vivitar-s1-450-f45"])(
    "agrees with the prepared inverse at the requested format corner on %s",
    (key) => {
      const lens = reflex.find((L) => L.source.key === key)!;
      const focusPositions = key === "nikon-reflex-nikkor-500mm-f8-new" ? [0, 0.25, 0.5, 0.75, 1] : [0];
      for (const focusT of focusPositions) {
        const request = foldedRequest(lens, undefined, focusT);
        const curve = computeDistortionCurve(request);
        const state = request.preparedGeometry;
        const [corner] = invertChiefRayImageHeights(state, {
          targetImageHeights: [curve.cornerImageHeight],
          zPos: state.z,
          geometry: computeAnalysisFieldGeometry(state),
        });
        expect(curve.corner.status).toBe("reached");
        expect(corner).toEqual(curve.corner);
        expect(Math.abs(curve.samples.at(-1)!.realHeight + curve.cornerImageHeight)).toBeLessThan(1e-4);
      }
    },
  );

  it("bounds the Nikon 500 New grid to the solved format corner at close focus", () => {
    const lens = reflex.find((L) => L.source.key === "nikon-reflex-nikkor-500mm-f8-new")!;
    const request = foldedRequest(lens, undefined, 1);
    const curve = computeDistortionCurve(request);
    const edge = curve.samples.at(-1)!;
    const grid = computeDistortionFieldGrid(request);
    expect(grid.idealFieldRadius).toBe(Math.abs(edge.idealHeight));
    const radii = grid.lines.flatMap((line) =>
      line.points.filter((point) => point.usable).map((point) => Math.hypot(point.tracedX!, point.tracedY!)),
    );
    expect(Math.max(...radii)).toBeCloseTo(Math.abs(edge.realHeight), 10);
    expect(Math.max(...radii)).toBeLessThanOrEqual(21.650057);
  });

  it.each([obstructedConcentricMirror(), ...reflex])(
    "preserves the whole-reference height and plate scale on $source.key",
    (L) => {
      const request = foldedRequest(L);
      const { fieldReference, samples } = computeDistortionCurve(request);
      expect(fieldReference?.kind).toBe("annulus-pair");
      const plateScaleMm = fieldReference!.plateScaleMm!;
      const probeAngleDeg = fieldReference!.probeAngleDeg!;
      const halfProbe = annularReferenceImageHeight(request.preparedGeometry, { fieldAngleDeg: probeAngleDeg / 2 })!;
      expect(halfProbe.partial).toBe(false);
      expect(Math.abs(Math.abs(halfProbe.heightMm / tanDeg(probeAngleDeg / 2)) / plateScaleMm - 1)).toBeLessThan(1e-4);
      expect(samples.length).toBeGreaterThan(1);
      const state = request.preparedGeometry;
      const inversions = invertChiefRayImageHeights(state, {
        targetImageHeights: samples.map((sample) => sample.realHeight),
        zPos: state.z,
        geometry: computeAnalysisFieldGeometry(state),
      });
      for (const [i, sample] of samples.entries()) {
        const height = annularReferenceImageHeight(state, { fieldAngleDeg: sample.fieldAngleDeg })!;
        expect(height.partial).toBe(false);
        expect(sample.realHeight).toBe(height.heightMm);
        expect(inversions[i].status).toBe("reached");
        const inverseHeight = annularReferenceImageHeight(state, { fieldAngleDeg: inversions[i].fieldAngleDeg! })!;
        expect(Math.abs(inverseHeight.heightMm - sample.realHeight)).toBeLessThan(1e-4);
        const reverse = annularReferenceImageHeight(state, { fieldAngleDeg: -sample.fieldAngleDeg })!;
        expect(reverse.partial).toBe(false);
        expect(Math.abs(sample.realHeight + reverse.heightMm)).toBeLessThan(1e-9);
      }
    },
  );
});
