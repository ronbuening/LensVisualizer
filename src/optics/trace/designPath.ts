/**
 * Physical encounters and ray accounting for generalized traces.
 *
 * A prescription can split one optical face into radial zones. Path identity follows the face and the actual
 * interaction, so a ray can cross the zone boundary without changing its imaging path.
 */

import { ASPHERIC_POLYNOMIAL_TERMS } from "../../types/asphericSchema.js";
import { clearSemiDiameter } from "../geometry/rimCut.js";
import type { CompiledDiffractivePhase, CompiledStateSurface, Vec3 } from "../types.js";
import { incidentSideFor, resolvedNextIndex, type IncidentSide } from "./interactions.js";
import type { EngineTraceResult, TraceGeometry, TraceOptions } from "./types.js";

export type GeneralizedRayClass = "transmitted" | "obstructed" | "stray-path" | "vignetted" | "failed";

export interface PhysicalEncounter {
  readonly face: number;
  readonly interaction: CompiledStateSurface["interaction"]["type"];
  readonly side: IncidentSide;
  readonly enteredIndex: number;
  readonly phase?: CompiledDiffractivePhase;
}

export interface DesignPath {
  readonly source: "authored" | "scan";
  readonly encounters: readonly PhysicalEncounter[];
  encountersFor(trace: EngineTraceResult<"hits">): PhysicalEncounter[];
  classify(trace: EngineTraceResult<"hits">): GeneralizedRayClass;
}

type IndexResolver = TraceOptions["indexAtSurface"];

const FACE_POSITION_TOLERANCE_MM = 1e-9;
const AXIAL_NORMAL: Vec3 = [0, 0, 1];

function sameProfile(a: CompiledStateSurface, b: CompiledStateSurface): boolean {
  const first = a.profile;
  const second = b.profile;
  const normal = first.planeNormal ?? AXIAL_NORMAL;
  const other = second.planeNormal ?? AXIAL_NORMAL;
  return (
    first.curvature === second.curvature &&
    first.conic === second.conic &&
    (normal.every((v, i) => v === other[i]) || normal.every((v, i) => v === -other[i])) &&
    ASPHERIC_POLYNOMIAL_TERMS.every(({ key }) => (a.asphere?.[key] ?? 0) === (b.asphere?.[key] ?? 0))
  );
}

function physicalFaces(surfaces: readonly CompiledStateSurface[]): number[] {
  // Grow each face outwards. Only the outermost band can accept a neighbour,
  // so two overlapping bands cannot merge transitively through a common rim.
  const bands = surfaces
    .map((surface, index) => ({
      index,
      inner: surface.innerSd ?? 0,
      outer: clearSemiDiameter(surface.sd, surface.rimCut),
    }))
    .sort((a, b) => a.inner - b.inner);
  const faces = new Array<number>(surfaces.length);
  const groups: { face: number; outer: number; minZ: number; maxZ: number }[] = [];
  for (const { index, inner, outer } of bands) {
    const surface = surfaces[index];
    const { z } = surface;
    const group =
      inner > 0 &&
      groups.find(
        (g) =>
          Math.abs(g.outer - inner) <= FACE_POSITION_TOLERANCE_MM &&
          z - g.minZ <= FACE_POSITION_TOLERANCE_MM &&
          g.maxZ - z <= FACE_POSITION_TOLERANCE_MM &&
          sameProfile(surfaces[g.face], surface),
      );
    if (group) {
      faces[index] = group.face;
      group.outer = outer;
      group.minZ = Math.min(group.minZ, z);
      group.maxZ = Math.max(group.maxZ, z);
    } else {
      faces[index] = index;
      groups.push({ face: index, outer, minZ: z, maxZ: z });
    }
  }
  return faces;
}

function samePhase(a?: CompiledDiffractivePhase, b?: CompiledDiffractivePhase): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.diffractionOrder === b.diffractionOrder &&
    a.referenceWavelengthNm === b.referenceWavelengthNm &&
    a.terms.length === b.terms.length &&
    a.terms.every((term) =>
      b.terms.some((other) => term.radialPower === other.radialPower && term.coefficient === other.coefficient),
    )
  );
}

function sameEncounters(path: readonly PhysicalEncounter[], reference: readonly PhysicalEncounter[]): boolean {
  return (
    path.length === reference.length &&
    path.every(({ face, interaction, side, enteredIndex, phase }, i) => {
      const expected = reference[i];
      return (
        face === expected.face &&
        interaction === expected.interaction &&
        side === expected.side &&
        enteredIndex === expected.enteredIndex &&
        samePhase(phase, expected.phase)
      );
    })
  );
}

interface AxialScan {
  stopRadius: number;
  referenceHeight: number;
  traceAt(height: number): EngineTraceResult<"hits"> | null;
}

interface PathGroup {
  encounters: PhysicalEncounter[];
  area: [number, number];
}

type Branch = PathGroup | null;
type Side = 0 | 1;
const SIDES = [0, 1] as const;
// Each midpoint band spans just under 0.2% of the stop radius.
const RADIAL_BANDS = 512;
const BOUNDARY_BISECTIONS = 20;

/**
 * Compare arriving areas on the two meridional half-pupils. Tilt breaks rotational
 * symmetry, so these samples cannot establish full pupil area. A tilted system
 * with different winners on the two sides needs an authored order.
 */
function scanAxialPath(
  scan: AxialScan,
  candidate: (trace: EngineTraceResult<"hits"> | null) => PhysicalEncounter[] | null,
  authored: boolean,
  tilted: boolean,
): PhysicalEncounter[] | null {
  if (authored) {
    const reference = candidate(scan.traceAt(scan.referenceHeight));
    if (reference) return reference;
  }

  const groups: PathGroup[] = [];
  const band = scan.stopRadius / RADIAL_BANDS;
  const branchAt = (side: Side, radius: number): Branch => {
    const encounters = candidate(scan.traceAt((side === 0 ? radius : -radius) * band));
    if (!encounters) return null;
    const match = groups.find((group) => sameEncounters(encounters, group.encounters));
    if (match) return match;
    const group: PathGroup = { encounters, area: [0, 0] };
    groups.push(group);
    return group;
  };

  const edges: { side: Side; radius: number; inner: Branch; outer: Branch }[] = [];
  const previous: [Branch, Branch] = [null, null];
  const boundaryArea: [number, number] = [0, 0];
  for (let i = 0; i < RADIAL_BANDS; i++) {
    for (const side of SIDES) {
      const group = branchAt(side, i + 0.5);
      if (authored && group) return group.encounters;
      if (group) group.area[side] += i + 0.5;
      if (i > 0 && previous[side] !== group) {
        edges.push({ side, radius: i, inner: previous[side], outer: group });
        // The two adjacent bands weigh (i - 0.5) + (i + 0.5), including edges against a miss.
        boundaryArea[side] += 2 * i;
      }
      previous[side] = group;
    }
  }
  if (!groups.length) return null;

  // In band units the integral of r dr is (hi² - lo²)/2. Replace only the
  // uncertain intervals between unlike midpoints, even if a third path appears.
  const credit = (group: Branch, side: Side, lo: number, hi: number) => {
    if (group) group.area[side] += (hi * hi - lo * lo) / 2;
  };
  const refine = (side: Side, lo: number, hi: number, left: Branch, right: Branch, depth: number) => {
    const mid = (lo + hi) / 2;
    if (left === right || depth === 0) {
      credit(left, side, lo, mid);
      credit(right, side, mid, hi);
      return;
    }
    const center = branchAt(side, mid);
    refine(side, lo, mid, left, center, depth - 1);
    refine(side, mid, hi, center, right, depth - 1);
  };

  const area = (group: PathGroup) => group.area[0] + group.area[1];
  // Stable ties retain the first sequence seen from the centre outwards.
  const ranked = (weight = area) => [...groups].sort((a, b) => weight(b) - weight(a));
  let [winner, runnerUp] = ranked();
  const closeOnEitherSide = () =>
    SIDES.some((side) => {
      const [first, second] = ranked((group) => group.area[side]);
      return first.area[side] - second.area[side] <= boundaryArea[side];
    });
  if (
    runnerUp &&
    (area(winner) - area(runnerUp) <= boundaryArea[0] + boundaryArea[1] || (tilted && closeOnEitherSide()))
  ) {
    for (const { side, radius, inner, outer } of edges) {
      credit(inner, side, radius, radius - 0.5);
      credit(outer, side, radius + 0.5, radius);
      refine(side, radius - 0.5, radius + 0.5, inner, outer, BOUNDARY_BISECTIONS);
    }
    winner = ranked()[0];
  }
  if (tilted) {
    for (const side of SIDES) {
      if (!winner.area[side] || groups.some((g) => g !== winner && g.area[side] >= winner.area[side])) return null;
    }
  }
  return winner.encounters;
}

/**
 * Select the physical imaging path and bind a classifier for the same spectrum.
 *
 * A full explicit order requires a witness that completes all authored interactions. Auto traversal
 * requires a pupil scan; a single candidate cannot establish its dominant image-forming branch.
 *
 * @param geometry - generalized trace geometry at the current state
 * @param axial - axial witness or tracer aimed at signed stop heights in mm
 * @param indexAtSurface - spectral index resolver shared by the witness and sample traces
 * @returns the selected sequence and classifier, or null when no candidate establishes a design
 */
export function prepareDesignPath(
  geometry: TraceGeometry,
  axial: EngineTraceResult<"hits"> | AxialScan,
  indexAtSurface?: IndexResolver,
): DesignPath | null {
  const authored = geometry.pathPlan.mode !== "auto" ? geometry.pathPlan.surfaceOrder : null;
  if (!authored && "status" in axial) return null;
  const { surfaces } = geometry;
  const faces = physicalFaces(surfaces);
  const encountersFor = (trace: EngineTraceResult<"hits">, includeLoopEnding = false): PhysicalEncounter[] => {
    let enteredIndex = 1;
    return trace.hits.flatMap((hit) => {
      if (!hit.incidentDirection || !hit.outgoingDirection) return [];
      if (hit.clipped && !(includeLoopEnding && hit.clipReason === "loop-detected" && !hit.failureReason)) return [];
      const i = hit.surfaceIndex;
      const surface = surfaces[i];
      const interaction = surface.interaction.type;
      const incident = incidentSideFor(hit.incidentDirection, hit.normal);
      if (interaction === "refract") enteredIndex = resolvedNextIndex(i, incident, surface, surfaces, indexAtSurface);
      const face = faces[i];
      // Index changes use each zone's authored normal. Compare travel relative
      // to one common plane orientation even if a zone reverses that normal.
      const faceNormal = surfaces[face].profile.planeNormal;
      const side =
        faceNormal || surface.profile.planeNormal
          ? incidentSideFor(hit.incidentDirection, faceNormal ?? AXIAL_NORMAL)
          : incident;
      return surface.diffractive
        ? [{ face, interaction, side, enteredIndex, phase: surface.diffractive }]
        : [{ face, interaction, side, enteredIndex }];
    });
  };
  const candidate = (trace: EngineTraceResult<"hits"> | null) => {
    if (trace?.status !== "ok" || !trace.reachedImagePlane || (authored && !trace.completedAuthoredOrder)) return null;
    return encountersFor(trace);
  };
  const tilted = (normal: Vec3 | null) => normal !== null && (normal[0] !== 0 || normal[1] !== 0);
  const selected =
    "status" in axial
      ? candidate(axial)
      : scanAxialPath(
          axial,
          candidate,
          !!authored,
          !authored && (tilted(geometry.imagePlane.normal) || surfaces.some((s) => tilted(s.profile.planeNormal))),
        );
  if (!selected) return null;
  for (const encounter of selected) Object.freeze(encounter);
  const encounters = Object.freeze(selected);
  return Object.freeze<DesignPath>({
    source: authored ? "authored" : "scan",
    encounters,
    encountersFor,
    classify(trace) {
      // Loop detection marks the hit clipped after its outgoing direction has been recorded.
      const path = encountersFor(trace, true);
      // Once the ray has left the design sequence, its termination cannot make it an unresolved design ray.
      const prefix = path.length < encounters.length ? encounters.slice(0, path.length) : encounters;
      if (!sameEncounters(path, prefix)) return "stray-path";
      if (trace.status !== "ok") {
        const reason = trace.hits.find((hit) => hit.clipped)?.clipReason;
        if (reason === "block-surface" || reason === "inactive-side-block" || reason === "inner-hole")
          return "obstructed";
        if (reason === "semi-diameter" || trace.failureReason === "totalInternalReflection") return "vignetted";
        if (trace.endedInInnerHole && trace.failureReason === "noBracket") {
          // Refractive zones of the same annular mirror body may already have
          // been missed before the ray reaches the coating's hole.
          const next = encounters.slice(path.length).find((entry) => entry.interaction === "reflect");
          if (next?.interaction === "reflect" && next.face === faces[trace.terminalSurfaceIndex]) return "obstructed";
        }
        return "failed";
      }
      if (!trace.reachedImagePlane) return trace.endedInInnerHole ? "obstructed" : "failed";
      return path.length === encounters.length ? "transmitted" : "stray-path";
    },
  });
}
