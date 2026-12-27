/**
 * Type definitions for the optics engine: surfaces, elements, lens data,
 * runtime lens objects, ray-trace results, and diagram geometry.
 */

/* ── Numeric construction and legacy V1 data types; authored V2 types live in lensDataV2.ts ── */

import type { ImageFormatId, LensMountId } from "../utils/catalog/lensTaxonomy.js";
import type { AsphericCoefficients } from "./asphericSchema.js";
import type { SurfaceDispersion } from "./dispersion.js";
import type { FocusV2Input } from "./lensDataV2.js";
import type { RearPlateIdentity, SensorStackPolicyData, SensorStackSimulation } from "./sensorStack.js";
import type { AttachedTeleconverterInfo } from "./teleconverter.js";

/** One sparse coefficient in a rotationally symmetric optical-path polynomial W(h). */
export interface RadialPhaseTerm {
  /** Radial exponent p in W(h) = sum(Cp * h^p). */
  radialPower: number;
  /** Optical-path coefficient Cp in mm^(1-p), with h expressed in millimeters. */
  coefficient: number;
}

/** Geometric-ray model of one authored diffraction order on a rotationally symmetric surface. */
export interface DiffractivePhaseSurface {
  kind: "radial-polynomial";
  referenceWavelengthNm: number;
  diffractionOrder: number;
  terms: RadialPhaseTerm[];
}

/** A circular mask in the air interval following its host. Offsets increase imageward. */
export interface AirAperture {
  label: string;
  from: "current" | "next";
  offsetMm: number;
  /** Clear radius in mm, fixed or one value per zoom station. */
  sd: number | readonly number[];
}

export interface SurfaceData {
  label: string;
  R: number;
  d: number;
  nd: number;
  sd: number;
  innerSd?: number;
  /** Effective radius at the exact hit, independent of the drawn cap. */
  clearSd?: number;
  airAperture?: AirAperture;
  /** Depth of a flat rim cut from the vertex in mm; see `RimCut` in `optics/geometry/rimCut.ts`. */
  rimCutDepthMm?: number;
  /** Source of a rim cut's depth; absent on an inferred cut. */
  rimCutDepthSource?: string;
  /** Outer drawn semi-diameter of a vertical rim extension in mm; `sd` remains the clear aperture. */
  rimExtensionSd?: number;
  elemId: number;
  stopPlacement?: "inside-element";
  interaction?: SurfaceInteraction;
  diffractive?: DiffractivePhaseSurface;
  /** Set only by `expandCanonicalRearPlates()`; authored data must not use it. Traced, never drawn. */
  synthetic?: SyntheticOpticsKind;
  /**
   * `false` only on a rear plate with a generated rim, set by `expandCanonicalRearPlates()`; never authored.
   * Such a surface never clips a ray or limits the field, and its `sd` serves only as an envelope extent.
   */
  clips?: false;
}

/** Marker for engine-generated optics that participate in tracing but are hidden from drawing and element UI. */
export type SyntheticOpticsKind = "rearPlate";

/**
 * Source-documented plane-parallel plate behind the last lens surface — sensor cover glass, IR/low-pass stack, or a
 * rear filter. `buildLens()` expands each plate into two flat refracting surfaces so every trace and analysis sees
 * it, while the diagram and element lists do not. When present, the last authored surface's `d` is the physical gap
 * to the first plate (not an air-equivalent back focus).
 */
export interface RearPlateData {
  /** Source designation such as "CG", "FL" or "LPF" (documentation and tooltips only). */
  label?: string;
  /** Physical plate thickness in mm. */
  thicknessMm: number;
  nd: number;
  vd: number;
  /** Catalog glass label resolved exactly like an element's `glass`. */
  glass?: string;
  indexReference?: RefractiveIndexReferenceLine;
  dPgF?: number;
  nC?: number;
  nF?: number;
  ng?: number;
  /** Physical air gap after this plate in mm. A scheduled final gap uses its first thickness here. */
  gapAfterMm: number;
  /** Published clear semi-diameter; omitted plates get a non-clipping generated value. */
  sd?: number;
  /** Source citation, e.g. "US 2019/0000000 A1, Table 1 surfaces 27–28". */
  source?: string;
  /** What the plate physically is and whose part it is. Metadata alone: it never changes a trace. */
  identity?: RearPlateIdentity;
}

export type SurfaceIncidentSide = "front" | "rear" | "both";
export type SurfaceInactiveSideBehavior = "ignore" | "block";
export type SurfaceInteractionType = "refract" | "reflect" | "block";
export type MirrorKind = "first-surface" | "second-surface";

export interface SurfaceInteraction {
  type: SurfaceInteractionType;
  incidentSide?: SurfaceIncidentSide;
  inactiveSide?: SurfaceInactiveSideBehavior;
  mirrorKind?: MirrorKind;
  normal?: ImagePlaneNormal;
}

export interface ImagePlaneNormal {
  z: number;
  y: number;
}

export interface ImagePlaneData {
  z: number;
  y?: number;
  normal?: ImagePlaneNormal;
  label?: string;
}

export interface ResolvedImagePlane {
  z: number;
  y: number;
  normal: ImagePlaneNormal;
  label: string;
}

/**
 * Shape of a curved image surface: a curved sensor, film gate or focal surface. The shape alone; the vertex sits where
 * a flat image plane would (the last gap, or `opticalPath.imagePlane`). See LENS_DATA_SPEC.md, Image Surface.
 */
export interface ImageSurfaceData {
  /** Signed vertex radius in mm; the centre of curvature lies at vertex + R·n̂ along the image-plane normal. */
  R: number;
  /** Conic and polynomial terms, as on a surface. Not with `cylindrical`. */
  asphere?: Partial<AsphericCoefficients>;
  /** A circular cylinder: curved across one side of the frame, straight along the other. Needs `catalog.imageFormat`. */
  cylindrical?: true;
  /** The frame side a cylinder curves along; `"long"` when left out, as film gates curve along the film. */
  curvedAlong?: "long" | "short";
  /** Half-height in mm the surface is drawn and validated over; analyses do not clip at it. */
  sd: number;
  /** Source citation, e.g. "JP 2019-000000 A, Table 1 image surface". */
  source?: string;
}

/**
 * An image surface as the engine receives it. `section` names the frame direction a cylinder is drawn and analysed
 * along (`"long"` when left out); written only by `withImageSurfaceSection()`, never authored.
 */
export interface ResolvedImageSurfaceData extends ImageSurfaceData {
  section?: ImageSurfaceSection;
}

/** A frame direction a cylindrical image surface can be viewed along. */
export type ImageSurfaceSection = "long" | "short" | "corner";

export interface OpticalPathData {
  mode?: "sequential" | "auto";
  surfaceOrder?: string[];
  imagePlane?: ImagePlaneData;
  maxInteractions?: number;
}

export interface ResolvedOpticalPath {
  mode: "sequential" | "auto";
  surfaceOrder: number[] | null;
  surfaceLabels: string[] | null;
  maxInteractions: number;
}

export type FoldedPathTraceTermination =
  | "image-plane"
  | "explicit-path-complete"
  | "no-next-surface"
  | "trace-failure"
  | "clipped"
  | "loop-detected"
  | "max-interactions"
  | "sequential-return";

export type FoldedPathClipReason =
  | "air-aperture"
  | "semi-diameter"
  | "inner-hole"
  | "block-surface"
  | "inactive-side-block"
  | "intersection-failure"
  | "total-internal-reflection"
  | "non-propagating-diffraction-order"
  | "loop-detected"
  | "max-interactions";

export type FoldedPathAutoSkipReason = "intersection-failed" | "passive-same-index" | "self-hit" | "non-forward-hit";

export interface FoldedPathAutoCandidateSkip {
  surfaceIdx: number;
  surfaceLabel: string;
  reason: FoldedPathAutoSkipReason;
  failureReason?: string | null;
  t?: number;
}

export interface FoldedPathAutoStepDiagnostics {
  step: number;
  skippedCandidates: FoldedPathAutoCandidateSkip[];
}

export interface FoldedPathClipEvent {
  surfaceIdx: number | null;
  surfaceLabel: string | null;
  reason: FoldedPathClipReason;
  failureReason?: string | null;
}

export interface FoldedPathTraceDiagnostics {
  expectedPathMode: ResolvedOpticalPath["mode"];
  expectedSurfaceLabels: string[] | null;
  maxInteractions: number;
  hitSurfaceIndexes: number[];
  hitSurfaceLabels: string[];
  finalMedium: number;
  reachedImagePlane: boolean;
  imagePlaneLabel: string | null;
  terminalSurfaceIndex: number;
  terminalSurfaceLabel: string | null;
  clipped: boolean;
  failureReason: string | null;
  terminationReason: FoldedPathTraceTermination;
  clipEvents: FoldedPathClipEvent[];
  autoSteps: FoldedPathAutoStepDiagnostics[];
  loopDetected: boolean;
  loopKey: string | null;
}

/* Derived from the single-source schema in asphericSchema.ts; re-exported
 * here so existing `types/optics.js` imports keep working. */
export type { AsphericCoefficients } from "./asphericSchema.js";

/** Spectral reference used by an element's authored refractive index and Abbe number. */
export type RefractiveIndexReferenceLine = "d" | "D" | "e";

export interface ElementData {
  id: number;
  name: string;
  /** Optional patent/source identifier shown beneath the element in the diagram. */
  diagramLabel?: string;
  /** Source-backed front/rear aperture ratio limit; defaults to 3. Does not relax rim or crossing checks. */
  maxSdRatio?: number;
  label: string;
  type: string;
  nd: number;
  vd?: number;
  /**
   * Spectral reference for the authored `nd` / `vd` fields. Defaults to the
   * helium d line; use `"D"` for historical sodium nD / νD, or `"e"` for ne / νe.
   */
  indexReference?: RefractiveIndexReferenceLine;
  /** Historical source-line uncertainty; displays source coordinates without claiming d/D/e identity. Does not alter tracing. */
  indexReferenceNote?: string;
  fl?: number;
  glass?: string;
  role?: string;
  /** Beer-Lambert intensity absorption coefficient in inverse millimeters. */
  absorptionCoefficientPerMm?: number;
  apd?: "patent" | "inferred" | false;
  apdNote?: string;
  cemented?: string;
  /** Partial dispersion deviation from the normal line (P_g,F − P_g,F_normal). Drives APO behavior. */
  dPgF?: number;
  /** Measured refractive index at the C line (656.3 nm), when published. */
  nC?: number;
  /** Measured refractive index at the F line (486.1 nm), when published. */
  nF?: number;
  /** Measured refractive index at the g line (435.8 nm), when published. */
  ng?: number;
  /** Explicit physical span for elements that contain optically neutral internal surfaces such as an embedded stop. */
  fromSurface?: string;
  toSurface?: string;
  /**
   * Set only by `expandCanonicalRearPlates()`; synthetic elements feed dispersion lookup, never drawing or lists.
   */
  synthetic?: SyntheticOpticsKind;
}

export interface AnnotationData {
  text: string;
  fromSurface: string;
  toSurface: string;
}

export interface ResolvedAnnotation {
  text: string;
  fromSurface: number;
  toSurface: number;
}

/** Camera-fixed axial reference used to make perspective-control tilt geometry deterministic. */
export interface TiltPivot {
  /** Pivot coordinates are expressed in the camera frame, whose image plane remains fixed. */
  frame: "camera";
  /**
   * `mechanical-axis` is a directly sourced physical rotation axis.
   * `patent-principal-point-guidance` is a patent-directed optical design target, not a measured
   * production hinge. `rear-vertex-fallback` is a deterministic geometry fallback.
   */
  basis: "mechanical-axis" | "patent-principal-point-guidance" | "rear-vertex-fallback";
  /** Signed axial offset from the fixed image plane in mm; negative values lie objectward. */
  zOffsetFromImagePlaneMm: number;
}

export interface PerspectiveControlConfig {
  /** A [0, 0] range disables that movement axis for shift-only or tilt-only lenses. */
  shiftRangeMm: [number, number];
  tiltRangeDeg: [number, number];
  shiftStepMm?: number;
  tiltStepDeg?: number;
  /** Required by validation whenever tilt has non-zero travel; omitted for shift-only lenses. */
  tiltPivot?: TiltPivot;
}

export interface RectilinearProjectionConfig {
  kind: "rectilinear";
  fullFieldDeg?: number;
  maxTraceFieldDeg?: number;
}

export type ProjectionZoomValue = number | number[];

export interface FisheyeEquidistantProjectionConfig {
  kind: "fisheye-equidistant";
  focalLengthMm: ProjectionZoomValue;
  fullFieldDeg: ProjectionZoomValue;
  imageCircleMm?: ProjectionZoomValue;
  maxTraceFieldDeg?: ProjectionZoomValue;
}

export interface FisheyeEquisolidProjectionConfig {
  kind: "fisheye-equisolid";
  focalLengthMm: ProjectionZoomValue;
  fullFieldDeg: ProjectionZoomValue;
  imageCircleMm?: ProjectionZoomValue;
  maxTraceFieldDeg?: ProjectionZoomValue;
}

export type LensProjectionConfig =
  | RectilinearProjectionConfig
  | FisheyeEquidistantProjectionConfig
  | FisheyeEquisolidProjectionConfig;

export interface AberrationControlConfig {
  label: string;
  description?: string;
  minLabel?: string;
  /** Optional centered/default position at control value 0; enables signed -1..1 travel. */
  centerLabel?: string;
  maxLabel?: string;
  step?: number;
  var: Record<string, AberrationVarRange>;
  varLabels?: [string, string][];
}

export interface ResolvedAberrationControlConfig extends Omit<AberrationControlConfig, "var" | "varLabels"> {
  varByIdx: Record<number, AberrationVarRange>;
  varLabels: [number, string][];
}

/** Variable gap range for prime lenses: one thickness per normalized focus position. */
export type PrimeVarRange = [number, number, ...number[]];

/** Variable gap for zoom lenses: one focus-thickness vector per zoom position. */
export type ZoomVarRange = PrimeVarRange[];

/** Variable gap: prime or zoom */
export type VarRange = PrimeVarRange | ZoomVarRange;

/** Aberration-control positions: legacy [normal, maximum] or centered [minimum, center, maximum]. */
export type AberrationPositionRange = [number, number] | [number, number, number];

/** Aberration-control positions for a prime, or one position tuple per zoom position. */
export type AberrationVarRange = AberrationPositionRange | AberrationPositionRange[];

/** Links complete prescriptions that represent switchable optical states of one catalog lens. */
export interface OpticalConfigurationData {
  /** Stable family identifier shared by every prescription in the switchable set. */
  groupKey: string;
  /** Compact user-facing toggle label, such as "TC OUT" or "TC IN". */
  label: string;
  /** Deterministic left-to-right toggle order. */
  order: number;
}

/** Explicit source-backed finite configuration; interpolation never establishes a new conjugate. */
export interface FiniteConjugate {
  /** Authored coordinate. Zero certifies the far or sole fixed state on a finite-only lens. */
  focusT: number;
  zoomT: number;
  objectDistanceMm: number;
  distanceReference: "first-surface" | "image-plane";
  /**
   * Magnitude of the magnification the source prints for this state, as printed ("0.50", "1/10", "1:2"). Present
   * only when the source prints no object distance and `objectDistanceMm` is solved from the prescription. On a
   * teleconverter-composed lens it stays the bare host's print, which the converter multiplies.
   */
  sourceMagnification?: string;
  /** Publication/embodiment/table or other evidence establishing both distance and focus spacings. */
  source: string;
}

/** Which authored zoom/focus stations the cited source tabulates; see LENS_DATA_SPEC.md § Published Stations. */
export interface PublishedStations {
  /** Source-published indices into `zoomPositions`. Omitted: every authored station. Zoom only. */
  zoom?: number[];
  /**
   * Explicit source-published indices into `focusPositions`, shared or per zoom station. Index 0 may be listed
   * for a far or fixed state. For infinity-inclusive lenses, index 0 is implied at each published station.
   */
  focus?: number[] | number[][];
}

/**
 * Evidence a source erratum may cite. Five kinds are internal to the cited document (`source-reprint` is the
 * document's own second printing of the same table); `family-publication` is another publication of the same
 * application that prints the corrected value. An MTF chart is never one.
 */
export type SourceErratumEvidence =
  | "source-summary"
  | "sibling-example"
  | "source-reprint"
  | "aberration-figure"
  | "claims"
  | "family-publication";

/** A value the source prints that contradicts the source's own data and is corrected in this file. */
export interface CorrectedSourceErratum {
  status: "corrected";
  /** Label of the surface the value belongs to. */
  surface: string;
  /** `asph` coefficient key (`K`, `A4`, …) or surface field (`R`, `d`, `nd`). */
  field: string;
  /** Value as the source prints it. */
  printed: number;
  /** Value this file carries instead. */
  applied: number;
  /** At least two independent kinds. */
  evidence: SourceErratumEvidence[];
  note: string;
}

/** A contradiction inside the source whose cause is not isolated; the file keeps the printed values. */
export interface UnresolvedSourceErratum {
  status: "unresolved";
  note: string;
}

export type SourceErratum = CorrectedSourceErratum | UnresolvedSourceErratum;

/** A source-definition gap addressed by a documented assumption or stand-in. */
export interface SourceOmission {
  /** Unpublished asphere coefficients, individual blank terms taken as zero, or an interpreted governing equation. */
  kind: "asphere-coefficients" | "asphere-term" | "asphere-equation";
  /** Authored surface labels, including any aspherical suffix. */
  surfaces: string[];
  /** What is missing and how it is modeled; name the blank coefficients for asphere-term. */
  note: string;
}

/** Evidence for the lens's clear semi-diameters; absence makes no claim about their origin. */
export type SemiDiameterSource = "source-table" | "figure-measured" | "heuristic";

/** The numerical example of the cited publication a file transcribes; see LENS_DATA_SPEC.md § Patent metadata. */
export interface PatentExample {
  /** The source's designation in Title Case ("Example 6", "Table IV"), or "Sole example" for an unnumbered one. */
  label: string;
  /** The comparable token `label` gives ("6", "4", "2-1"); `null` only for "Sole example". */
  id: string | null;
}

/**
 * A published secondary work that prints the prescription: a book, treatise, journal article or teaching text that is
 * neither a patent nor its manufacturer's own document. A lens with one is a literature reconstruction; see
 * LENS_DATA_SPEC.md § Literature reconstructions.
 */
export interface LiteratureSource {
  /** The work's authors, romanized, one complete personal name each, in title-page order. */
  authors: string[];
  /** The title as printed, in its original language. */
  title: string;
  /** Year of the edition used. */
  year: number;
  publisher?: string;
  place?: string;
  /** Where the prescription is printed, as the work numbers it: `"p. 250, Fig. 100"`. */
  locator: string;
  /** A stable https link to the scan used, page-anchored where possible. */
  url?: string;
  /** The earlier work the publication says it took the data from, when it names one. */
  after?: string;
}

/** Complete lens data object (after defaults merging) */
export interface LensData {
  /** Optional UTC publication timestamp for a replacement model; otherwise derived from Git history. */
  publishedAt?: string;
  key: string;
  /** null explicitly records an unconfirmed manufacturer; omission retains name inference. */
  maker?: string | null;
  name: string;
  subtitle?: string;
  specs?: string[];
  focalLengthMarketing?: number | [number, number];
  focalLengthDesign?: number | [number, number];
  apertureMarketing?: number;
  apertureDesign?: number;
  /** The maker's minimum focus distance in metres where it differs from `closeFocusM`; `[wide, tele]` on a zoom. */
  closeFocusMarketing?: number | [number, number];
  lensMounts?: LensMountId[];
  imageFormat?: ImageFormatId;
  /** Published circular image diameter, independent of any assumed projection law. */
  imageCircleMm?: number;
  /** Source patent publication or grant identifier, including jurisdiction and kind code when published. */
  patentNumber?: string;
  /** The numerical example of `patentNumber` the file transcribes. */
  patentExample?: PatentExample;
  /** Inventors named by the source patent, in source order; empty when the patent names none. */
  patentAuthors?: string[];
  /** Organizational assignees or applicants named by the source patent; empty when no organization is named. */
  patentAssignees?: string[];
  /** The organization that issued a non-patent manufacturer source; never beside `patentNumber`. */
  sourceIssuer?: string;
  /** The published secondary work that prints a literature reconstruction; never beside patent metadata or an issuer. */
  sourceLiterature?: LiteratureSource;
  patentYear?: number;
  /** Departures from, and unresolved contradictions in, the source's printed values; see LENS_DATA_SPEC.md. */
  sourceErrata?: SourceErratum[];
  sourceOmissions?: SourceOmission[];
  sdSource?: SemiDiameterSource;
  elementCount?: number;
  groupCount?: number;
  visible?: boolean;
  opticalConfiguration?: OpticalConfigurationData;
  /** The lens takes dedicated (non-universal) rear teleconverters made for one of its mounts. */
  acceptsTeleconverters?: boolean;
  /** Written only by `attachTeleconverter()` on a composed host + converter system; never authored. */
  attachedTeleconverter?: AttachedTeleconverterInfo;
  perspectiveControl?: PerspectiveControlConfig;
  projection?: LensProjectionConfig;
  opticalPath?: OpticalPathData;
  aberrationControl?: AberrationControlConfig;
  nominalFno?: number | number[];
  closeFocusM: number;
  /** Finite-only range. Keyframe 0 is the far or sole fixed state. */
  focusRange?: FocusV2Input["range"];
  /** Object-to-image close distances at the authored zoom stations, in metres. */
  zoomCloseFocusM?: number[];
  /** Object-to-image far distances at the authored zoom stations, in metres. */
  zoomFarFocusM?: number[];
  /** Published physical iris semi-diameters in mm, one per source zoom station. */
  zoomStopSemiDiameters?: number[];
  /**
   * How a zoom's wide-open iris follows the zoom. Omitted or `"from-nominal-fno"`: each station's radius is traced
   * from its nominal f-number. `"fixed-iris"`: the first station's radius is kept at every station.
   */
  zoomApertureModel?: "from-nominal-fno" | "fixed-iris";
  focusStep: number;
  /** End of the aperture slider: the largest f-number at any zoom position. */
  maxFstop: number;
  /** Maker's largest f-number at `[wide, tele]`, where they differ; `maxFstop` is the larger. */
  maxFstopRange?: [number, number];
  apertureStep: number;
  fstopSeries: number[];
  elements: ElementData[];
  surfaces: SurfaceData[];
  /** Source-documented rear plates, ordered lens → image; see `RearPlateData`. */
  rearPlates?: RearPlateData[];
  /** Reviewed relation to camera sensor glass; absent on an unreviewed lens. Never changes a trace. */
  sensorStack?: SensorStackPolicyData;
  /** Curved image surface; absent for a flat image. */
  imageSurface?: ResolvedImageSurfaceData;
  asph?: Record<string, AsphericCoefficients>;
  var?: Record<string, VarRange>;
  varLabels?: [string, string][];
  /** Normalized focusT coordinates for each authored focus thickness; defaults to [0, 1]. */
  focusPositions?: number[];
  finiteConjugates?: FiniteConjugate[];
  /** Source provenance for authored stations. Infinity is implied only when `focusRange` is absent. */
  publishedStations?: PublishedStations;
  groups?: AnnotationData[];
  doublets?: AnnotationData[];
  zoomPositions?: number[];
  zoomStep?: number;
  zoomLabels?: string[];
  focusDescription?: string;
  svgW: number;
  svgH: number;
  scFill: number;
  yScFill: number;
  maxRimAngleDeg: number;
  gapSagFrac: number;
  maxAspectRatio: number;
  lensShiftFrac?: number;
  rayFractions: number[];
  rayLeadFrac: number;
  offAxisFieldFrac: number;
  offAxisFractions: number[];
  /** Number of aperture blades (future: polygonal bokeh rendering). */
  apertureBlades?: number;
  /** Blade roundedness 0–1 (future: 0 = straight polygon, 1 = circular). */
  apertureBladeRoundedness?: number;
}

/** Fields the schema's catalog defaults supply (`src/optics/prescription/defaults.ts`) — optional in raw lens data files */
type DefaultedFields =
  | "rayFractions"
  | "rayLeadFrac"
  | "offAxisFieldFrac"
  | "offAxisFractions"
  | "svgW"
  | "svgH"
  | "scFill"
  | "maxRimAngleDeg"
  | "gapSagFrac"
  | "maxAspectRatio"
  | "focusStep"
  | "apertureStep"
  | "maxFstop";

/** Archived V1 file shape before defaults merging; current .data.ts files use LensDataV2Input. */
export type LensDataInput = Omit<
  LensData,
  DefaultedFields | "attachedTeleconverter" | "focusRange" | "zoomFarFocusM" | "maxFstopRange"
> &
  Partial<Pick<LensData, DefaultedFields>>;

/** Entrance pupil data */
export interface EntrancePupil {
  epSD: number;
  yRatio: number;
}

/**
 * What sizes a lens's wide-open stop (`src/optics/state/apertureStop.ts`).
 * - `"f-number"`: the rule, paraxial EPD = F/N at the marked wide-open N of the current zoom position;
 * - `"schedule"`: the published station radii (`zoomStopSemiDiameters`), interpolated between stations;
 * - `"fixed-iris"`: one iris, the rule's radius at the first zoom station, kept at every zoom;
 * - `"authored"`: the stop surface's own `sd` (folded systems and stops inside an element).
 * Stopped-down f-numbers follow the rule on every lens, never opening past the wide-open stop.
 */
export type ApertureStopRule = "f-number" | "schedule" | "fixed-iris" | "authored";

/** Element span: [elementId, frontSurfaceIndex, rearSurfaceIndex] */
export type ElementSpan = [number, number, number];

/**
 * Per-surface spectral data carried on the runtime lens for chromatic tracing.
 * All fields are optional; the chromatic engine consults them in preference
 * order before falling back to the Abbe-only approximation.
 */
export interface SurfaceSpectral {
  dPgF?: number;
  nC?: number;
  nF?: number;
  ng?: number;
}

/** Frozen runtime lens object returned by buildLens() */
export interface RuntimeLens {
  /** Original canonical prescription, before synthetic rear-plate expansion. */
  readonly source: import("../optics/types.js").CanonicalLens;
  /** Composition metadata is outside authored prescription semantics. */
  readonly attachedTeleconverter?: LensData["attachedTeleconverter"];
  /** What a simulated camera stack did to the source prescription; absent on every source prescription. */
  readonly sensorStackSimulation?: SensorStackSimulation;
  readonly S: SurfaceData[];
  readonly N: number;
  /** Drawable element spans; synthetic rear plates are excluded. */
  readonly ES: ElementSpan[];
  /** Displayable elements; synthetic rear plates are excluded (they remain in the compiled elements). */
  readonly elements: ElementData[];
  /** Index of the last authored (non-synthetic) surface — the rear lens vertex for back-focus readouts. */
  readonly lastLensSurfaceIdx: number;
  readonly asphByIdx: Record<number, AsphericCoefficients>;
  readonly varByIdx: Record<number, VarRange>;
  readonly vdByIdx: Record<number, number>;
  readonly spectralByIdx: Record<number, SurfaceSpectral>;
  readonly indexByIdx: Record<number, SurfaceDispersion>;
  readonly varLabels: [number, string][];
  readonly groups: ResolvedAnnotation[];
  readonly doublets: ResolvedAnnotation[];
  readonly perspectiveControl: PerspectiveControlConfig | null;
  readonly aberrationControl: ResolvedAberrationControlConfig | null;
  readonly projection: LensProjectionConfig;
  readonly opticalPath: ResolvedOpticalPath;
  readonly imagePlane: ResolvedImagePlane;
  /** Curved image surface at the image plane; null for a flat image. */
  readonly imageSurface: import("../optics/types.js").ImageSurfaceShape | null;
  readonly isFoldedOptics: boolean;
  readonly stopIdx: number;
  readonly stopPhysSD: number;
  readonly EFL: number;
  readonly apertureReferenceFocalLength: number;
  readonly EP: EntrancePupil;
  readonly B: number;
  readonly FOPEN: number;
  readonly halfField: number;
  /**
   * Half-field within which off-axis ray bundles physically traverse the lens
   * without clipping, with a safety margin applied. Equal to `halfField` for
   * most rectilinear lenses (scaled by `TRACING_SAFETY_FACTOR`); for fisheyes
   * it's the slope-launch-bisected coverage (much smaller than the declared
   * projection halfField). Diagram ray rendering uses this so off-axis traces
   * land safely on the image plane.
   */
  readonly tracingHalfField: number;
  readonly petzvalSum: number;
  readonly totalTrack: number;
  readonly maxSD: number;
  readonly svgW: number;
  readonly svgH: number;
  readonly SC: number;
  readonly YSC: number;
  readonly maxRimSin: number;
  readonly maxRimTan: number;
  readonly gapSagFrac: number;
  readonly gridPitch: number;
  readonly gridCount: number;
  readonly lyDoublet: number;
  readonly lyImgLine: number;
  readonly lyImgLabel: number;
  readonly lyElemNum: number;
  readonly lyVdBadge: number;
  readonly lyGroup: number;
  readonly lyStoPad: number;
  readonly lensShiftFrac: number;
  readonly rayFractions: number[];
  readonly rayHeights: number[];
  readonly rayLead: number;
  readonly bladeStubFrac: number;
  readonly stopHousingSD: number;
  readonly offAxisFieldDeg: number;
  readonly offAxisFieldFrac: number;
  readonly offAxisFractions: number[];
  readonly offAxisHeights: number[];
  readonly closeFocusM: number;
  /** Finite-only range. Keyframe 0 is the far or sole fixed state. Undefined means keyframe 0 is infinity. */
  readonly focusRange?: FocusV2Input["range"];
  /** Default far distance in object-to-image metres for a finite moving focus. */
  readonly farFocusM?: number;
  readonly zoomCloseFocusM?: readonly number[];
  /** Per-station far distance overrides in object-to-image metres. */
  readonly zoomFarFocusM?: readonly number[];
  readonly focusStep: number;
  readonly focusPositions: readonly number[];
  readonly focusDescription?: string;
  /** End of the aperture slider, fixed across zoom; `maxFstopAtZoom` gives the limit at a zoom position. */
  readonly maxFstop: number;
  readonly apertureStep: number;
  readonly fstopSeries: number[];
  readonly isZoom: boolean;
  readonly zoomPositions: number[] | null;
  readonly zoomEFLs: number[] | null;
  readonly zoomEPs: number[] | null;
  readonly zoomHalfFields: number[] | null;
  readonly zoomTracingHalfFields: number[] | null;
  readonly zoomYRatios: number[] | null;
  readonly zoomBs: number[] | null;
  readonly epZRelStop: number;
  readonly xpZRelLastSurf: number;
  readonly xpSD: number;
  readonly zoomEpZRelStops: number[] | null;
  readonly zoomXpZRelLastSurfs: number[] | null;
  readonly zoomXpSDs: number[] | null;
  readonly zoomFOPENs: number[] | null;
  /** Maker's largest f-number at `[wide, tele]`; null where `maxFstop` holds at every zoom position. */
  readonly zoomMaxFstops: readonly [number, number] | null;
  /** Wide-open stop radius at each zoom station: the f-number rule's radius, or the published schedule. */
  readonly zoomStopSDs?: readonly number[] | null;
  /** What sizes the wide-open stop; see `ApertureStopRule`. */
  readonly stopRule: ApertureStopRule;
  readonly zoomStep: number;
  readonly zoomLabels: string[] | null;
  readonly labelIdx: Record<string, number>;
}

/* ── Ray-trace result types ── */

export interface RayTraceResult {
  pts: number[][];
  ghostPts: number[][];
  y: number;
  u: number;
  clipped: boolean;
  /** Bulk-material intensity transmission accumulated along the traced path. */
  transmission?: number;
  reachedImagePlane?: boolean;
  diagnostics?: FoldedPathTraceDiagnostics;
}

export interface ParaxialTraceResult {
  y: number;
  u: number;
  n: number;
  heights: number[] | null;
}

export interface LayoutResult {
  z: number[];
  th: number[];
  imgZ: number;
}

export type ChromaticChannel = "R" | "G" | "B" | "V";

/**
 * Why a selected channel has no ray in a chromatic spread's zone or field: an aperture clips it, it leaves parallel to
 * the axis, no ray could be aimed at its stop target (or chief), or the display sampler traced none.
 */
export type ChromaticChannelOmissionReason = "vignetted" | "no-axis-crossing" | "unaimed" | "untraced";

/** A selected channel a chromatic spread leaves out, with why. */
export interface ChromaticChannelOmission {
  channel: ChromaticChannel;
  reason: ChromaticChannelOmissionReason;
}

/**
 * The ray that ended a chromatic zone search: the first channel no ray could be aimed for, at the first such zone.
 * `reason` is the aimed launch's unaimed reason.
 */
export interface ChromaticZoneSearchEnd {
  fraction: number;
  channel: ChromaticChannel;
  reason: "aim-not-converged" | "stop-unreachable" | "trace-failed";
}

export interface ChromaticRayFanSpread {
  axialInterceptSpreadMm: number;
  imagePlaneHeightSpreadMm: number;
  axialIntercepts: Partial<Record<ChromaticChannel, number>>;
  imagePlaneHeights: Partial<Record<ChromaticChannel, number>>;
  axis?: "onAxis" | "offAxis";
  fraction?: number;
  channels?: ChromaticChannel[];
  /** Selected channels left out of `channels`, each with why; empty when every one is compared. */
  omittedChannels?: ChromaticChannelOmission[];
  /** Set when an unaimed ray ended the zone search before any zone passed every channel. */
  searchEndedBy?: ChromaticZoneSearchEnd;
}

export interface ChromaticRayFanSpreadByAxis {
  onAxis: ChromaticRayFanSpread | null;
  offAxis: ChromaticRayFanSpread | null;
}

/* ── Diagram geometry types ── */

export interface CoordinateTransforms {
  sx: (z: number) => number;
  sy: (y: number) => number;
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number];
  yViewMax: number;
  CX: number;
  IX: number;
  effectiveSC: number;
}

export interface AsphPathData {
  surfIdx: number;
  pathD: string;
  halfPathD: string;
  labelX: number;
  labelY: number;
}

export interface SurfaceAccentPathData {
  surfIdx: number;
  pathD: string;
  labelX: number;
  labelY: number;
  kind: "second-surface-coating" | "first-surface-mirror" | "diffractive-phase";
}

export interface ElementShape {
  eid: number;
  d: string;
  z1: number;
  z2: number;
  fillRule?: "evenodd";
  asphPaths: AsphPathData[];
  surfaceAccentPaths: SurfaceAccentPathData[];
}

export type ElementRenderTrimCause = "none" | "slope" | "gap" | "conic-limit";

export interface SurfaceRenderDiagnostics {
  surfaceIndex: number;
  surfaceLabel: string;
  declaredSD: number;
  renderSD: number;
  trimAmount: number;
  trimCause: ElementRenderTrimCause;
}

export interface ElementRenderDiagnostics {
  eid: number;
  front: SurfaceRenderDiagnostics;
  rear: SurfaceRenderDiagnostics;
}
