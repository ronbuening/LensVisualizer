/**
 * Cardinal element solver — first-order focal, principal, nodal, and distance calculations.
 *
 * Uses the prepared system matrix and current image-plane geometry to feed the diagram's axial first-order overlays.
 */

import { foldedDesignPathForState } from "../field/geometry.js";
import { interactParaxialSurface, transferParaxialRay } from "../math/paraxial.js";
import type { ParaxialState } from "../math/paraxial.js";
import type { PhysicalEncounter } from "../trace/designPath.js";
import { createTraceGeometry } from "../trace/geometry.js";
import type { PreparedOpticalState } from "../types.js";
import { computeSystemMatrix } from "./systemMatrix.js";
import type { FirstOrderSystemMatrix } from "./systemMatrix.js";

const CARDINAL_EPSILON = 1e-12;

/** One axial cardinal point in optical coordinates, measured in mm along z. */
export interface CardinalPoint {
  id: "F" | "F'" | "H" | "H'" | "N" | "N'";
  z: number;
}

/** One signed axial distance annotation between two cardinal/vertex/image points. */
export interface CardinalDistance {
  id: "EFL" | "BFD" | "FFD" | "Hiatus" | "Total track";
  fromZ: number;
  toZ: number;
  valueMm: number;
}

/**
 * Complete first-order cardinal-element result for the current optical state.
 *
 * Points and spans share the diagram's z coordinate convention: z increases from
 * object side toward the nominal image side, with folded axial reflective fixtures
 * reported only when their final image plane can be represented on that same axis.
 */
export interface CardinalElements {
  points: {
    frontFocal: CardinalPoint;
    rearFocal: CardinalPoint;
    frontPrincipal: CardinalPoint;
    rearPrincipal: CardinalPoint;
    frontNodal: CardinalPoint;
    rearNodal: CardinalPoint;
  };
  distances: {
    efl: CardinalDistance;
    bfd: CardinalDistance;
    ffd: CardinalDistance;
    hiatus: CardinalDistance;
    totalTrack: CardinalDistance;
  };
  frontVertexZ: number;
  /** Rear vertex of the traced system (matrix reference; includes synthetic rear plates). */
  rearVertexZ: number;
  /** Last lens vertex, the BFD reference: before any terminal aperture stop, flare stop or synthetic rear plate. */
  rearLensVertexZ: number;
  imagePlaneZ: number;
  objectIndex: number;
  imageIndex: number;
  nodalPrincipalCoincident: boolean;
}

/**
 * Compute cardinal elements from a prepared state.
 *
 * Ordinary lenses use the paraxial ABCD system matrix. Folded reflective systems
 * use a restricted axial path that supports untilted refractive/reflective surfaces
 * and returns null when a stable first-order reporting convention is unavailable.
 *
 * @param state - prepared optical state for current focus/zoom/aberration sliders
 * @returns cardinal points/distances in mm, or null when the matrix is degenerate
 */
export function computeCardinalElementsFromState(state: PreparedOpticalState): CardinalElements | null {
  if (state.lens.flags.isFoldedOptics) return computeFoldedReflectiveCardinals(state);
  if (state.z.length < state.surfaces.length) return null;

  const matrix = computeSystemMatrix(state);
  // A terminal aperture or flare stop extends the matrix by an air transfer. BFD still starts at the last lens vertex.
  let rear = state.lens.lastLensSurfaceIndex ?? state.surfaces.length - 1;
  while (rear > 0) {
    const row = state.surfaces[rear];
    if (row.profile.kind !== "flat" || row.diffractive || row.nd !== 1 || state.surfaces[rear - 1].nd !== 1) break;
    rear--;
  }
  return buildCardinalElementsFromMatrix({
    ...matrix,
    frontVertexZ: state.z[0],
    rearVertexZ: state.z[state.surfaces.length - 1],
    rearLensVertexZ: state.z[rear],
    imagePlaneZ: state.imgZ,
  });
}

/**
 * Convert an ABCD matrix into axial cardinal points and distances.
 *
 * Uses the standard reduced-angle matrix convention where `C` is optical power.
 * A near-zero `C` means afocal behavior, so focal/principal points are undefined.
 *
 * @param matrix - ABCD coefficients, vertex positions, image plane, and end media indices
 * @returns cardinal-element result in millimeters, or null for afocal/degenerate systems
 */
export function buildCardinalElementsFromMatrix({
  A,
  B,
  C,
  D,
  frontVertexZ,
  rearVertexZ,
  rearLensVertexZ = rearVertexZ,
  imagePlaneZ,
  objectIndex,
  imageIndex,
}: {
  A: number;
  B: number;
  C: number;
  D: number;
  frontVertexZ: number;
  rearVertexZ: number;
  /** Rear lens vertex from which to measure BFD, including any intervening rear plates. */
  rearLensVertexZ?: number;
  imagePlaneZ: number;
  objectIndex: number;
  imageIndex: number;
}): CardinalElements | null {
  if (!Number.isFinite(C) || Math.abs(C) < CARDINAL_EPSILON) return null;
  const frontFocalZ = frontVertexZ + (objectIndex * D) / C;
  const rearFocalZ = rearVertexZ - (imageIndex * A) / C;
  /* H uses n(D - det)/C. Each mirror flips the (y, n·u) determinant's sign, so det is exactly ±1; refractive and
   * even-reflection systems keep the literal det = +1 and therefore today's arithmetic bit for bit. */
  const det = reflectionDeterminant(A, B, C, D);
  const frontPrincipalZ = frontVertexZ + (objectIndex * (D - det)) / C;
  const rearPrincipalZ = rearVertexZ + (imageIndex * (1 - A)) / C;

  const nodalDistanceToFrontVertex = (imageIndex - objectIndex * D) / C;
  const frontNodalZ = frontVertexZ - nodalDistanceToFrontVertex;
  const rearNodalZ = rearVertexZ - A * nodalDistanceToFrontVertex - objectIndex * B;

  const efl = rearFocalZ - rearPrincipalZ;
  const bfd = rearFocalZ - rearLensVertexZ;
  const ffd = frontVertexZ - frontFocalZ;
  const hiatus = frontPrincipalZ - rearPrincipalZ;
  const nodalPrincipalCoincident =
    Math.abs(frontNodalZ - frontPrincipalZ) < 1e-8 && Math.abs(rearNodalZ - rearPrincipalZ) < 1e-8;

  return {
    points: {
      frontFocal: { id: "F", z: frontFocalZ },
      rearFocal: { id: "F'", z: rearFocalZ },
      frontPrincipal: { id: "H", z: frontPrincipalZ },
      rearPrincipal: { id: "H'", z: rearPrincipalZ },
      frontNodal: { id: "N", z: frontNodalZ },
      rearNodal: { id: "N'", z: rearNodalZ },
    },
    distances: {
      efl: { id: "EFL", fromZ: rearPrincipalZ, toZ: rearFocalZ, valueMm: efl },
      bfd: { id: "BFD", fromZ: rearLensVertexZ, toZ: rearFocalZ, valueMm: bfd },
      ffd: { id: "FFD", fromZ: frontVertexZ, toZ: frontFocalZ, valueMm: ffd },
      hiatus: { id: "Hiatus", fromZ: rearPrincipalZ, toZ: frontPrincipalZ, valueMm: hiatus },
      totalTrack: { id: "Total track", fromZ: frontVertexZ, toZ: imagePlaneZ, valueMm: imagePlaneZ - frontVertexZ },
    },
    frontVertexZ,
    rearVertexZ,
    rearLensVertexZ,
    imagePlaneZ,
    objectIndex,
    imageIndex,
    nodalPrincipalCoincident,
  };
}

/**
 * Snap a first-order matrix determinant to its exact reflection parity.
 *
 * With `y` and reduced slope `n·u` on both sides, refraction preserves det = +1 and each reflection negates it, so
 * the traced `AD - BC` differs from ±1 only by rounding. A non-finite determinant keeps the refractive +1.
 *
 * @param A - marginal-ray output height
 * @param B - chief-ray output height
 * @param C - marginal-ray output reduced slope
 * @param D - chief-ray output reduced slope
 * @returns -1 for an odd number of reflections, otherwise +1
 */
export function reflectionDeterminant(A: number, B: number, C: number, D: number): 1 | -1 {
  return A * D - B * C < 0 ? -1 : 1;
}

/**
 * Compute cardinal elements with camera/display coordinate overrides.
 *
 * @param state - prepared optical state for current controls
 * @param zPos - current surface vertex positions in mm
 * @param imagePlaneZ - current image-plane z coordinate in mm
 * @returns cardinal-element result in millimeters, or null when unsupported
 */
export function computeCardinalElementsWithLayout(
  state: PreparedOpticalState,
  zPos: readonly number[],
  imagePlaneZ: number,
): CardinalElements | null {
  const z = Object.freeze([...zPos]);
  const surfaces = Object.freeze(
    state.surfaces.map((surface, index) => Object.freeze({ ...surface, z: zPos[index] ?? surface.z })),
  );
  const stateWithZ = {
    ...state,
    z,
    imgZ: imagePlaneZ,
    surfaces,
    traceGeometry: createTraceGeometry({
      surfaces,
      z,
      imagePlane: state.imagePlane,
      imageSurface: state.lens.imageSurface,
      stopSurfaceIndex: state.lens.stop.surfaceIndex,
      pathPlan: state.lens.opticalPath,
      isFoldedOptics: state.lens.flags.isFoldedOptics,
    }),
  } as PreparedOpticalState;
  return computeCardinalElementsFromState(stateWithZ);
}

function computeFoldedReflectiveCardinals(state: PreparedOpticalState): CardinalElements | null {
  const matrix = computeFoldedSystemMatrix(state);
  if (matrix === null) return null;
  const { rearSurfaceIndex, ...coefficients } = matrix;
  return buildCardinalElementsFromMatrix({
    ...coefficients,
    frontVertexZ: state.z[0],
    rearVertexZ: state.z[rearSurfaceIndex],
    imagePlaneZ: state.imgZ,
  });
}

/**
 * Compute the axial first-order matrix of a folded reflective system along its paraxial hit order.
 *
 * Slopes are physical dy/dz along the diagram axis with unsigned media indices, so each reflection negates the
 * determinant (see `reflectionDeterminant`).
 *
 * @param state - prepared folded optical state
 * @returns ABCD matrix, end media indices, and the last surface hit, or null when unsupported
 */
export function computeFoldedSystemMatrix(
  state: PreparedOpticalState,
): (FirstOrderSystemMatrix & { rearSurfaceIndex: number }) | null {
  if (state.z.length < state.surfaces.length) return null;
  if (Math.abs(state.imagePlane.normal[1]) > 1e-9) return null;

  /* Keep the authored-path guard even when the design ray clears a blocker or another unsupported target. */
  const targets = state.lens.opticalPath.surfaceOrder;
  if (targets && !targets.every((surfaceIndex) => isFoldedParaxialSurfaceSupported(state, surfaceIndex))) return null;

  const path = foldedDesignPathForState(state);
  if (!path?.encounters.length) return null;
  const { encounters } = path;
  if (path.source === "scan" && !encounters.some(({ interaction }) => interaction === "reflect")) return null;
  if (
    !encounters.every(
      ({ face, enteredIndex, interaction }) =>
        !state.surfaces[face].interaction.normal && Math.abs(enteredIndex - 1) <= 1e-12 && interaction !== "block",
    )
  )
    return null;

  const marginal = traceFoldedReflectiveParaxialPath(state, encounters, 1, 0);
  const chief = traceFoldedReflectiveParaxialPath(state, encounters, 0, 1);
  if (marginal === null || chief === null) return null;

  const imageIndex = marginal.n;
  return {
    A: marginal.y,
    B: chief.y,
    C: imageIndex * marginal.u,
    D: imageIndex * chief.u,
    objectIndex: 1,
    imageIndex,
    rearSurfaceIndex: encounters[encounters.length - 1].face,
  };
}

function isFoldedParaxialSurfaceSupported(state: PreparedOpticalState, surfaceIndex: number): boolean {
  const surface = state.surfaces[surfaceIndex];
  if (!surface) return false;
  if (surface.interaction.normal) return false;
  if (surface.interaction.type === "block") return false;
  if (surface.interaction.type === "reflect") return true;

  /* The folded paraxial approximation currently accepts only same-index refractive passes. */
  const nextIndex = surface.nd === 1 ? 1 : surface.nd;
  return Math.abs(nextIndex - 1) <= 1e-12;
}

function traceFoldedReflectiveParaxialPath(
  state: PreparedOpticalState,
  encounters: readonly PhysicalEncounter[],
  y0: number,
  u0: number,
): ParaxialState | null {
  let rayState: ParaxialState = { y: y0, u: u0, n: 1 };
  let currentZ = state.z[0];

  for (const { face, enteredIndex, interaction, phase } of encounters) {
    const surface = state.surfaces[face];
    const targetZ = state.z[face];
    if (!surface || !Number.isFinite(targetZ)) return null;

    rayState = transferParaxialRay(rayState, targetZ - currentZ);
    currentZ = targetZ;

    /* Split zones can share a profile and vertex while applying different interactions. */
    const nextState = interactParaxialSurface(
      rayState,
      { R: surface.R, nd: enteredIndex, interaction: { type: interaction }, diffractive: phase },
      { allowReflect: true, requireSameIndexRefraction: true },
    );
    if (!nextState) return null;
    rayState = nextState;
  }

  return rayState;
}
