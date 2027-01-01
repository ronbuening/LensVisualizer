/**
 * Sensor-stack types — what a rear plate physically is, how a prescription relates to a camera's sensor glass, and the
 * camera profiles a simulation can put in its place.
 *
 * Function and ownership are separate facts: a protective window can belong to the camera without being part of the
 * sensor stack, and a filter can sit in the lens. Field rules are in `src/lens-data/LENS_DATA_SPEC.md` § Rear Plates and
 * § Sensor Stack; resolution is in `agent_docs/architecture/optics-engine.md` § Sensor Stack Simulation.
 */

import type { LensMountId } from "../utils/catalog/lensTaxonomy.js";

/* ── What a rear plate is ── */

/** Physical purpose of a rear plate. The first five can be layers of a camera's sensor stack; the rest never are. */
export const REAR_PLATE_ROLES = [
  /** Glass covering the sensor itself. */
  "coverGlass",
  /** Optical low-pass (anti-aliasing) filter. */
  "lowPassFilter",
  /** Infrared- or UV/IR-cut filter. */
  "infraredCutFilter",
  /** One plate the source uses for the whole of the cover glass and filters. */
  "sensorStack",
  /** A filter whose kind the source does not say; `owner` tells a camera filter from one in the lens. */
  "opticalFilter",
  /** Environmental or housing window. */
  "protectiveWindow",
  /** Plane-parallel equivalent of a prism or beam splitter. */
  "prism",
  /** Reviewed, and the source does not settle what it is. */
  "unresolved",
] as const;
export type RearPlateRole = (typeof REAR_PLATE_ROLES)[number];

/** Roles that can make up a camera's sensor assembly. */
export const SENSOR_STACK_LAYER_ROLES = [
  "coverGlass",
  "lowPassFilter",
  "infraredCutFilter",
  "sensorStack",
  "opticalFilter",
] as const satisfies readonly RearPlateRole[];
export type SensorStackLayerRole = (typeof SENSOR_STACK_LAYER_ROLES)[number];

/** Whose part the plate is, independent of what it does. */
export const REAR_PLATE_OWNERS = ["camera", "lens", "unknown"] as const;
export type RearPlateOwner = (typeof REAR_PLATE_OWNERS)[number];

/** How the identity was established: the source says so, or it is read from the drawing, table or placement. */
export const REAR_PLATE_BASES = ["stated", "inferred"] as const;
export type RearPlateBasis = (typeof REAR_PLATE_BASES)[number];

/** A reviewed plate's identity. Absent on a plate nobody has reviewed; none of it affects tracing. */
export interface RearPlateIdentity {
  role: RearPlateRole;
  owner: RearPlateOwner;
  basis: RearPlateBasis;
  /** The source wording or drawing the identity rests on, and any conflict left open. */
  evidence: string;
}

/* ── Profiles ── */

/** Where a profile's thicknesses come from. */
export const SENSOR_STACK_PROFILE_KINDS = [
  /** Every layer thickness was measured on a physical camera. */
  "measured",
  /** The plate the camera maker's own lens patents design for. */
  "patentEquivalent",
  /** Representative: at least one thickness is assumed or taken from other cameras. */
  "estimated",
] as const;
export type SensorStackProfileKind = (typeof SENSOR_STACK_PROFILE_KINDS)[number];

/** One physical layer, ordered lens → image. */
export interface SensorStackLayer {
  /** What the layer is; one of the sensor-stack roles. */
  role: SensorStackLayerRole;
  thicknessMm: number;
  /** d-line index and Abbe number. */
  nd: number;
  vd: number;
  /** Relative partial dispersion deviation from the engine's d-line normal line. */
  dPgF?: number;
  /** Catalog glass whose dispersion the trace uses; left out, dispersion is estimated from the Abbe number. */
  glass?: string;
  /** Physical air after the layer in mm; the last layer's reaches the image. */
  gapAfterMm: number;
  /** Published clear semi-diameter. Left out, the layer never clips a ray. */
  sd?: number;
}

/** The optical and provenance content of a stack, as a lens file writes one inline. */
export interface SensorStackProfileData {
  /** Short display name in plain English: maker and camera or design family. */
  name: string;
  kind: SensorStackProfileKind;
  layers: SensorStackLayer[];
  /** Citations for the thicknesses and materials. */
  sources: string[];
  /** What the sources do not settle and the profile assumes. */
  assumptions?: string;
}

/** A shared registry profile. The id is stable and versioned: changed optics get a new id. */
export interface SensorStackProfile extends SensorStackProfileData {
  id: string;
  /** Mounts whose cameras the profile may stand for. */
  mounts: readonly LensMountId[];
}

/** Reserved id under which a lens file's own inline profile is selected. */
export const LENS_FILE_PROFILE_ID = "lens-file";

/* ── How a lens relates to sensor glass ── */

/**
 * What stands between the last lens surface and the image in the source prescription.
 * - `assembly`: the last `plates` rear plates are the source's complete sensor glass.
 * - `air`: the source lists no sensor glass and its last gap is physical air to the image.
 * - `airEquivalent`: the last gap already counts sensor glass as air (t/n), so the physical distance is not recorded.
 * - `unresolved`: reviewed, and the plates or the gap cannot be interpreted.
 * - `none`: the design has no digital sensor behind it (film-only mount, camera tube).
 */
export const SENSOR_STACK_SOURCES = ["assembly", "air", "airEquivalent", "unresolved", "none"] as const;
export type SensorStackSource = (typeof SENSOR_STACK_SOURCES)[number];

/** A registry profile id, an inline profile, or `null` for no automatic default. */
export type SensorStackDefault = string | SensorStackProfileData | null;

/** A lens's reviewed relation to camera sensor glass. Absent means unreviewed: the source prescription only. */
export interface SensorStackPolicyData {
  source: SensorStackSource;
  /** Trailing rear plates that make up the assembly; with `source: "assembly"` alone. */
  plates?: number;
  /** What the classification rests on, where the plates' own evidence does not already say. */
  note?: string;
  /** Verified air to a non-digital image plane. Allows only an explicit optical comparison. */
  comparisonAir?: true;
  /** Mount a camera simulation starts from on a multi-mount lens. */
  defaultMount?: LensMountId;
  /** Lens-wide default profile. `null` turns automatic defaults off; left out, the mount's default applies. */
  profile?: SensorStackDefault;
  /** Overrides of `profile` and of the shared default for single mounts. */
  byMount?: Partial<Record<LensMountId, SensorStackDefault>>;
}

/* ── Simulation ── */

/** Whether the image plane keeps its physical position or moves to hold paraxial focus. */
export type SensorStackImagePlane = "fixed" | "refocused";

/** What a simulated prescription did to its source; travels beside the prescription, never inside it. */
export interface SensorStackSimulation {
  profileId: string;
  profile: SensorStackProfileData;
  mountId: LensMountId | null;
  /** The source system's own name; the simulated system's name also carries the profile. */
  sourceName: string;
  /** How the source space was read: its assembly replaced, or a stack put into air or an air-equivalent gap. */
  sourceState: Extract<SensorStackSource, "assembly" | "air" | "airEquivalent">;
  imagePlane: SensorStackImagePlane;
  /** Physical glass in the source assembly and in the simulated one, in mm. */
  sourceGlassMm: number;
  glassMm: number;
  /** Air ahead of the first layer at the first zoom station and focus row, in mm. */
  frontGapMm: number;
  /** Last surface spacing before glass substitution, for checking source corrections. */
  sourceLastGapMm?: number;
  /** How far the stack moves the paraxial image from the image plane, positive away from the lens, in mm. */
  focusShiftMm: number;
  /** How far the image plane moved from its source position, positive away from the lens, in mm. */
  imagePlaneShiftMm: number;
  /** Source-certified close-focus distances the simulated system no longer meets. */
  droppedConjugates: boolean;
}
