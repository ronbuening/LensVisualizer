/**
 * Trace result types — shared exact-trace hit, failure, option, and diagnostics contracts.
 *
 * Defines the data exchanged by sequential, generalized, ray-adapter, and folded-diagnostic trace modules.
 */

import type {
  FoldedPathClipReason,
  FoldedPathTraceDiagnostics,
  FoldedPathTraceTermination,
} from "../../types/optics.js";
import type { SurfaceIntersectionFailureReason } from "../geometry/intersectTypes.js";
import type { CompiledStateSurface, ImageSurfaceShape, PathSpec, Plane3, Ray3, Vec3 } from "../types.js";

/** Failure reason emitted by exact tracing after intersection and interaction steps. */
export type TraceFailureReason =
  | SurfaceIntersectionFailureReason
  | "totalInternalReflection"
  | "nonPropagatingDiffractionOrder"
  | "loopDetected"
  | "maxInteractions";

/** One surface interaction or attempted hit recorded by an engine trace. */
export interface TraceHit {
  surfaceIndex: number;
  surfaceLabel: string;
  point: Vec3;
  normal: Vec3;
  incidentDirection?: Vec3;
  outgoingDirection?: Vec3;
  radius: number;
  /** Signed residual of the accepted intersection, in mm. */
  residual: number;
  /** Residual bound that intersection met, in mm; above the requested target only for roundoff. */
  effectiveTolerance: number;
  clipped: boolean;
  fallback: boolean;
  failureReason: TraceFailureReason | null;
  clipReason?: FoldedPathClipReason;
  /** Interception before this hit, kept separate from the glass intersection. */
  airClip?: { label: string; point: Vec3 };
}

/** Observation storage requested independently of traversal and optical state. */
export type TraceCapture = "terminal" | "hits" | "diagnostics";

/** Terminal ray state with the histories requested before traversal. */
export interface EngineTraceResult<C extends TraceCapture = "diagnostics"> {
  /** Source label when a diaphragm in the air gap ended traversal. */
  blockedByAperture?: string;
  /** Sequential capture only: OPL from input origin to the last exact surface hit, in mm. */
  opticalPathLengthMm?: number;
  input: Ray3;
  hits: C extends "terminal" ? undefined : readonly TraceHit[];
  terminalPoint: Vec3;
  terminalDirection: Vec3;
  terminalSurfaceIndex: number;
  returnVertexIndex: number;
  finalMedium: number;
  status: "ok" | "clipped" | "failed";
  failureReason: TraceFailureReason | null;
  reachedImagePlane: boolean;
  /** The last generalized candidate was skipped through its central hole and the ray did not land. */
  endedInInnerHole?: boolean;
  /** Full authored order reached the image without skipping an active surface or adding a bounce. */
  completedAuthoredOrder?: true;
  diagnostics: C extends "diagnostics" ? FoldedPathTraceDiagnostics : undefined;
  heights: readonly number[] | null;
  x: number;
  y: number;
  ux: number;
  uy: number;
}

/**
 * Options controlling exact trace termination, aperture checks, and chromatic indices.
 *
 * Distances and `launchBoundT` are in millimeters because vector directions are
 * normalized. `stopAt` is a physical surface index for sequential-style partial traces.
 */
export interface TraceOptions<C extends TraceCapture = "diagnostics"> {
  /** Observation policy selected before traversal; defaults to full diagnostics. */
  capture?: C;
  /** Opt-in sequential OPL capture; unavailable for generalized paths until phase-aware validation. */
  recordOpticalPath?: boolean;
  stopAt?: number;
  skipLastTransfer?: boolean;
  recordHeights?: boolean;
  checkSemiDiameter?: boolean;
  stopSemiDiameter?: number;
  /** Retain clipped surface hits as ghost points; missed surfaces still terminate without fallback hits. */
  ghost?: boolean;
  stopOnClip?: boolean;
  launchBoundT?: number;
  indexAtSurface?: (surfaceIndex: number, nd: number) => number;
  /** Wavelength used by diffractive phase surfaces; defaults to the helium d line. */
  wavelengthNm?: number;
  directionNormalized?: boolean;
}

/** Input used to build folded-path diagnostics from a trace result. */
export interface TraceDiagnosticsInput {
  hits: readonly TraceHit[];
  finalMedium: number;
  reachedImagePlane: boolean;
  terminalSurfaceIndex: number;
  clipped: boolean;
  failureReason: TraceFailureReason | null;
  terminationReason: FoldedPathTraceTermination;
  clipEvents: import("../../types/optics.js").FoldedPathClipEvent[];
  autoSteps: import("../../types/optics.js").FoldedPathAutoStepDiagnostics[];
  loopKey: string | null;
}

/** Exact traversal over indexed optical geometry, independent of lens ownership. */
export type TraceTraversal = <C extends TraceCapture = "diagnostics">(
  geometry: TraceGeometry,
  input: Ray3,
  options?: TraceOptions<C>,
) => EngineTraceResult<C>;

/** Immutable view of prepared coordinates and the traversal selected for their lifetime. */
export interface TraceGeometry {
  readonly surfaces: readonly CompiledStateSurface[];
  readonly z: readonly number[];
  readonly stopSurfaceIndex: number;
  readonly imagePlane: Plane3;
  /** Curved image surface with its vertex at `imagePlane.point`; null for a flat image. */
  readonly imageSurface: ImageSurfaceShape | null;
  readonly pathPlan: PathSpec;
  readonly traversal: Readonly<{
    kind: "sequential" | "generalized";
    full: TraceTraversal;
    partial: TraceTraversal;
  }>;
}
