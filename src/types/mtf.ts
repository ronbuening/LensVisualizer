/** Explicit inputs and serializable outputs for simulated, image-space lens MTF. */
import type {
  FiniteConjugate,
  RefractiveIndexReferenceLine,
  SourceOmission,
  CorrectedSourceErratum,
} from "./optics.js";

/** One aperture or zoom station in a UI sweep; null reserves a pending or withheld point. */
export interface MtfSweepSample {
  fNumber: number;
  focalLengthMm?: number;
  zoomT?: number;
  edgeOverview?: boolean;
  edge?: MtfResult["sweepEdge"];
  stationFieldReference?: boolean;
  limitations?: readonly MtfDataLimitation[];
  notes?: readonly MtfNote[];
  blocked?: boolean;
  error?: string;
  result: MtfResult | null;
}

/** Aperture-only callers share the sweep sample contract. */
export type MtfApertureSample = MtfSweepSample;

/**
 * `geometric` sums ray landings; `diffraction` shears the traced pupil against itself and weights each overlap by the
 * rays' landing errors, which adds the diffraction of the actual aperture.
 */
export type MtfMethod = "geometric" | "diffraction";
export type MtfTargetMode = "sensor-parallel" | "scheimpflug";

export interface MtfTilt {
  tiltDeg: number;
  /** Signed mechanical pivot depth from the original sensor plane. */
  pivotOffsetMm: number;
  mode: MtfTargetMode;
}

/** Camera coordinates relative to the authored sensor center, y down and z imageward.
 * Finite points satisfy normalY*y + normalZ*z + distanceMm = 0. */
export type MtfTargetPlane =
  | { kind: "infinity" }
  | { kind: "unavailable" }
  | {
      kind: "plane";
      normalY: number;
      normalZ: number;
      distanceMm: number;
      angleDeg: number;
      /** Scheimpflug only: f / sin(tilt), from the lens to the line the plane of focus pivots about. */
      hingeDistanceMm?: number;
      /** Scheimpflug with the axial object at infinity: the plane runs parallel to the lens axis. */
      parallelToAxis?: true;
    };

export type MtfSpectrum = "reference" | "cdf" | "photopic" | "single";
/**
 * `auto` keeps the authored image plane unless it is inconsistent with the prescription's own paraxial focus, then
 * uses best axial focus; `design` and `best-axial` always apply their plane.
 */
export type MtfFocusMode = "auto" | "design" | "best-axial";
/** Largest pupil grid side a request may refine to; refinement always starts coarser. */
export type MtfGridCap = 32 | 64 | 128 | 256;
export type MtfUnavailableReason =
  | "unsupported-path"
  | "active-movement"
  | "finite-conjugate-unavailable"
  | "invalid-input"
  | "unverified-scale"
  | "mixed-reference"
  | "spectral-data-unavailable"
  | "method-unavailable"
  | "chief-ray-failed"
  | "aim-failed"
  | "trace-failed"
  | "empty-pupil"
  | "vignetted"
  | "outside-modeled-field";

/** Shared spectral interval covered by every supported glass tier (g through C), in nm. */
export const MTF_MIN_WAVELENGTH_NM = 435.8;
export const MTF_MAX_WAVELENGTH_NM = 656.3;

/** A single-line request must carry its physical wavelength through storage and worker transport. */
type MtfSpectrumOptions =
  | { spectrum: "single"; wavelengthNm: number }
  | { spectrum: Exclude<MtfSpectrum, "single">; wavelengthNm?: number };

/** Missing prerequisites within the unsupported-path refusal. */
export type MtfUnsupportedPathReason =
  | "fisheye-projection"
  | "folded-path"
  | "annular-aperture"
  | "diffractive-surface"
  | "blocking-surface"
  | "tilted-image-plane"
  | "non-forward-image-plane";

/** Method-specific settings; physical aperture comes from AnalysisRequest. */
export type MtfRequestOptions = Omit<
  MtfOptions,
  "pupilSemiDiameterMm" | "stopSemiDiameterMm" | "spectrum" | "wavelengthNm"
> &
  MtfSpectrumOptions;

/** Resolved inputs used by the MTF kernels and the serializable worker protocol. */
export type MtfOptions = MtfCommonOptions & MtfSpectrumOptions;

interface MtfCommonOptions {
  method: MtfMethod;
  pupilSemiDiameterMm: number;
  stopSemiDiameterMm: number;
  movementActive?: boolean;
  targetMode?: MtfTargetMode;
  /** Add the infinity boundary and resolve narrow real-subject intervals on a full signed scan. */
  sampleTargetBoundary?: boolean;
  /** Sample lens-relative radii to the farthest corner of the physical frame. */
  fieldMap?: boolean;
  /** Frame side a field-map shift acts along; the short side when omitted. */
  mapShiftSide?: MtfMapShiftSide;
  /** Radial fractions 0..1, including map radii, or signed fractions −1..1 for a shifted centerline. */
  fieldFractions?: readonly number[];
  frequenciesPerMm?: readonly number[];
  /** Largest pupil grid side; refinement starts at 16 and never exceeds 256. */
  maxGridSize?: MtfGridCap;
  /** Image plane for every field. Required: the engine has no default, so scripts and the tab cannot disagree. */
  focus: MtfFocusMode;
  /** Explicit shift from the authored plane, in mm; overrides focus selection but keeps its diagnostic. */
  heldFocusShiftMm?: number;
}

/** One sampled wavelength and its incident (pre-throughput) intensity weight. */
export interface MtfSpectralLine {
  wavelengthNm: number;
  weight: number;
}

/** Why one element's glass data cannot supply indices across the spectrum. */
export type MtfGlassGap =
  | { class: "high-vd-no-partial"; reference: RefractiveIndexReferenceLine; vd: number }
  | { class: "e-line-no-catalog" | "no-abbe" | "unusable-measured-span" };

/** Statements about a request or a result that need no values. */
export type MtfPlainNoteCode =
  | MtfUnsupportedPathReason
  /* Refused requests. */
  | "active-movement"
  | "physical-frame"
  | "tilt-diffraction"
  | "tilt-map"
  | "target-undefined"
  | "target-unreachable"
  | "folded-diffraction"
  | "obstructed-diffraction"
  | "both-geometric"
  | "folded-finite-distance"
  | "finite-station-required"
  | "documented-station-required"
  | "invalid-wavelength"
  | "invalid-request"
  | "focus-mode-required"
  | "unknown-method"
  | "unverified-scale"
  | "mixed-references"
  /* What the model assumes. */
  | "authored-simulation"
  | "circular-iris"
  | "excluded-effects"
  | "convergence-scope"
  | "isotropic-point"
  | "references-converted"
  | "cdf-estimate"
  | "photopic-estimate"
  | "catalog-proxies"
  | "folded-shift-sign"
  | "geometric-method"
  | "diffraction-method"
  /* One field's outcome. */
  | "waiting"
  | "converged"
  | "unconverged"
  | "no-frequency-in-band"
  | "phase-unresolved"
  | "second-comparison-needed"
  | "no-chief-ray"
  | "no-field-reference"
  | "no-chief-ray-at-height"
  | "no-rays-at-height"
  | "too-little-pupil"
  | "launch-plane-sampling"
  | "chief-ray-clipped"
  | "open-border";

/**
 * One statement about an MTF request or result: a code and the values its sentence needs. The engine runs in a worker,
 * which cannot see the page's language, so `mtfNoteText` holds the sentences.
 */
export type MtfNote =
  | { code: MtfPlainNoteCode }
  | { code: "spectrum-unavailable" | "spectrum-fallback"; spectrum: MtfSpectrum; gap: MtfGlassGap }
  /** Glasses whose dispersion is estimated; `partialLine` of them have measured indices but no g index. */
  | {
      code: "dispersion-estimated" | "glasses-estimated";
      glasses: number;
      partialLine: number;
      references: RefractiveIndexReferenceLine[];
    }
  | { code: "cylindrical-image" | "curved-image"; radiusMm: number }
  | { code: "scale"; designMm: number; marketingMm: number }
  | { code: "single-line-estimate"; wavelengthNm: number }
  /** Samples no ray could be aimed at, by reason; `chief` is set when the stop-centre ray failed too. */
  | {
      code: "aim-failed";
      cells: number;
      wavelengthNm: number;
      samples: Partial<Record<MtfAimFailure, number>>;
      chief: MtfAimFailure | null;
    }
  | { code: "outside-model" | "outside-annulus"; edgeHeightMm: number }
  /** `errorBound` limits the MTF error from the omitted flux; null for diffraction, which has no bound. */
  | {
      code: "unresolved-samples";
      samples: number;
      inBeam: number;
      fluxFraction: number;
      errorBound: number | null;
      folded: boolean;
    }
  | { code: "too-much-unresolved"; inBeam: number; fluxFraction: number }
  | { code: "samples-off-beam" | "off-path"; samples: number }
  | { code: "straddling-pairs"; share: number }
  | { code: "phase-undersampled" | "phase-unconfirmed"; frequency: number }
  | { code: "no-finer-curve"; gridSize: number; failedSize: number; failure: MtfNote[] };

/** Why no ray could be aimed at a pupil sample; the aimer's `AimedPupilUnaimedReason`. */
export type MtfAimFailure = "aim-not-converged" | "stop-unreachable" | "trace-failed";

/** Failures of a calculation that the reader can act on; any other error keeps its own text. */
export type MtfErrorCode =
  | "held-plane-not-finite"
  | "held-plane-outside-legs"
  | "held-plane-before-last-surface"
  | "worker-failed";

/** Frame side a shift acts along: the short side is rise and fall with the camera level. */
export type MtfMapShiftSide = "short" | "long";

/**
 * Physical capture rectangle. The optical axis is −shiftMm from the centre along the short side, or along
 * the long side when stated (see `mtfMapAxis`).
 */
export interface MtfMapFrame {
  widthMm: number;
  heightMm: number;
  shiftMm: number;
  shiftSide?: "long";
}

export interface MtfSupport {
  available: boolean;
  reason: MtfUnavailableReason | null;
  /** All applicable unsupported-path prerequisites in stable display order; absent for other results. */
  pathReasons?: readonly MtfUnsupportedPathReason[];
  /** What the result is, or every reason there is none. */
  message: MtfNote[];
  referenceWavelengthNm: number;
  /**
   * Trace with anchored per-wavelength indices instead of the authored reference indices:
   * true for spectral runs and for mixed d/e references that need physical conversion.
   */
  useResolvedReference: boolean;
  /** Actual wavelengths used, reference line first; incident weights precede throughput normalization. */
  spectralLines: MtfSpectralLine[];
  conjugate?: FiniteConjugate;
  tilt?: MtfTilt;
  /**
   * Signed scan along the frame's longer side, held upright in the movement's plane. Positive shift moves
   * the lens up, positive sensor height runs down.
   */
  shiftedSensor?: { shiftMm: number; halfHeightMm: number };
  fieldMap?: MtfMapFrame;
  limitations: MtfNote[];
}

/** Image-height axis shared by every field of one result. */
export interface MtfFieldGeometry {
  /** Radial extent in mm: format corner, modeled edge, or farthest shifted sensor endpoint. */
  referenceHeightMm: number;
  /**
   * Largest charted height, capped at the reference: where the chief ray passes every authored clear aperture,
   * extended toward a declared format corner for as long as any of the beam still reaches the image.
   */
  modeledEdgeHeightMm: number;
  /** Chief-ray field angle at the modeled edge, in degrees; its chief reaches `modeledEdgeHeightMm`. */
  modeledEdgeAngleDeg: number;
  /** Largest height whose chief ray itself passes every clear aperture, capped at the reference; never past the edge. */
  chiefEdgeHeightMm: number;
  /** Chief-ray field angle at `chiefEdgeHeightMm`, in degrees. */
  chiefEdgeAngleDeg: number;
  basis: "format-corner" | "modeled-edge" | "shifted-sensor" | "field-map";
  /** Near-axis image height per unit launch slope of the annulus pair, in mm. */
  annularPlateScaleMm?: number;
}

/** Image plane used for the result, with the axial best-focus diagnostic. */
export interface MtfFocus {
  requestedMode: MtfFocusMode;
  /** Plane actually applied to every field. */
  mode: Exclude<MtfFocusMode, "auto"> | "held";
  /** Plane shift from the authored image plane applied to every field, in mm (positive along the authored image-plane normal). */
  appliedShiftMm: number;
  /** Axial best-focus shift from the authored plane; null when the axial bundle could not be scored. */
  bestAxialShiftMm: number | null;
  /** Mean axial geometric MTF over the focus-scoring frequencies at the authored plane and at best focus. */
  designScore: number | null;
  bestScore: number | null;
  /** Prescription paraxial focus minus the authored image plane, in mm; null for finite conjugates and generalized paths. */
  imagePlaneOffsetMm: number | null;
  /** True when that offset exceeds `MTF_IMAGE_PLANE_DEPTHS` depths of focus. */
  imagePlaneInconsistent: boolean;
}

/**
 * The clear aperture that vignettes the chart's axial marginal ray. The same trace supplies the working f-number;
 * the chart header names a clip beside the marked f-number.
 */
export interface MtfAxialVignetting {
  /** Label of the surface that stops the marginal ray. */
  surfaceLabel: string;
  /** True when the ray is stopped before it reaches the stop. */
  beforeStop: boolean;
}

/** What a lens's data lacks for the chart on screen; see `assessMtfDataLimitations`. */
export type MtfDataLimitationKind = MtfDataLimitationFacts["kind"];

/** What each kind of data limitation says about the lens; `mtfLimitationText` holds the sentences. */
export type MtfDataLimitationFacts =
  | { kind: "reference-only"; spectrum: MtfSpectrum; gap: MtfGlassGap; referenceWavelengthNm: number }
  | {
      kind: "estimated-dispersion";
      spectrum: MtfSpectrum;
      /** Names of the estimated elements, with a mounted converter's listed apart. */
      lensElements: string[];
      converterElements: string[];
      converterMounted: boolean;
      /** Estimated elements that have measured red/blue indices but no g index. */
      partialLine: number;
      glasses: number;
      references: RefractiveIndexReferenceLine[];
    }
  /** Paraxial focus minus the authored plane, in mm. */
  | { kind: "image-plane"; offsetMm: number; refocused: boolean }
  | {
      kind: "short-field";
      edgeHeightMm: number;
      referenceHeightMm: number;
      physicalFrame?: boolean;
      uncharted: number;
      fields: number;
      annular: boolean;
    }
  | { kind: "scale"; designMm: number; marketingMm: number }
  | { kind: "incomplete-prescription"; omissions: readonly SourceOmission[] }
  | { kind: "estimated-apertures"; measured: boolean }
  | { kind: "source-erratum"; errata: readonly CorrectedSourceErratum[] }
  | { kind: "source-inconsistent"; notes: string[] }
  | { kind: "folded-model"; disc: { label: string; radiusMm: number } | null; innerRadiusMm: number | null }
  | { kind: "traced-scale"; tracedMm: number; declaredMm: number };

/** One data gap or note that qualifies a chart. */
export type MtfDataLimitation = MtfDataLimitationFacts & {
  /** True when the chart stays behind the warning until the reader dismisses it; false for a note beside it. */
  blocking: boolean;
  /** Aperture or focal length the limitation belongs to, in a sweep. */
  station?: string;
};

export type MtfFieldStatus = "converged" | "unconverged" | "unavailable" | "pending";

export interface MtfFieldResult {
  fieldFraction: number;
  /** Signed position on the sensor centerline in mm, including pending and unavailable shifted fields. */
  sensorHeightMm?: number;
  /** Requested radial image height in mm; null when no field axis could be established. */
  targetImageHeightMm: number | null;
  /** Chief-ray field angle that reaches the target, in degrees. */
  fieldAngleDeg: number | null;
  /** Radial chief-ray landing height on the analyzed image plane, in mm. */
  imageHeightMm: number | null;
  sagittal: number[];
  tangential: number[];
  status: MtfFieldStatus;
  reason: MtfUnavailableReason | null;
  /** What the status means here, in reading order. */
  message: MtfNote[];
  /** Qualifications that keep a result usable, e.g. pupil samples that could not be aimed or traced. */
  notes: MtfNote[];
  /**
   * Where the pupil is sampled: `stop`, positions evenly spaced on the real aperture stop (OpticStudio with ray aiming,
   * CODE V); `launch-plane`, equal cells on the launch plane, kept for a field launched from the bounding sphere.
   */
  pupilSampling: "stop" | "launch-plane";
  /** Cells across the stop's diameter (across the beam's larger dimension on the launch plane). */
  gridSize: number;
  validRays: number;
  blockedRays: number;
  /** Subclasses of blocked rays on a generalized path. */
  designPathBlocks?: { obstructed: number; vignetted: number; offPath: number };
  /** Aimed samples whose full trace failed or never reached the image plane. */
  failedRays: number;
  /** Stop samples no ray could be aimed at. */
  unaimedRays: number;
  /** Unaimed or failed samples beside the transmitted beam (the row or column neighbour of a transmitted cell). */
  unresolvedInBeamRays: number;
  /**
   * Share of the beam's flux carried by the unaimed and failed samples beside it, which the field is judged by; the
   * normalized geometric OTF error is at most twice this. The diffraction estimate does not account for this flux
   * and has no established error bound for its omission. Samples that touch no transmitted cell are counted but
   * not in it.
   */
  unknownFluxFraction: number;
  /** Largest change between the last two grids at or below the convergence band. */
  maxDelta: number | null;
  /** Highest reported frequency through which every change stays within tolerance. */
  convergedThroughLpMm: number | null;
  /** The final two grids verify a lower band, though the full phase check failed at higher frequencies. */
  partialConvergence?: true;
  /**
   * Response the same traced pupil would give with no aberration, per frequency and weighted across the spectrum
   * like the curves; null for geometric MTF, which has no diffraction limit.
   */
  diffractionLimit: { sagittal: number[]; tangential: number[] } | null;
}

export interface MtfResult {
  /** Selected overview edge on a restricted worker request; ordinary requests leave it absent. */
  sweepEdge?: { fieldFraction: number; imageHeightMm: number | null };
  method: MtfMethod;
  spectrum: MtfSpectrum;
  support: MtfSupport;
  tiltedScan?: {
    axisHeightMm: number;
    target: MtfTargetPlane;
    /** Real side of a Scheimpflug plane that crosses infinity in the frame, in signed sensor mm. */
    targetSpan?: { min: number; max: number };
  };
  frequenciesPerMm: number[];
  fields: MtfFieldResult[];
  geometry: MtfFieldGeometry | null;
  focus: MtfFocus | null;
  /** Physical object used by the chart; null for an unsupported request. Distances use the authored station's reference. */
  conjugate:
    | { kind: "infinity" }
    | { kind: "finite"; objectDistanceMm: number; distanceReference: FiniteConjugate["distanceReference"] }
    | null;
  /** 1 / (2 n′ sin θ′) of the real axial stop-rim ray at the first spectral line; null when it cannot pass or trace. */
  workingFNumber: number | null;
  /** Signed on-axis chief image height / small object height on the applied image plane; null at infinity or on failure. */
  magnification: number | null;
  /** Where the axial marginal ray is vignetted; null when it is not, or when the request is unsupported. */
  axialVignetting: MtfAxialVignetting | null;
}
