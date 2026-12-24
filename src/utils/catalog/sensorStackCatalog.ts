/**
 * Sensor-stack selection — turns a reader's choice of camera into a simulated system, or says why it cannot.
 *
 * A selection is a short token, held in state and in the URL per lens pane. `null` is the source prescription, which
 * is always the starting view. A token names a mount and a profile, either of which can be left to the rules below:
 *
 * - Mount: the reader's, else the lens file's `defaultMount`, else the only one there is. A lens for several mounts
 *   without an authored default asks; the order of `catalog.lensMounts` never decides.
 * - Profile: the reader's, else the lens file's for that mount, else the lens file's own default, else the mount's
 *   reviewed default for the image format. `null` in a lens file ends the search. A lens whose source already lists its
 *   whole sensor stack keeps that stack unless the reader or the lens file names another.
 *
 * Nothing here falls back to another camera: a token that no longer resolves leaves the source prescription on screen
 * with the reason beside it.
 */

import type { CanonicalLens } from "../../optics/buildLens.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { SensorStackRefusal } from "../../optics/sensorStack.js";
import { sensorStackEligibility, simulateSensorStack } from "../../optics/sensorStack.js";
import { LENS_FILE_PROFILE_ID } from "../../types/sensorStack.js";
import type {
  SensorStackDefault,
  SensorStackProfile,
  SensorStackProfileData,
  SensorStackSimulation,
} from "../../types/sensorStack.js";
import { parseSensorStackToken } from "../state/sensorStackToken.js";
import { isLensMountId } from "./lensTaxonomy.js";
import type { LensMountId } from "./lensTaxonomy.js";
import { SENSOR_STACK_MOUNT_DEFAULTS, sensorStackProfile, sensorStackProfilesForMount } from "./sensorStackProfiles.js";

/* ── Resolution ── */

/** Why a selection shows the source prescription instead of a simulation. The interface words each one. */
export type SensorStackProblem =
  | SensorStackRefusal
  | "unknown-mount"
  | "choose-mount"
  | "unknown-profile"
  | "profile-mount"
  | "default-off"
  | "no-default";

export type SensorStackResolution =
  /** The source prescription, as asked. */
  | { status: "source" }
  /** Camera simulation with nothing to change: the source already lists its whole sensor stack. */
  | { status: "source-stack"; mountId: LensMountId | null }
  | {
      status: "simulated";
      mountId: LensMountId | null;
      simulation: SensorStackSimulation;
      /** The profile came from the defaults, not from the reader. */
      automatic: boolean;
      /** The chosen stack is optically the source's own. */
      identical: boolean;
    }
  | { status: "unavailable"; mountId: LensMountId | null; problem: SensorStackProblem };

export interface ResolvedSensorStack {
  /** The system to build: simulated, or the source prescription in every other case. */
  lens: CanonicalLens;
  resolution: SensorStackResolution;
}

interface NamedProfile {
  id: string;
  profile: SensorStackProfileData;
}

/** A lens file's own default, resolved to a profile; null when the file turns defaults off. */
function namedProfile(value: SensorStackDefault): NamedProfile | null {
  if (value === null) return null;
  if (typeof value !== "string") return { id: LENS_FILE_PROFILE_ID, profile: value };
  const profile = sensorStackProfile(value);
  return profile ? { id: profile.id, profile } : null;
}

/** The lens file's default for a mount: the mount's own entry first, then the lens-wide one. */
function lensFileDefault(lens: CanonicalLens, mountId: LensMountId | null): SensorStackDefault | undefined {
  const policy = lens.sensorStack;
  const forMount = mountId ? policy?.byMount?.[mountId] : undefined;
  return forMount !== undefined ? forMount : policy?.profile;
}

function mountDefault(lens: CanonicalLens, mountId: LensMountId | null): SensorStackProfile | undefined {
  const entry = mountId ? SENSOR_STACK_MOUNT_DEFAULTS[mountId] : undefined;
  if (!entry) return undefined;
  const format = lens.catalog.imageFormat;
  return sensorStackProfile((format && entry.byFormat?.[format]) || entry.profile);
}

/**
 * Resolve a selection against the system it is for.
 *
 * @param lens - canonical lens, already composed with its converter
 * @param mounts - mounts the system fits; with a converter, those both parts share
 * @param token - the selection token, or null for the source prescription
 * @returns the system to build and what the selection came to
 */
export function resolveSensorStack(
  lens: CanonicalLens,
  mounts: readonly LensMountId[],
  token: string | null | undefined,
): ResolvedSensorStack {
  const selection = parseSensorStackToken(token);
  if (!selection) return { lens, resolution: { status: "source" } };
  const unavailable = (problem: SensorStackProblem, mountId: LensMountId | null = null): ResolvedSensorStack => ({
    lens,
    resolution: { status: "unavailable", mountId, problem },
  });

  const eligibility = sensorStackEligibility(lens);
  if (!eligibility.ok) return unavailable(eligibility.reason);

  let mountId: LensMountId | null = null;
  if (selection.mountId !== null) {
    if (!isLensMountId(selection.mountId) || !mounts.includes(selection.mountId)) return unavailable("unknown-mount");
    mountId = selection.mountId;
  } else {
    const authored = lens.sensorStack?.defaultMount;
    if (authored && mounts.includes(authored)) mountId = authored;
    else if (mounts.length === 1) mountId = mounts[0];
    else if (mounts.length > 1) return unavailable("choose-mount");
  }

  let chosen: NamedProfile;
  let automatic = false;
  if (selection.profileId !== null) {
    const fromFile = lensFileDefault(lens, mountId);
    if (selection.profileId === LENS_FILE_PROFILE_ID) {
      const own = fromFile !== undefined && typeof fromFile !== "string" ? namedProfile(fromFile) : null;
      if (!own) return unavailable("unknown-profile", mountId);
      chosen = own;
    } else {
      const profile = sensorStackProfile(selection.profileId);
      if (!profile) return unavailable("unknown-profile", mountId);
      if (mountId === null || !profile.mounts.includes(mountId)) return unavailable("profile-mount", mountId);
      chosen = { id: profile.id, profile };
    }
  } else {
    automatic = true;
    const fromFile = lensFileDefault(lens, mountId);
    const authored = fromFile === undefined ? undefined : namedProfile(fromFile);
    if (authored === null) return unavailable("default-off", mountId);
    if (authored) chosen = authored;
    else if (eligibility.sourceState === "assembly") {
      return { lens, resolution: { status: "source-stack", mountId } };
    } else {
      const shared = mountDefault(lens, mountId);
      if (!shared) return unavailable("no-default", mountId);
      chosen = { id: shared.id, profile: shared };
    }
  }

  const result = simulateSensorStack(lens, {
    profileId: chosen.id,
    profile: chosen.profile,
    mountId,
    imagePlane: selection.refocused ? "refocused" : "fixed",
  });
  if (!result.ok) return unavailable(result.reason, mountId);
  return {
    lens: result.lens,
    resolution: {
      status: "simulated",
      mountId,
      simulation: result.simulation,
      automatic,
      identical: result.identical,
    },
  };
}

/* ── Choices for the control ── */

export interface SensorStackProfileOption {
  id: string;
  profile: SensorStackProfileData;
  /** The profile camera simulation picks for the mount without a choice. */
  isDefault: boolean;
}

export interface SensorStackOptions {
  /** Mounts the system fits, in catalog order, which carries no preference. */
  mounts: readonly LensMountId[];
  /** Profiles that can stand for each mount. */
  profiles: Readonly<Partial<Record<LensMountId, readonly SensorStackProfileOption[]>>>;
  /** Why no stack can be simulated at all; null when one can. */
  refusal: SensorStackRefusal | null;
}

/**
 * What the control offers for a system, or null where it has nothing to say: a lens nobody has reviewed that lists no
 * plates either.
 *
 * @param lens - canonical lens, already composed with its converter
 * @param mounts - mounts the system fits; with a converter, those both parts share
 */
export function sensorStackOptions(lens: CanonicalLens, mounts: readonly LensMountId[]): SensorStackOptions | null {
  if (!lens.sensorStack && !lens.rearPlates?.length) return null;
  const eligibility = sensorStackEligibility(lens);
  if (!eligibility.ok) return { mounts, profiles: {}, refusal: eligibility.reason };
  const profiles: Partial<Record<LensMountId, readonly SensorStackProfileOption[]>> = {};
  for (const mount of mounts) {
    const fromFile = lensFileDefault(lens, mount);
    const authored = fromFile === undefined ? undefined : namedProfile(fromFile);
    const shared =
      fromFile === undefined && eligibility.sourceState !== "assembly" ? mountDefault(lens, mount) : undefined;
    const defaultId = authored?.id ?? shared?.id;
    const own =
      authored?.id === LENS_FILE_PROFILE_ID ? [{ id: authored.id, profile: authored.profile, isDefault: true }] : [];
    profiles[mount] = [
      ...own,
      ...sensorStackProfilesForMount(mount).map((profile) => ({
        id: profile.id,
        profile,
        isDefault: profile.id === defaultId,
      })),
    ];
  }
  return { mounts, profiles, refusal: null };
}

/**
 * Identity of the camera stack a built lens carries, for keys and resets.
 *
 * @param lens - runtime lens, or undefined before one is built
 * @returns the simulated system's key, or null for a source prescription
 */
export function simulatedStackIdentity(lens: RuntimeLens | undefined): string | null {
  return lens?.sensorStackSimulation ? lens.source.key : null;
}
