/**
 * Aberration analysis types — shared result shapes and sampling constants for display tabs.
 *
 * Defines the stable data contract between pure aberration calculations and React analysis components.
 */

import {
  DEFAULT_ORTHOGONAL_PUPIL_FAN_SAMPLE_COUNT,
  FULL_FIELD_FRACTIONS,
  PREVIEW_FIELD_FRACTIONS,
  uniformFieldFraction,
} from "../sampling.js";
import type { ChromaticChannel } from "../../../types/optics.js";
import type { AimedPupilUnaimedReason } from "../pupils/aimedPupil.js";
import type { SphericalUnavailableReason } from "../reasons.js";

/** A real-ray profile sample, located by its fraction of the active stop radius. */
export type SAProfilePoint =
  | { fraction: number; reference?: undefined; transverseSaMm: number }
  | { fraction: number; reference: "annulus-zone"; longitudinalSaMm: number };

/** Standardized on-axis blur character derived from traced defocus disks. */
export interface SphericalAberrationBlurCharacterSample {
  radialProfile: BokehRadialProfile;
  brightnessCharacter: BokehBrightnessCharacter;
  centerToRimRatio: number;
}

/** Front/rear on-axis blur character preview tied to the current SA state. */
export type SphericalAberrationBlurCharacterResult =
  | { unavailableReason: SphericalUnavailableReason }
  | {
      defocusOffsetMm: number;
      frontDefocus: SphericalAberrationBlurCharacterSample;
      rearDefocus: SphericalAberrationBlurCharacterSample;
    };

/** Axial crossings and a forward landing at the least-squares plane are independent. */
type LongitudinalSA =
  | {
      marginalFraction: number;
      marginalRealIntercept: number;
      longitudinalSaMm: number;
      longitudinalSaUm: number;
      unavailableReason?: undefined;
    }
  | {
      marginalFraction: null;
      marginalRealIntercept: null;
      longitudinalSaMm: null;
      longitudinalSaUm: null;
      unavailableReason: SphericalUnavailableReason;
    };

type BestFocusSpread =
  | {
      bestFocusZ: number;
      bestFocusShiftMm: number;
      bestFocusRmsMm: number;
      bestFocusRmsUm: number;
      bestFocusPeakMm: number;
      bestFocusPeakUm: number;
      bestFocusUnavailableReason?: undefined;
    }
  | {
      bestFocusZ: null;
      bestFocusShiftMm: null;
      bestFocusRmsMm: null;
      bestFocusRmsUm: null;
      bestFocusPeakMm: null;
      bestFocusPeakUm: null;
      bestFocusUnavailableReason: SphericalUnavailableReason;
    };

/** Fractions refer to the active stop radius. Crossings and plane positions are global z in mm. */
type SphericalAberrationMetrics = LongitudinalSA &
  BestFocusSpread & {
    currentPlaneRmsMm: number;
    currentPlaneRmsUm: number;
    currentPlanePeakMm: number;
    currentPlanePeakUm: number;
    imagePlaneZ: number;
    validSampleCount: number;
    /** Profile zones with no ray aimed at their stop fraction on either side. */
    unaimedZoneCount: number;
    /** Profile zones whose ray a rim ahead of the stop blocks on either side (vignetted there). */
    blockedZoneCount: number;
  };

export type SphericalAberrationResult = SphericalAberrationMetrics &
  (
    | {
        reference?: undefined;
        nearAxisFraction: number;
        nearAxisRealIntercept: number | null;
        nearAxisImageHeight: number;
      }
    | {
        reference: "annulus-zone";
        innerStopHeightMm: number;
        outerStopHeightMm: number;
        datumStopHeightMm: number;
        datumFocusZ: number | null;
        innerZoneFocusZ: number | null;
      }
  );

/** Additional ray accounting for folded traces or an annulus-pair reference. */
export interface ComaRayAccounting {
  reference?: "annulus-pair";
  obstructedSampleCount?: number;
  straySampleCount?: number;
}

interface ComaFanOuterPair {
  /** Positive stop-radius fraction of the matched pair. Null when no equal-radius pair survives. */
  outerPairPupilFraction?: number | null;
  /** Mean intercept of the outermost surviving equal-radius pair minus the annulus reference, in mm. */
  evenOuterDeltaMm?: number | null;
}

/** One dense pupil sample for the meridional coma view. */
export interface MeridionalComaSample {
  index: number;
  pupilFraction: number;
  /** Launch height of the traced ray in mm; NaN for an unaimed sample. */
  launchHeight: number;
  imageHeight: number | null;
  relativeImageHeight: number | null;
  /** Rejected after aiming, including obstruction and stray paths in folded fans. */
  clipped: boolean;
  /** Why no ray could be aimed at this sample's stop position, or null. */
  unaimedReason: AimedPupilUnaimedReason | null;
}

/** Dense meridional coma analysis result for the current lens state. */
export interface MeridionalComaResult extends ComaRayAccounting, ComaFanOuterPair {
  fieldFraction: number;
  fieldAngleDeg: number;
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  /** Samples no ray could be aimed at the stop for; neither traced nor clipped. */
  unaimedSampleCount: number;
  /** Clipped samples whose rays a rim ahead of the stop blocked before they could reach their stop position. */
  blockedSampleCount: number;
  centerIntercept: number;
  minIntercept: number;
  maxIntercept: number;
  minRelativeIntercept: number;
  maxRelativeIntercept: number;
  spanMm: number;
  spanUm: number;
  /** Positive minus negative intercept, using the surviving endpoints or the matched annular pair. */
  signedOuterDeltaMm: number | null;
  signedOuterDeltaUm: number | null;
  /** Negative endpoint intercept, in mm. */
  lowerIntercept: number;
  upperIntercept: number;
  lowerRelativeIntercept: number;
  upperRelativeIntercept: number;
  samples: MeridionalComaSample[];
}

/** One sample point in the sagittal coma fan. */
export interface SagittalComaSample {
  index: number;
  pupilFraction: number;
  /** Sagittal launch coordinate of the traced ray in mm; NaN for an unaimed sample. */
  launchX: number;
  imageX: number | null;
  relativeImageX: number | null;
  /** Rejected after aiming, including obstruction and stray paths in folded fans. */
  clipped: boolean;
  /** Why no ray could be aimed at this sample's stop position, or null. */
  unaimedReason: AimedPupilUnaimedReason | null;
}

/** Dense sagittal coma analysis result for the current lens state. */
export interface SagittalComaResult extends ComaRayAccounting, ComaFanOuterPair {
  fieldFraction: number;
  fieldAngleDeg: number;
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  /** Samples no ray could be aimed at the stop for; neither traced nor clipped. */
  unaimedSampleCount: number;
  /** Clipped samples whose rays a rim ahead of the stop blocked before they could reach their stop position. */
  blockedSampleCount: number;
  centerIntercept: number;
  minIntercept: number;
  maxIntercept: number;
  minRelativeIntercept: number;
  maxRelativeIntercept: number;
  spanMm: number;
  spanUm: number;
  /** Positive minus negative intercept, using the surviving endpoints or the matched annular pair. */
  signedOuterDeltaMm: number | null;
  signedOuterDeltaUm: number | null;
  /** Negative endpoint intercept, in mm. */
  lowerIntercept: number;
  upperIntercept: number;
  lowerRelativeIntercept: number;
  upperRelativeIntercept: number;
  samples: SagittalComaSample[];
}

/** One field sample for the representative coma preview grid. */
export interface ComaPreviewFieldResult extends ComaRayAccounting {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  /** Samples no ray could be aimed at the stop for; neither traced nor clipped. */
  unaimedSampleCount: number;
  /** Clipped samples whose rays a rim ahead of the stop blocked before they could reach their stop position. */
  blockedSampleCount: number;
  chiefIntercept: number;
  minRelativeIntercept: number;
  maxRelativeIntercept: number;
  samples: Array<MeridionalComaSample & { relativeImageHeight: number | null }>;
  usable: boolean;
}

/** Shared representative coma preview data for the current lens state. */
export interface ComaPreviewResult {
  fieldFractions: readonly number[];
  fields: ComaPreviewFieldResult[];
  sharedRelativeHalfRangeMm: number;
  usableFieldCount: number;
}

/** One real circular-pupil sample in the 2D coma point cloud, centered on the chief ray. */
export interface ComaPointCloudPoint {
  index: number;
  sourceSampleIndex: number;
  tangentialImageHeight: number;
  sagittalImageHeight: number;
  weight: number;
}

/** Coarse direction of asymmetric coma energy relative to the field edge. */
export type ComaTailDirection = "toward-edge" | "toward-center" | "balanced";

/** One field tile in the real 2D coma point-cloud preview grid. */
export interface ComaPointCloudPreviewFieldResult extends ComaRayAccounting {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  /** Samples no ray could be aimed at the stop for; neither traced nor clipped. */
  unaimedSampleCount: number;
  /** Clipped samples whose rays a rim ahead of the stop blocked before they could reach their stop position. */
  blockedSampleCount: number;
  chiefIntercept: number;
  minRelativeTangentialImageHeight: number;
  maxRelativeTangentialImageHeight: number;
  minRelativeSagittalImageHeight: number;
  maxRelativeSagittalImageHeight: number;
  centroidTangentialImageHeight: number;
  centroidSagittalImageHeight: number;
  rmsRadiusMm: number;
  rmsRadiusUm: number;
  /** Radii about the centroid enclosing 50 % and 80 % of the traced energy; null below ten usable rays. Geometric. */
  ee50RadiusUm: number | null;
  ee80RadiusUm: number | null;
  tangentialSpanMm: number;
  tangentialSpanUm: number;
  sagittalSpanMm: number;
  sagittalSpanUm: number;
  centroidOffsetMm: number;
  centroidOffsetUm: number;
  tailDirection: ComaTailDirection;
  tailSkewRatio: number;
  sagittalToTangentialRatio: number;
  points: ComaPointCloudPoint[];
  usable: boolean;
}

/** Shared real 2D coma point-cloud preview data for the current lens state. */
export interface ComaPointCloudPreviewResult {
  fieldFractions: readonly number[];
  fields: ComaPointCloudPreviewFieldResult[];
  sharedTangentialHalfRangeMm: number;
  sharedSagittalHalfRangeMm: number;
  sharedSpotHalfRangeMm: number;
  usableFieldCount: number;
}

/** Shared coma analysis bundle for the current lens state. */
export interface ComaAnalysisResult {
  /** Selects the folded worker projection even when the detail field has no result. */
  pathAccounting?: true;
  meridionalComa: MeridionalComaResult | null;
  sagittalComa: SagittalComaResult | null;
  pointCloudPreview: ComaPointCloudPreviewResult | null;
}

/** Per-channel chromatic focus shift at a single field position. */
export interface ChromaticFieldShift {
  channel: ChromaticChannel;
  tangentialShiftMm: number;
  sagittalShiftMm: number;
}

/**
 * Why a field has no real-ray focus: a fan could not be traced, fewer than three rays of a fan survive, or a fan's
 * survivors do not reach a quarter of the stop radius on both sides of the chief ray (coma would read as defocus).
 */
export type FieldCurvatureDiagnosticGap = "trace-failed" | "too-few-rays" | "one-sided-fan";

/** One field sample in the field-curvature / astigmatism sweep. */
export interface FieldCurvatureFieldResult {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  chiefImageHeight: number;
  tangentialBestFocusZ: number;
  sagittalBestFocusZ: number;
  petzvalBestFocusZ: number;
  tangentialShiftMm: number;
  sagittalShiftMm: number;
  petzvalShiftMm: number;
  astigmaticDifferenceMm: number;
  astigmaticDifferenceUm: number;
  /**
   * On a curved image surface, its z at the chief ray's landing less the vertex z, in mm. Shifts above are measured
   * from the surface there; a flat plane at the vertex sits at −imageSurfaceSagMm. Absent for a flat image.
   */
  imageSurfaceSagMm?: number;
  diagnosticTangentialBestFocusZ?: number;
  diagnosticSagittalBestFocusZ?: number;
  diagnosticTangentialShiftMm?: number;
  diagnosticSagittalShiftMm?: number;
  diagnosticAstigmaticDifferenceMm?: number;
  diagnosticAstigmaticDifferenceUm?: number;
  /** Set when a usable field has no real-ray focus: why the diagnostic values above are absent. */
  diagnosticUnavailableReason?: FieldCurvatureDiagnosticGap;
  chromaticFieldShifts: ChromaticFieldShift[] | null;
  usable: boolean;
}

/** Shared field-curvature and astigmatic-difference analysis for the current lens state. */
export interface FieldCurvatureResult {
  fieldFractions: readonly number[];
  curveFieldFractions: readonly number[];
  fields: FieldCurvatureFieldResult[];
  curveFields: FieldCurvatureFieldResult[];
  usableFieldCount: number;
  imagePlaneZ: number;
  sharedFocusShiftHalfRangeMm: number;
  maxAstigmaticDifferenceMm: number;
  maxAstigmaticDifferenceUm: number;
  /** Folded results require a usable 100% sample for either edge shift. */
  edgeTangentialShiftMm: number | null;
  edgeSagittalShiftMm: number | null;
  chromaticFocusSpreadMm: number | null;
}

/** Near-axis real-ray fraction used as the spherical-aberration reference baseline. */
export const NEAR_AXIS_REAL_FRAC = 0.1;

/** Dense pupil sweep count for the meridional coma view. Must remain odd to include the chief ray sample. */
export const ORTHOGONAL_PUPIL_FAN_SAMPLE_COUNT = DEFAULT_ORTHOGONAL_PUPIL_FAN_SAMPLE_COUNT;
/** Meridional coma fan sample count, kept equal to the orthogonal fan count for chart symmetry. */
export const MERIDIONAL_COMA_SAMPLE_COUNT = ORTHOGONAL_PUPIL_FAN_SAMPLE_COUNT;

/** Fixed equal-area circular pupil pattern reused by real 2D coma preview sampling. */
export const COMA_PREVIEW_CIRCULAR_PUPIL_RING_SAMPLES = [1, 8, 16, 24, 32, 40] as const;
/** Total number of circular-pupil samples in the coma point-cloud preview. */
export const COMA_PREVIEW_POINT_CLOUD_SAMPLE_COUNT = COMA_PREVIEW_CIRCULAR_PUPIL_RING_SAMPLES.reduce(
  (sum, count) => sum + count,
  0,
);

/** Fixed field positions shown in the representative coma preview grid. */
export const COMA_PREVIEW_FIELD_FRACTIONS = PREVIEW_FIELD_FRACTIONS;

/** Fixed field positions shown in the field-curvature / astigmatism chart. */
export const FIELD_CURVATURE_FIELD_FRACTIONS = FULL_FIELD_FRACTIONS;
/** Dense field fractions used for smooth field-curvature curve rendering. */
export const FIELD_CURVATURE_CURVE_FIELD_FRACTIONS = Array.from({ length: 17 }, (_, index) =>
  uniformFieldFraction(index, 17),
);

/* ── Bokeh preview constants & types ── */

/** Fixed field positions shown in the bokeh preview grids. */
export const BOKEH_PREVIEW_FIELD_FRACTIONS = PREVIEW_FIELD_FRACTIONS;

/** Dense circular pupil ring pattern for bokeh tracing (~3× denser than coma). */
export const BOKEH_CIRCULAR_PUPIL_RING_SAMPLES = [1, 12, 24, 36, 48, 60, 72, 84] as const;
/** Total number of circular-pupil samples in a bokeh footprint trace. */
export const BOKEH_POINT_COUNT = BOKEH_CIRCULAR_PUPIL_RING_SAMPLES.reduce((sum, count) => sum + count, 0);

/** Resolution of the 2D density heatmap grid per bokeh tile. */
export const BOKEH_DENSITY_GRID_SIZE = 64;
/** Number of annular bins used for center/rim bokeh brightness classification. */
export const BOKEH_RADIAL_PROFILE_BIN_COUNT = 12;

/** Coarse center-to-rim brightness character for a bokeh footprint. */
export type BokehBrightnessCharacter = "edge-bright" | "center-bright" | "neutral";

/** One traced ray sample in the bokeh point cloud, relative to the chief ray. */
export interface BokehPoint {
  index: number;
  /** Sagittal (X) offset from chief ray on the defocused plane (mm). */
  sagittalOffset: number;
  /** Tangential (Y) offset from chief ray on the defocused plane (mm). */
  tangentialOffset: number;
  /** Normalized pupil radius (0–1) — preserved for future aperture blade masking. */
  pupilRadius: number;
  /** Pupil azimuth in radians — preserved for future aperture blade masking. */
  pupilAzimuth: number;
  /** Equal-area pupil weighting multiplied by the traced bulk-material transmission. */
  weight: number;
}

/** One surviving pupil sample used to visualize mechanical vignetting. */
export interface BokehPupilSample {
  index: number;
  xFraction: number;
  yFraction: number;
  pupilRadius: number;
  pupilAzimuth: number;
  /** Equal-area geometric pupil weight; optical absorption is deliberately excluded. */
  weight: number;
}

/** Surviving pupil footprint after mechanical clipping. */
export interface BokehPupilFootprint {
  samples: BokehPupilSample[];
  transmission: number;
  centroidSagittal: number;
  centroidTangential: number;
  spanSagittal: number;
  spanTangential: number;
  shiftRadius: number;
  /** 1 = circular, smaller values = stronger cat's-eye asymmetry. */
  catEyeAspect: number;
}

/** One annular sample in the circularized blur brightness profile. */
export interface BokehRadialProfileBin {
  innerRadiusFraction: number;
  outerRadiusFraction: number;
  radiusFraction: number;
  density: number;
  energyFraction: number;
}

/** Circularized blur brightness profile derived from traced image-plane points. */
export interface BokehRadialProfile {
  bins: BokehRadialProfileBin[];
  centerDensity: number;
  rimDensity: number;
}

/** One field tile in the bokeh preview grid. */
export interface BokehFieldResult {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  totalRays: number;
  passedRays: number;
  /** Rays no launch could be aimed at the stop for; left out of `transmission`, and a field with any is flagged. */
  unaimedRays: number;
  /** Vignetted rays stopped by a rim ahead of the stop before reaching their stop position. */
  blockedRays: number;
  points: BokehPoint[];
  centroidSagittal: number;
  centroidTangential: number;
  rmsRadiusMm: number;
  maxRadiusMm: number;
  /** Fraction of rays that survived vignetting (0–1). */
  transmission: number;
  pupilFootprint: BokehPupilFootprint;
  radialProfile: BokehRadialProfile;
  brightnessCharacter: BokehBrightnessCharacter;
  centerToRimRatio: number;
  usable: boolean;
}

/** Single bin in a 2D density heatmap (reusable for any point-cloud visualization). */
export interface BokehDensityCell {
  /** Center X of the bin in mm. */
  x: number;
  /** Center Y of the bin in mm. */
  y: number;
  /** Normalized density (0–1, where 1 = maximum density in the grid). */
  density: number;
}

/** Result for one bokeh grid (infinity or near focus). */
export interface BokehPreviewResult {
  label: string;
  /** Signed along the final beam, positive downstream (rear). NaN when the footprint has no focus fit. */
  defocusDeltaMm: number;
  fields: BokehFieldResult[];
  sharedHalfRangeMm: number;
  usableFieldCount: number;
}

/** Paired bokeh preview: infinity-source and near-source grids. */
export interface BokehPreviewPair {
  infinity: BokehPreviewResult | null;
  nearFocus: BokehPreviewResult | null;
}

/** Future: aperture blade shape configuration for polygonal bokeh rendering. */
export interface ApertureBladeConfig {
  bladeCount: number;
  /** 0 = straight edges (polygon), 1 = perfectly circular (no effect). */
  roundedness: number;
}
