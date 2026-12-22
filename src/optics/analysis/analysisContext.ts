/**
 * Analysis computation context — lazy, per-state accessors for expensive optical diagnostics.
 *
 * The analysis drawer often needs several metrics from the same PreparedOpticalState. This
 * context stores the shared slider-derived aperture, EFL, and field geometry inputs, then
 * memoizes each analysis result on first read so sibling panels do not repeat ray sweeps.
 */

import { computeFocusBreathingSeries } from "./summary/breathing.js";
import { summarizeChromaticFieldFocus } from "./aberration/fieldCurvature.js";
import { computeAnnularSphericalAnalysis } from "./aberration/spherical.js";
import { annularStopZoneForState } from "../field/geometry.js";
import { computeAnalysisFieldGeometry, prepareCompleteImageHeightBranch } from "../field/imageHeight.js";
import { analysisJobs } from "./analysisJobs.js";
import { computeLongitudinalChromaticFocus } from "./chromatic/analysis.js";
import {
  computeFieldMapShiftChromatic,
  computeFieldMapShiftFieldCurvature,
  computeFieldMapShiftVignetting,
} from "./fieldMap/shiftProfiles.js";
import { createAnalysisRequest } from "./request.js";
import type { AnalysisRequest, AnalysisRequestParams } from "./request.js";
import {
  analysisSectionAvailability,
  assertAnalysisSectionAvailable,
  assertCenteredAnalysisSectionAvailable,
} from "./analysisMovementSupport.js";
import type { AnalysisSectionAvailability, AnalysisSectionId } from "./analysisMovementSupport.js";
import { createPerspectiveAnalysisJobs } from "./perspectiveAnalysisJobs.js";
import type { PerspectiveAnalysisJobs } from "./perspectiveAnalysisJobs.js";

export type AnalysisComputationContextParams = AnalysisRequestParams;

const CONTEXT_BY_REQUEST = new WeakMap<AnalysisRequest, AnalysisComputationContext>();

/**
 * Lazy analysis facade for one immutable prepared state.
 *
 * Accessors return cached results after their first call. They have no side effects outside
 * the closure, but the retained results intentionally share the exact same optical inputs.
 */
export interface AnalysisComputationContext extends AnalysisComputationContextParams, PerspectiveAnalysisJobs {
  readonly request: AnalysisRequest;
  /** Diagnostic description only; memoization uses request identity. */
  cacheKey: string;
  /** Perspective-only identity, or `centered` when no trace context was supplied. */
  perspectiveCacheKey: string;
  movementActive: boolean;
  sectionAvailability: (section: AnalysisSectionId) => AnalysisSectionAvailability;
  computeFocusBreathingSeries: () => ReturnType<typeof computeFocusBreathingSeries>;
  computeChromaticFieldFocusSummary: () => {
    result: ReturnType<typeof analysisJobs.computeFieldCurvatureBundle>["chromaticFieldCurvature"];
    summary: ReturnType<typeof summarizeChromaticFieldFocus>;
  };
  computeOpticalSummary: () => ReturnType<typeof analysisJobs.computeOpticalSummary>;
  computeDistortionCurve: () => ReturnType<typeof analysisJobs.computeDistortionCurve>;
  computeDistortionFieldGrid: () => ReturnType<typeof analysisJobs.computeDistortionFieldGrid>;
  computeVignettingCurve: () => ReturnType<typeof analysisJobs.computeVignettingCurve>;
  computeBothPupilAberrationProfiles: () => ReturnType<typeof analysisJobs.computeBothPupilAberrationProfiles>;
  computeBokehPreviewPair: () => ReturnType<typeof analysisJobs.computeBokehPreviewPair>;
  computeBestFocusZ: () => ReturnType<typeof analysisJobs.computeBestFocusZ>;
  computeSphericalAberration: () => ReturnType<typeof analysisJobs.computeSphericalAberration>;
  computeSAProfile: () => ReturnType<typeof analysisJobs.computeSAProfile>;
  computeSphericalAberrationBlurCharacter: () => ReturnType<
    typeof analysisJobs.computeSphericalAberrationBlurCharacter
  >;
  computeFieldCurvatureBundle: () => ReturnType<typeof analysisJobs.computeFieldCurvatureBundle>;
  computeChromaticAnalysis: () => ReturnType<typeof analysisJobs.computeChromaticAnalysis>;
  computeChromaticRayFanAnalysis: () => ReturnType<typeof analysisJobs.computeChromaticRayFanAnalysis>;
  /** Classical on-axis LoCA in the intrinsic lens frame, independent of rigid camera pose. */
  computeIntrinsicLongitudinalChromaticFocus: () => ReturnType<typeof computeLongitudinalChromaticFocus>;
  computeComaAnalysis: () => ReturnType<typeof analysisJobs.computeComaAnalysis>;
  /** Field map profiles about a shifted lens's axis; null unless the pose is a pure shift. */
  computeFieldMapShiftVignetting: () => ReturnType<typeof computeFieldMapShiftVignetting>;
  computeFieldMapShiftFieldCurvature: () => ReturnType<typeof computeFieldMapShiftFieldCurvature>;
  computeFieldMapShiftChromatic: () => ReturnType<typeof computeFieldMapShiftChromatic>;
}

/**
 * Build a lazy analysis context for drawer/render code.
 *
 * `fieldGeometry: null` is normalized to `undefined` before dispatch so callers can
 * distinguish "not precomputed" from a concrete solved geometry without changing the
 * existing analysis helper signatures.
 *
 * @param params - prepared state plus aperture, EFL, and optional field geometry inputs
 * @returns memoizing analysis accessors bound to the provided state
 */
export function createAnalysisComputationContext(
  params: AnalysisComputationContextParams | AnalysisRequest,
): AnalysisComputationContext {
  const request = "preparedGeometry" in params ? params : createAnalysisRequest(params);
  const cached = CONTEXT_BY_REQUEST.get(request);
  if (cached) return cached;
  const {
    preparedGeometry: preparedState,
    dynamicEFL,
    aperture: { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD },
    fieldGeometry,
    analysisQuality,
    sampling,
    perspectiveTraceContext,
  } = request;
  const perspectiveCacheKey = perspectiveTraceContext?.cacheKey ?? "centered";
  let diagnosticKey: string | undefined;
  const computeSection = <Result>(section: AnalysisSectionId, compute: () => Result): Result => {
    assertAnalysisSectionAvailable(section, perspectiveTraceContext, preparedState.lens);
    return compute();
  };
  const computeCenteredSection = <Result>(section: AnalysisSectionId, compute: () => Result): Result => {
    assertCenteredAnalysisSectionAvailable(section, perspectiveTraceContext, preparedState.lens);
    return compute();
  };
  const perspectiveJobs = createPerspectiveAnalysisJobs(request);
  let breathingSeries: ReturnType<typeof computeFocusBreathingSeries> | undefined;
  let chromaticFieldFocus: ReturnType<AnalysisComputationContext["computeChromaticFieldFocusSummary"]> | undefined;
  let opticalSummary: ReturnType<typeof analysisJobs.computeOpticalSummary> | undefined;
  let distortionCurve: ReturnType<typeof analysisJobs.computeDistortionCurve> | undefined;
  let distortionFieldGrid: ReturnType<typeof analysisJobs.computeDistortionFieldGrid> | undefined;
  let vignettingCurve: ReturnType<typeof analysisJobs.computeVignettingCurve> | undefined;
  let pupilProfiles: ReturnType<typeof analysisJobs.computeBothPupilAberrationProfiles> | undefined;
  let bokehPreviewPair: ReturnType<typeof analysisJobs.computeBokehPreviewPair> | undefined;
  let bestFocusZ: ReturnType<typeof analysisJobs.computeBestFocusZ> | undefined;
  let sphericalAberration: ReturnType<typeof analysisJobs.computeSphericalAberration> | undefined;
  let saProfile: ReturnType<typeof analysisJobs.computeSAProfile> | undefined;
  let sphericalAberrationBlurCharacter:
    | ReturnType<typeof analysisJobs.computeSphericalAberrationBlurCharacter>
    | undefined;
  // The wide-open zone identifies the stop even when stopdown blocks the datum.
  // Cache the whole solve, including a null headline and its refusal.
  let annularSA: ReturnType<typeof computeAnnularSphericalAnalysis> | undefined;
  const readAnnularSA =
    preparedState.traceGeometry.traversal.kind === "generalized" && annularStopZoneForState(preparedState)
      ? () => (annularSA ??= computeAnnularSphericalAnalysis(request))
      : null;
  let fieldCurvatureBundle: ReturnType<typeof analysisJobs.computeFieldCurvatureBundle> | undefined;
  let chromaticAnalysis: ReturnType<typeof analysisJobs.computeChromaticAnalysis> | undefined;
  let chromaticRayFanAnalysis: ReturnType<typeof analysisJobs.computeChromaticRayFanAnalysis> | undefined;
  let intrinsicLongitudinalChromaticFocus: { value: ReturnType<typeof computeLongitudinalChromaticFocus> } | undefined;
  let comaAnalysis: ReturnType<typeof analysisJobs.computeComaAnalysis> | undefined;
  let shiftVignetting: { value: ReturnType<typeof computeFieldMapShiftVignetting> } | undefined;
  let shiftFieldCurvature: { value: ReturnType<typeof computeFieldMapShiftFieldCurvature> } | undefined;
  let shiftChromatic: { value: ReturnType<typeof computeFieldMapShiftChromatic> } | undefined;
  // A shift profile exists only for an active pose; a centred request has the centred curve instead.
  const movedSection = <Result>(section: AnalysisSectionId, compute: () => Result): Result | null => {
    if (!perspectiveTraceContext?.pose.active) return null;
    return computeSection(section, compute);
  };

  const context: AnalysisComputationContext = {
    request,
    preparedState,
    dynamicEFL,
    currentEPSD,
    currentPhysStopSD,
    fieldGeometry,
    analysisQuality,
    sampling,
    perspectiveTraceContext,
    // Existing diagnostics retain their serialized description, off the memoization path.
    get cacheKey() {
      return (diagnosticKey ??= analysisContextDiagnosticKey(request));
    },
    perspectiveCacheKey,
    movementActive: perspectiveTraceContext?.pose.active ?? false,
    sectionAvailability: (section) => analysisSectionAvailability(section, perspectiveTraceContext, preparedState.lens),
    ...perspectiveJobs,
    computeFocusBreathingSeries: () => (breathingSeries ??= computeFocusBreathingSeries(request)),
    computeChromaticFieldFocusSummary: () => {
      if (!chromaticFieldFocus) {
        const result = context.computeFieldCurvatureBundle().chromaticFieldCurvature;
        chromaticFieldFocus = { result, summary: summarizeChromaticFieldFocus(result) };
      }
      return chromaticFieldFocus;
    },
    computeOpticalSummary: () =>
      (opticalSummary ??= computeSection("summary", () => analysisJobs.computeOpticalSummary(request))),
    computeDistortionCurve: () =>
      (distortionCurve ??= computeCenteredSection("distortion", () => analysisJobs.computeDistortionCurve(request))),
    computeDistortionFieldGrid: () =>
      (distortionFieldGrid ??= computeCenteredSection("distortion", () =>
        // The context has always kept grid defaults independent of curve/quality sampling.
        analysisJobs.computeDistortionFieldGrid({ ...request, sampling: {} }),
      )),
    computeVignettingCurve: () =>
      (vignettingCurve ??= computeCenteredSection("vignetting", () => {
        const curve = analysisJobs.computeVignettingCurve(request);
        if (!curve.obstruction || !curve.samples.some((sample) => sample.imageHeightMm != null)) return curve;
        const branch = prepareCompleteImageHeightBranch(
          preparedState,
          fieldGeometry ?? computeAnalysisFieldGeometry(preparedState),
          currentPhysStopSD,
        );
        return { ...curve, completePairLimitDeg: branch.edgeAngleDeg };
      })),
    computeBothPupilAberrationProfiles: () =>
      (pupilProfiles ??= computeCenteredSection("pupils", () =>
        analysisJobs.computeBothPupilAberrationProfiles(request),
      )),
    computeBokehPreviewPair: () =>
      (bokehPreviewPair ??= computeCenteredSection("bokeh", () => analysisJobs.computeBokehPreviewPair(request))),
    computeBestFocusZ: () =>
      (bestFocusZ ??= computeSection("spherical-aberration", () => analysisJobs.computeBestFocusZ(request))),
    computeSphericalAberration: () =>
      (sphericalAberration ??= computeSection("spherical-aberration", () =>
        readAnnularSA ? readAnnularSA().result : analysisJobs.computeSphericalAberration(request),
      )),
    computeSAProfile: () =>
      (saProfile ??= computeSection("spherical-aberration", () =>
        readAnnularSA ? readAnnularSA().profile : analysisJobs.computeSAProfile(request),
      )),
    computeSphericalAberrationBlurCharacter: () => {
      assertAnalysisSectionAvailable("spherical-aberration", perspectiveTraceContext, preparedState.lens);
      if (sphericalAberrationBlurCharacter === undefined) {
        if (readAnnularSA) {
          const { result, refusal } = readAnnularSA();
          if (refusal) return refusal;
          sphericalAberration = result;
        } else {
          sphericalAberration ??= analysisJobs.computeSphericalAberration(request);
        }
        sphericalAberrationBlurCharacter = analysisJobs.computeSphericalAberrationBlurCharacter(
          request,
          sphericalAberration,
        );
      }
      return sphericalAberrationBlurCharacter;
    },
    computeFieldCurvatureBundle: () =>
      (fieldCurvatureBundle ??= computeCenteredSection("field-curvature", () =>
        analysisJobs.computeFieldCurvatureBundle(request),
      )),
    computeChromaticAnalysis: () =>
      (chromaticAnalysis ??= computeCenteredSection("chromatic", () => analysisJobs.computeChromaticAnalysis(request))),
    computeChromaticRayFanAnalysis: () =>
      (chromaticRayFanAnalysis ??= computeCenteredSection("chromatic", () =>
        analysisJobs.computeChromaticRayFanAnalysis(request),
      )),
    computeIntrinsicLongitudinalChromaticFocus: () => {
      intrinsicLongitudinalChromaticFocus ??= {
        value: computeLongitudinalChromaticFocus(request),
      };
      return intrinsicLongitudinalChromaticFocus.value;
    },
    computeComaAnalysis: () =>
      (comaAnalysis ??= computeCenteredSection("coma", () => analysisJobs.computeComaAnalysis(request))),
    // Each reuses the moved tab's memoized analysis for the sensor points that tab samples.
    computeFieldMapShiftVignetting: () =>
      (shiftVignetting ??= {
        value: movedSection("vignetting", () =>
          computeFieldMapShiftVignetting(request, perspectiveJobs.computePerspectiveVignettingAnalysis()),
        ),
      }).value,
    computeFieldMapShiftFieldCurvature: () =>
      (shiftFieldCurvature ??= {
        value: movedSection("field-curvature", () =>
          computeFieldMapShiftFieldCurvature(request, perspectiveJobs.computePerspectiveFieldAberrations()),
        ),
      }).value,
    computeFieldMapShiftChromatic: () =>
      (shiftChromatic ??= {
        value: movedSection("chromatic", () =>
          computeFieldMapShiftChromatic(request, perspectiveJobs.computePerspectiveChromaticAnalysis()),
        ),
      }).value,
  };
  CONTEXT_BY_REQUEST.set(request, context);
  return context;
}

function analysisContextDiagnosticKey(request: AnalysisRequest): string {
  return JSON.stringify({
    state: request.preparedGeometry.cacheKey,
    perspective: request.perspectiveTraceContext?.cacheKey ?? "centered",
    dynamicEFL: request.dynamicEFL,
    currentEPSD: request.aperture.entrancePupilSemiDiameterMm,
    currentPhysStopSD: request.aperture.stopSemiDiameterMm,
    fieldGeometry: request.fieldGeometry,
    analysisQuality: request.analysisQuality,
    sampling: request.sampling,
  });
}
