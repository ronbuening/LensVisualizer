/** Panel readouts shared by the analysis worker and the synchronous fallback. */
import {
  AnalysisSectionUnavailableError,
  analysisSectionAvailability,
  createAnalysisRequest,
  computeLongitudinalChromaticFocus,
  MARGINAL_PUPIL_FRACTIONS,
  type AnalysisComputationContext,
  type AnalysisSectionId,
} from "../../optics/analysis.js";
import {
  isFiniteOnlyFocus,
  obstructionAwareRayFractionsForDensity,
  prepareRuntimeState,
  stateWithZ,
  stopInnerBlockedSemiDiameter,
} from "../../optics/optics.js";
import type { ChromaticChannel, RuntimeLens } from "../../types/optics.js";

export interface DiagramLocaState {
  focusT: number;
  zoomT: number;
  aberrationT: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  zPos: readonly number[];
  channels: readonly ChromaticChannel[];
}

// The inset also searches authored and obstruction-aware zones that the default analysis fractions can miss.
function longitudinalFractionsForDisplay(L: RuntimeLens, currentEPSD: number): number[] {
  const fractions: number[] = [...MARGINAL_PUPIL_FRACTIONS];
  for (const fraction of obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", currentEPSD)) {
    const absolute = Math.abs(fraction);
    if (absolute > 1e-12 && !fractions.some((value) => Math.abs(value - absolute) < 1e-12)) {
      fractions.push(absolute);
    }
  }
  return fractions.sort((a, b) => b - a);
}

/**
 * Reproduce the inset's intrinsic axial solve in the diagram's anchored coordinates.
 * @param L - runtime for this panel, rebuilt from the canonical lens in the worker
 * @param state - selected channels, slider geometry and aperture radii in mm
 * @returns the displayed spread at the common marginal zone, if available
 */
export function computeDiagramLocaSpread(L: RuntimeLens, state: DiagramLocaState) {
  if (isFiniteOnlyFocus(L)) return null;
  if (L.isFoldedOptics && !analysisSectionAvailability("chromatic", null, L).available) return null;
  const { focusT, zoomT, aberrationT, zPos, currentEPSD, currentPhysStopSD, channels } = state;
  return (
    computeLongitudinalChromaticFocus(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, focusT, zoomT, aberrationT), zPos),
        dynamicEFL: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
      {
        channels,
        longitudinalFractions:
          L.isFoldedOptics && stopInnerBlockedSemiDiameter(L) > 0
            ? undefined
            : longitudinalFractionsForDisplay(L, currentEPSD),
      },
    )?.spread ?? null
  );
}

export type AnalysisMethod = Extract<keyof AnalysisComputationContext, `compute${string}`>;
type FullResults = { [M in AnalysisMethod]: ReturnType<AnalysisComputationContext[M]> };
type AnalysisAccessors = { [M in AnalysisMethod]: () => FullResults[M] };

const JOB_SECTIONS: Record<AnalysisMethod, readonly AnalysisSectionId[]> = {
  computeFocusBreathingSeries: ["breathing"],
  computeOpticalSummary: ["summary"],
  computeBothPupilAberrationProfiles: ["pupils"],
  computeBokehPreviewPair: ["bokeh"],
  computeBestFocusZ: ["spherical-aberration"],
  computeSphericalAberration: ["spherical-aberration"],
  computeSAProfile: ["spherical-aberration"],
  computeSphericalAberrationBlurCharacter: ["spherical-aberration"],
  computeFieldCurvatureBundle: ["field-curvature"],
  computeChromaticFieldFocusSummary: ["chromatic", "field-curvature"],
  computeChromaticAnalysis: ["chromatic"],
  computeChromaticRayFanAnalysis: ["chromatic"],
  computeIntrinsicLongitudinalChromaticFocus: ["chromatic"],
  computeComaAnalysis: ["coma"],
  computeDistortionCurve: ["distortion"],
  computeDistortionFieldGrid: ["distortion"],
  computeVignettingCurve: ["vignetting"],
  computePerspectiveFocusAnalysis: [],
  computePerspectiveFieldAberrations: ["field-curvature", "coma"],
  computePerspectiveChromaticAnalysis: ["chromatic"],
  computePerspectiveDistortionAnalysis: ["distortion"],
  computePerspectiveVignettingAnalysis: ["vignetting"],
  computePerspectivePupilAnalysis: ["pupils"],
  computeFieldMapShiftFieldCurvature: ["field-curvature"],
  computeFieldMapShiftVignetting: ["vignetting"],
  computeFieldMapShiftChromatic: ["chromatic"],
};

// A leaf keeps the original value. A nested selection applies to each sample in array order.
type Fields<T> =
  | true
  | (T extends readonly (infer Item)[] ? Fields<Item> : T extends object ? { [K in keyof T]?: Fields<T[K]> } : never);
type Selected<T, S> = S extends true
  ? T
  : T extends null | undefined
    ? T
    : T extends readonly unknown[]
      ? { [I in keyof T]: Selected<T[I], S> }
      : { [K in keyof T as K extends keyof S ? K : never]: Selected<T[K], S[K & keyof S]> };

const bokehGrid = {
  defocusDeltaMm: true,
  sharedHalfRangeMm: true,
  fields: {
    fieldFraction: true,
    label: true,
    fieldAngleDeg: true,
    unaimedRays: true,
    transmission: true,
    brightnessCharacter: true,
    centerToRimRatio: true,
    usable: true,
    pupilFootprint: {
      samples: { index: true, xFraction: true, yFraction: true, weight: true },
      centroidSagittal: true,
      centroidTangential: true,
      shiftRadius: true,
    },
    radialProfile: { bins: { innerRadiusFraction: true, outerRadiusFraction: true, density: true } },
  },
} as const;

const comaFan = {
  fieldFraction: true,
  fieldAngleDeg: true,
  sampleCount: true,
  validSampleCount: true,
  minRelativeIntercept: true,
  maxRelativeIntercept: true,
  spanUm: true,
  signedOuterDeltaUm: true,
} as const;
const comaRay = { index: true, pupilFraction: true, clipped: true } as const;
const signedField = { requestedSensorUv: true, status: true } as const;
const fieldFocus = { bestFocus: { normalOffsetMm: true } } as const;
const verticalDisplacement = { vMm: true } as const;
const apparentPupil = { displacementFromPosedIntrinsic: verticalDisplacement } as const;
const residual = { opticalResidual: verticalDisplacement } as const;

const comaReply = {
  meridionalComa: { ...comaFan, samples: { ...comaRay, imageHeight: true, relativeImageHeight: true } },
  sagittalComa: { ...comaFan, samples: { ...comaRay, imageX: true, relativeImageX: true } },
  pointCloudPreview: {
    sharedSpotHalfRangeMm: true,
    usableFieldCount: true,
    fields: {
      fieldFraction: true,
      label: true,
      fieldAngleDeg: true,
      usable: true,
      minRelativeTangentialImageHeight: true,
      maxRelativeTangentialImageHeight: true,
      minRelativeSagittalImageHeight: true,
      maxRelativeSagittalImageHeight: true,
      centroidTangentialImageHeight: true,
      centroidSagittalImageHeight: true,
      rmsRadiusMm: true,
      rmsRadiusUm: true,
      tangentialSpanUm: true,
      sagittalSpanUm: true,
      tailDirection: true,
      tailSkewRatio: true,
      sagittalToTangentialRatio: true,
      points: { index: true, tangentialImageHeight: true, sagittalImageHeight: true, weight: true },
    },
  },
} as const;

const foldedComaAccounting = {
  reference: true,
  obstructedSampleCount: true,
  straySampleCount: true,
  clippedSampleCount: true,
  blockedSampleCount: true,
  unaimedSampleCount: true,
} as const;
const foldedComaFan = { ...foldedComaAccounting, outerPairPupilFraction: true, evenOuterDeltaMm: true } as const;
const foldedComaSpot = { ...foldedComaAccounting, sampleCount: true } as const;
const foldedComaReply = {
  meridionalComa: { ...comaReply.meridionalComa, ...foldedComaFan },
  sagittalComa: { ...comaReply.sagittalComa, ...foldedComaFan },
  pointCloudPreview: {
    ...comaReply.pointCloudPreview,
    fields: { ...comaReply.pointCloudPreview.fields, ...foldedComaSpot },
  },
} as const satisfies Fields<FullResults["computeComaAnalysis"]>;

// Explicit selections keep new engine diagnostics from silently growing worker replies.
const replyFields = {
  computeBokehPreviewPair: { infinity: bokehGrid, nearFocus: bokehGrid },
  computeComaAnalysis: comaReply,
  computePerspectiveFocusAnalysis: {
    usableSampleCount: true,
    samples: {
      ...signedField,
      fieldAngleDeg: true,
      sensorBlur: { rmsRadiusMm: true },
      ...fieldFocus,
      bokeh: {
        centroidSagittalMm: true,
        centroidTangentialMm: true,
        mechanicalTransmission: true,
        brightnessCharacter: true,
        usable: true,
        points: { index: true, sagittalOffset: true, tangentialOffset: true, weight: true },
      },
    },
  },
  computePerspectiveFieldAberrations: {
    fieldCurvature: {
      usableSampleCount: true,
      sharedFocusShiftHalfRangeMm: true,
      maxAbsAstigmaticDifferenceMm: true,
      samples: { ...signedField, tangential: fieldFocus, sagittal: fieldFocus, astigmaticDifferenceMm: true },
    },
    coma: {
      usableSampleCount: true,
      sharedSpotHalfRangeMm: true,
      samples: {
        ...signedField,
        fieldAngleDeg: true,
        sampleCount: true,
        usableSampleCount: true,
        centroidSagittalMm: true,
        centroidTangentialMm: true,
        rmsRadiusMm: true,
        sagittalSpanMm: true,
        tangentialSpanMm: true,
        tailDirection: true,
        tailSkewRatio: true,
        usable: true,
        rays: {
          sourceIndex: true,
          pupilUv: true,
          status: true,
          sagittalOffsetMm: true,
          tangentialOffsetMm: true,
          weight: true,
        },
      },
    },
  },
  computePerspectiveChromaticAnalysis: {
    channels: true,
    referenceChannel: true,
    usableSampleCount: true,
    samples: {
      ...signedField,
      fieldAngleDeg: true,
      focusSpreadMm: true,
      maxTransverseSeparationMm: true,
      channels: {
        channel: true,
        status: true,
        actualSensorPoint: true,
        // The missing-channel readout only tests whether focus was found.
        sensorRelativeFocus: {},
        transverseToReference: { uMm: true, vMm: true },
        focusRelativeToReferenceMm: true,
        rayFan: {
          usableSampleCount: true,
          samples: { sourceIndex: true, status: true, pupilFraction: true, tangentialOffsetMm: true },
        },
      },
    },
  },
  computePerspectiveDistortionAnalysis: {
    vertical: {
      requestedSensorUv: { v: true },
      status: true,
      compositionDisplacement: verticalDisplacement,
      ...residual,
    },
    grid: { uCoordinates: true, rows: { ...signedField, zeroPoseIdeal: true, poseIdeal: true, actual: true } },
    summary: {
      top: residual,
      bottom: residual,
      usableCount: true,
      requestedCount: true,
      opticalResidual: { rmsMm: true, maxMm: true },
    },
  },
  computePerspectivePupilAnalysis: {
    intrinsic: {
      entrance: { semiDiameterMm: true, zRelativeToStopMm: true },
      exit: { semiDiameterMm: true, zRelativeToLastSurfaceMm: true, telecentric: true },
    },
    samples: { ...signedField, entrance: apparentPupil, exit: apparentPupil },
  },
  computePerspectiveVignettingAnalysis: {
    zeroMovementCenterReference: { throughput: { absoluteTransmittedFlux: true } },
    samples: {
      ...signedField,
      transmittedGeometricFactorNormalizedToZeroCenter: true,
      throughput: { absoluteGeometricTransmission: true, absoluteTransmittedFlux: true },
      activeToZeroRatio: { transmittedGeometricFactor: true },
    },
  },
} as const satisfies { [M in AnalysisMethod]?: Fields<FullResults[M]> };

type ReplyFields = typeof replyFields;
type ComaFull = FullResults["computeComaAnalysis"];
type ComaSpot = NonNullable<ComaFull["pointCloudPreview"]>;
type ComaFanReply<Fan, S> =
  | (Selected<NonNullable<Fan>, S> & Partial<Selected<NonNullable<Fan>, typeof foldedComaFan>>)
  | null;
type ComaSpotReply = Selected<ComaSpot["fields"][number], typeof comaReply.pointCloudPreview.fields> &
  Partial<Selected<ComaSpot["fields"][number], typeof foldedComaSpot>>;
type ComaReply = {
  meridionalComa: ComaFanReply<ComaFull["meridionalComa"], typeof comaReply.meridionalComa>;
  sagittalComa: ComaFanReply<ComaFull["sagittalComa"], typeof comaReply.sagittalComa>;
  pointCloudPreview:
    | (Pick<ComaSpot, "sharedSpotHalfRangeMm" | "usableFieldCount"> & { fields: ComaSpotReply[] })
    | null;
};
type WorkerResults = {
  [K in AnalysisMethod]: K extends "computeComaAnalysis"
    ? ComaReply
    : K extends keyof ReplyFields
      ? Selected<FullResults[K], ReplyFields[K]>
      : FullResults[K];
} & { computeDiagramLocaSpread: ReturnType<typeof computeDiagramLocaSpread> };
export type AnalysisWorkerMethod = keyof WorkerResults;
export type AnalysisResult<M extends AnalysisWorkerMethod> = WorkerResults[M];

export type BokehPreviewPair = AnalysisResult<"computeBokehPreviewPair">;
export type BokehPreviewResult = NonNullable<BokehPreviewPair["infinity"]>;
export type BokehFieldResult = BokehPreviewResult["fields"][number];
export type MeridionalComaResult = NonNullable<AnalysisResult<"computeComaAnalysis">["meridionalComa"]>;
export type SagittalComaResult = NonNullable<AnalysisResult<"computeComaAnalysis">["sagittalComa"]>;
export type ComaPointCloudPreviewResult = NonNullable<AnalysisResult<"computeComaAnalysis">["pointCloudPreview"]>;
export type ComaPointCloudPreviewFieldResult = ComaPointCloudPreviewResult["fields"][number];
export type PerspectiveFocusAnalysis = AnalysisResult<"computePerspectiveFocusAnalysis">;
export type PerspectiveFocusFieldSample = PerspectiveFocusAnalysis["samples"][number];
export type PerspectiveFieldAberrationAnalysis = AnalysisResult<"computePerspectiveFieldAberrations">;
export type PerspectiveComaFieldSample = PerspectiveFieldAberrationAnalysis["coma"]["samples"][number];
export type PerspectiveComaRaySample = PerspectiveComaFieldSample["rays"][number];
export type PerspectiveFieldCurvatureSample = PerspectiveFieldAberrationAnalysis["fieldCurvature"]["samples"][number];
export type PerspectiveChromaticAnalysis = AnalysisResult<"computePerspectiveChromaticAnalysis">;
export type PerspectiveChromaticFieldSample = PerspectiveChromaticAnalysis["samples"][number];
export type PerspectiveChromaticChannelSample = PerspectiveChromaticFieldSample["channels"][number];
export type PerspectiveChromaticRayFanSample = PerspectiveChromaticChannelSample["rayFan"]["samples"][number];
export type PerspectivePupilAnalysis = AnalysisResult<"computePerspectivePupilAnalysis">;
export type PerspectiveVignettingAnalysis = AnalysisResult<"computePerspectiveVignettingAnalysis">;
export type PerspectiveDistortionAnalysis = AnalysisResult<"computePerspectiveDistortionAnalysis">;
export type PerspectiveDistortionSample = PerspectiveDistortionAnalysis["grid"]["rows"][number][number];

type FieldSelection = true | { readonly [key: string]: FieldSelection };
function selectFields(value: unknown, selection: FieldSelection): unknown {
  if (selection === true || value == null) return value;
  if (Array.isArray(value)) return value.map((item: unknown) => selectFields(item, selection));
  const source = value as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(selection)) {
    if (Object.hasOwn(source, key)) result[key] = selectFields(source[key], selection[key]);
  }
  return result;
}

/**
 * Project the optical result before either delivery path exposes it to a view.
 * @param method - accessor that produced the full result
 * @param result - original result from the settled analysis context
 * @returns the values used by the accessor's views, preserving sample order and nulls
 */
export function projectAnalysisResult<M extends AnalysisMethod>(method: M, result: FullResults[M]): AnalysisResult<M> {
  const selections: Partial<Record<AnalysisMethod, FieldSelection>> = replyFields;
  const selection =
    method === "computeComaAnalysis" && (result as ComaFull).folded ? foldedComaReply : (selections[method] ?? true);
  return selectFields(result, selection) as AnalysisResult<M>;
}

/**
 * Keep each accessor paired with its own reply shape on both execution paths.
 * @param context - memoized optical accessors for this state
 * @param method - the accessor requested by the view
 * @returns the projected reply for that accessor
 */
export function computeAnalysisResult<M extends AnalysisMethod>(
  context: Pick<AnalysisComputationContext, "sectionAvailability" | "perspectiveTraceContext"> & AnalysisAccessors,
  method: M,
): AnalysisResult<M> {
  const sections = JOB_SECTIONS[method].map(context.sectionAvailability);
  const refusal = sections.find((section) => section.unsupportedPath);
  const combinedPerspectiveField = method === "computePerspectiveFieldAberrations";
  // The perspective field job serves two independently displayed sections.
  if (refusal?.reason && (!combinedPerspectiveField || sections.every((section) => section.unsupportedPath))) {
    throw new AnalysisSectionUnavailableError(refusal.section, refusal.reason);
  }
  const trace = context.perspectiveTraceContext;
  // Reopening a section for centered optics does not enable full moved-path tracing.
  if (combinedPerspectiveField && trace?.pose.active && trace.state.traceGeometry.traversal.kind === "generalized") {
    throw new AnalysisSectionUnavailableError(
      "field-curvature",
      "Fixed-sensor field analysis is not available for this optical path while tilt or shift is active.",
    );
  }
  const accessors: AnalysisAccessors = context;
  return projectAnalysisResult(method, accessors[method]());
}
