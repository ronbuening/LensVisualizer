/**
 * Lens data V2 — the authored shape of a `schema: 2` lens or teleconverter file.
 *
 * V2 groups a file by consumer and authors every value the engine reads once. See
 * `src/lens-data/LENS_DATA_SPEC.md`: a surface names its medium instead of carrying `elemId`
 * and `nd`. Flat surfaces use `R: "flat"`; sparse aspheres sit on their surface.
 * Every per-station fact lives on its zoom station, and variable gaps are keyed
 * by surface label with one row of thicknesses per station. A field the schema defaults may be left out; ingest
 * (`src/optics/prescription/ingestV2.ts`) applies the default (`src/optics/prescription/defaults.ts`) and records it
 * in provenance.
 *
 * The record shapes follow the canonical prescription (`src/optics/prescription/canonical.ts`), which is what a V2
 * file ingests to.
 */

import type { ImageFormatId, LensMountId } from "../utils/catalog/lensTaxonomy.js";
import type { AsphericCoefficients } from "./asphericSchema.js";
import type {
  AberrationVarRange,
  AnnotationData,
  AirAperture,
  DiffractivePhaseSurface,
  FiniteConjugate,
  ImageSurfaceData,
  LensProjectionConfig,
  LiteratureSource,
  OpticalConfigurationData,
  OpticalPathData,
  PatentExample,
  PerspectiveControlConfig,
  RearPlateData,
  RefractiveIndexReferenceLine,
  SourceErratum,
  SourceOmission,
  SemiDiameterSource,
  SurfaceInteraction,
} from "./optics.js";
import type { SensorStackPolicyData } from "./sensorStack.js";

/* ── Prescription ── */

/** An index-bearing medium that belongs to no drawn element: a cement layer, or water ahead of the lens. */
export interface MediumV2Input {
  /** Referenced from `SurfaceV2Input.medium`; a string, so it cannot collide with an element id. */
  id: string;
  /** What the medium is, for a reader of the file. */
  name?: string;
  nd: number;
}

export interface SurfaceV2Input {
  label: string;
  /** Radius of curvature in mm, or `"flat"`. */
  R: number | "flat";
  /** Axial step to the next listed surface in mm. Left out on a variable gap, whose first value supplies it. */
  d?: number;
  /**
   * Clear semi-diameter in mm. Left out on a stop whose radius the engine derives from the design f-number or takes
   * from a station schedule; required everywhere else.
   */
  sd?: number;
  innerSd?: number;
  /** Effective radius at the exact hit, independent of the drawn cap. */
  clearSd?: number;
  airAperture?: AirAperture;
  /**
   * Depth in mm, from the vertex, of a flat opaque land that cuts the rim where it bends into the air beside the
   * surface. The cap ends where its sag reaches the land, which is the surface's clear radius for tracing.
   */
  rimCutDepthMm?: number;
  /**
   * Where the source states the cut's depth, or the plane that sets it. A cut without one is inferred and may not stop
   * any traced ray of the wide-open beam.
   */
  rimCutDepthSource?: string;
  /**
   * Outer drawn semi-diameter in mm of a flat, opaque land extending the face vertically from `sd`.
   * Greater than `sd`, which remains the clear aperture; mutually exclusive with a rim cut.
   */
  rimExtensionSd?: number;
  /** The medium after this surface: an element id, a `media` id, or left out for air. */
  medium?: number | string;
  /** Sparse aspheric terms; a term left out is zero. */
  asphere?: Partial<AsphericCoefficients>;
  diffractive?: DiffractivePhaseSurface;
  interaction?: SurfaceInteraction;
  stopPlacement?: "inside-element";
}

export interface ElementV2Input {
  id: number;
  name: string;
  label: string;
  type: string;
  nd: number;
  vd?: number;
  /** Spectral line of `nd` and `vd`; `"d"` when left out. */
  indexReference?: RefractiveIndexReferenceLine;
  indexReferenceNote?: string;
  /** Element focal length in mm, shown in the inspector. */
  focalLengthMm?: number;
  glass?: string;
  /** Anomalous partial dispersion claim; `false` when left out. */
  apd?: "patent" | "inferred" | false;
  apdNote?: string;
  role?: string;
  diagramLabel?: string;
  maxSdRatio?: number;
  absorptionCoefficientPerMm?: number;
  cemented?: string;
  dPgF?: number;
  nC?: number;
  nF?: number;
  ng?: number;
  /** Drawn span as `[from, to]` surface labels, where it is not the run of surfaces whose medium is this element. */
  span?: [string, string];
}

/* ── States ── */

export interface ZoomStationV2Input {
  focalLengthMm: number;
  /** Design f-number at this station, on a variable-aperture zoom: on every station or on none. */
  nominalFNumber?: number;
  /** Published physical stop semi-diameter in mm: on every station or on none. */
  stopSemiDiameter?: number;
  /** Object-to-image close distance in metres at this station, overriding `focus.closeFocusM`: every station or none. */
  closeFocusM?: number;
  /** Object-to-image far distance in metres, overriding a finite range's far end: every station or none. */
  farFocusM?: number;
  /** Station label: on every station, or on the first and last alone. */
  label?: string;
  /** Whether this station is source-published. With `focus.range`, its focus rows must be declared separately. */
  published?: boolean;
  /** Focus keyframe indices the source tabulates here. Index 0 may be listed for a far or fixed state. */
  publishedFocus?: number[];
}

export interface ZoomV2Input {
  stations: ZoomStationV2Input[];
  /** `"from-nominal-fno"` when left out. */
  apertureModel?: "from-nominal-fno" | "fixed-iris";
  /** Zoom slider step; 0.004 when left out. */
  step?: number;
}

/** A source-certified finite conjugate, addressed by station and keyframe index. */
export interface ConjugateV2Input {
  /** Index into `zoom.stations`; 0 on a prime. */
  zoomStation: number;
  /** Focus keyframe index. Index 0 certifies the far or sole fixed state when `focus.range` is present. */
  keyframe: number;
  objectDistanceMm: number;
  distanceReference: FiniteConjugate["distanceReference"];
  /** Printed magnification magnitude when the distance is solved from it; see LENS_DATA_SPEC.md § Finite conjugates. */
  sourceMagnification?: string;
  source: string;
}

export interface FocusV2Input {
  /** Near or sole object-to-image distance in metres, in the authored trace direction. */
  closeFocusM: number;
  /** Far distance uses the same object-to-image metres as `closeFocusM`. Keyframe 0 is the far or sole fixed state. */
  range?: { kind: "finite"; farFocusM: number } | { kind: "fixed" };
  /** Normalized focus coordinates. Defaults to `[0, 1]` for a moving focus and is omitted for fixed focus. */
  keyframes?: number[];
  /** Focus slider step; 0.004 when left out. */
  step?: number;
  description?: string;
  conjugates?: ConjugateV2Input[];
  /** On a prime: source-published focus indices. Index 0 may be listed for a far or fixed state. */
  published?: number[];
}

/** One variable gap, keyed in `gaps` by the label of the surface it follows. */
export interface GapV2Input {
  /** Display label of the gap. */
  label?: string;
  /** Thickness in mm at `[zoomStation][focusKeyframe]`. A prime has one row and fixed focus has one column. */
  values: number[][];
}

/** One gap of an aberration-control ring, keyed by the label of the surface it follows. */
export interface AberrationGapV2Input {
  label?: string;
  /** `[normal, max]`, `[min, center, max]`, or one such tuple per zoom station. */
  values: AberrationVarRange;
}

export interface AberrationControlV2Input {
  label: string;
  description?: string;
  minLabel?: string;
  centerLabel?: string;
  maxLabel?: string;
  step?: number;
  gaps: Record<string, AberrationGapV2Input>;
}

/* ── Aperture, catalog, source, display ── */

export interface ApertureV2Input {
  /** Design f-number of a prime or a constant-aperture zoom; a variable-aperture zoom states one per station. */
  nominalFNumber?: number;
  fStops: number[];
  /** Smallest aperture; 16 when left out. `[wide, tele]` on a zoom whose maker states a different one at each end. */
  maxFNumber?: RangeValueV2;
  /** Aperture slider step; 0.004 when left out. */
  step?: number;
  blades?: number;
  bladeRoundedness?: number;
}

/** A value as the source states it: a scalar, or `[wide, tele]` on a zoom. */
export type RangeValueV2 = number | [number, number];

export interface LensCatalogV2Input {
  lensMounts?: LensMountId[];
  imageFormat?: ImageFormatId;
  imageCircleMm?: number;
  specs?: string[];
  elementCount?: number;
  groupCount?: number;
  acceptsTeleconverters?: boolean;
  opticalConfiguration?: OpticalConfigurationData;
  focalLengthMm?: { marketing?: RangeValueV2; design?: RangeValueV2 };
  fNumber?: { marketing?: number; design?: number };
  /** The maker's minimum focus distance in metres, object to image, where it differs from `focus.closeFocusM`. */
  closeFocusM?: { marketing?: RangeValueV2 };
}

export interface SourceV2Input {
  patentNumber?: string;
  /** The numerical example of `patentNumber` the file transcribes; absent means not recorded. */
  example?: PatentExample;
  patentYear?: number;
  authors?: string[];
  assignees?: string[];
  errata?: SourceErratum[];
  omissions?: SourceOmission[];
  sdSource?: SemiDiameterSource;
  /**
   * The organization that issued a non-patent manufacturer source, such as a factory optical data sheet, named as
   * its historical legal entity at the source date. Never set beside `patentNumber`.
   */
  issuer?: string;
  /**
   * The published secondary work (book, treatise, journal article, teaching text) that prints the prescription. It
   * makes the lens a literature reconstruction, and never stands beside patent metadata or `issuer`.
   */
  literature?: LiteratureSourceV2Input;
}

/** A literature reconstruction's source; see LENS_DATA_SPEC.md § Literature reconstructions. */
export type LiteratureSourceV2Input = LiteratureSource;

/**
 * A teleconverter's source: as a lens's, without errata, a non-patent issuer or a literature citation, which V1 holds
 * for a lens alone.
 */
export type TeleconverterSourceV2Input = Omit<SourceV2Input, "errata" | "issuer" | "literature">;

/** How the lens relates to camera sensor glass; see LENS_DATA_SPEC.md § Sensor Stack. */
export type SensorStackPolicyV2Input = SensorStackPolicyData;

/** Diagram layout. Every member but `yScFill` has a schema default. */
export interface LayoutV2Input {
  svgW?: number;
  svgH?: number;
  scFill?: number;
  yScFill: number;
  maxAspectRatio?: number;
  lensShiftFrac?: number;
}

/** Ray fans the diagram draws and analyses read; every member has a schema default. */
export interface RaysV2Input {
  rayFractions?: number[];
  rayLeadFrac?: number;
  offAxisFieldFrac?: number;
  offAxisFractions?: number[];
}

/** Validation relaxations; every member has a schema default. */
export interface ChecksV2Input {
  gapSagFrac?: number;
  maxRimAngleDeg?: number;
}

/* ── Files ── */

/** A `schema: 2` lens file, as authored in `*.data.ts`. */
export interface LensDataV2Input {
  schema: 2;
  key: string;
  /** `null` records an unconfirmed maker; left out, the maker is inferred from the name. */
  maker?: string | null;
  name: string;
  subtitle?: string;
  /** `true` when left out. */
  visible?: boolean;
  publishedAt?: string;
  catalog?: LensCatalogV2Input;
  source?: SourceV2Input;
  elements: ElementV2Input[];
  media?: MediumV2Input[];
  surfaces: SurfaceV2Input[];
  /** Present on a zoom alone. */
  zoom?: ZoomV2Input;
  focus: FocusV2Input;
  /** Also accepts the final rear plate's generated rear-face label (`RP<n>b`). */
  gaps?: Record<string, GapV2Input>;
  aperture: ApertureV2Input;
  aberrationControl?: AberrationControlV2Input;
  projection?: LensProjectionConfig;
  opticalPath?: OpticalPathData;
  perspectiveControl?: PerspectiveControlConfig;
  rearPlates?: RearPlateData[];
  /** Reviewed relation to camera sensor glass; left out, the lens shows its source prescription only. */
  sensorStack?: SensorStackPolicyV2Input;
  /** A curved image surface; left out, the image is flat. */
  imageSurface?: ImageSurfaceData;
  groups?: AnnotationData[];
  doublets?: AnnotationData[];
  layout: LayoutV2Input;
  rays?: RaysV2Input;
  checks?: ChecksV2Input;
}

/** A `schema: 2` teleconverter file, as authored in `*.teleconverter.ts`. It has no stop, states or display. */
export interface TeleconverterDataV2Input {
  schema: 2;
  key: string;
  maker?: string | null;
  name: string;
  subtitle?: string;
  visible?: boolean;
  publishedAt?: string;
  catalog: {
    lensMounts: LensMountId[];
    imageFormat?: ImageFormatId;
    specs?: string[];
    elementCount?: number;
    groupCount?: number;
  };
  source?: TeleconverterSourceV2Input;
  /** Nominal focal-length multiplier, e.g. 1.4 or 2. */
  magnification: number;
  /** Air-equivalent distance in mm from the converter's first vertex to the host's native image plane. */
  masterImageDistanceMm: number;
  universal?: boolean;
  /** Fastest host f-number whose axial beam the converter's clear apertures pass. */
  minHostFNumber?: number;
  incompatibleLensKeys?: string[];
  elements: ElementV2Input[];
  media?: MediumV2Input[];
  /** Refracting surfaces only, front to rear; no `STO`. */
  surfaces: SurfaceV2Input[];
  /** Plates behind the converter; they only convert the authored last gap to air-equivalent. */
  rearPlates?: RearPlateData[];
  groups?: AnnotationData[];
  doublets?: AnnotationData[];
}
