/** Reviewed plate identities and the lens-level sensor-stack policy. Neither affects tracing, so both are optional. */

import {
  LENS_FILE_PROFILE_ID,
  REAR_PLATE_BASES,
  REAR_PLATE_OWNERS,
  REAR_PLATE_ROLES,
  SENSOR_STACK_LAYER_ROLES,
  SENSOR_STACK_PROFILE_KINDS,
  SENSOR_STACK_SOURCES,
} from "../../../types/sensorStack.js";
import { sensorStackProfile } from "../../../utils/catalog/sensorStackProfiles.js";
import type { UntrustedLensData } from "./context.js";

const IDENTITY_FIELDS = ["role", "owner", "basis", "evidence"];
const POLICY_FIELDS = ["source", "plates", "comparisonAir", "note", "defaultMount", "profile", "byMount"];
const PROFILE_FIELDS = ["name", "kind", "layers", "sources", "assumptions"];
const LAYER_FIELDS = ["role", "thicknessMm", "nd", "vd", "dPgF", "glass", "gapAfterMm", "sd"];
const STACK_ROLES: readonly string[] = SENSOR_STACK_LAYER_ROLES;

const isRecord = (value: unknown): value is UntrustedLensData =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const isText = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
const isFiniteNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

function refuseUnknown(record: UntrustedLensData, known: readonly string[], at: string, errors: string[]): void {
  for (const field of Object.keys(record)) {
    if (record[field] !== undefined && !known.includes(field)) errors.push(`${at}.${field} is not a known field`);
  }
}

function requireOneOf(value: unknown, allowed: readonly string[], at: string, errors: string[]): void {
  if (typeof value !== "string" || !allowed.includes(value)) {
    errors.push(`${at} must be one of ${allowed.map((entry) => JSON.stringify(entry)).join(", ")}`);
  }
}

/**
 * Check one plate's reviewed identity.
 *
 * @param identity - the authored `identity`
 * @param at - path of the plate, e.g. `rearPlates[0]`
 * @param errors - collects refusals
 */
export function validateRearPlateIdentity(identity: unknown, at: string, errors: string[]): void {
  const path = `${at}.identity`;
  if (!isRecord(identity)) {
    errors.push(`${path} must be an object when provided`);
    return;
  }
  refuseUnknown(identity, IDENTITY_FIELDS, path, errors);
  requireOneOf(identity.role, REAR_PLATE_ROLES, `${path}.role`, errors);
  requireOneOf(identity.owner, REAR_PLATE_OWNERS, `${path}.owner`, errors);
  requireOneOf(identity.basis, REAR_PLATE_BASES, `${path}.basis`, errors);
  if (!isText(identity.evidence)) errors.push(`${path}.evidence must quote or describe what the identity rests on`);
}

function validateProfile(profile: UntrustedLensData, at: string, errors: string[]): void {
  refuseUnknown(profile, PROFILE_FIELDS, at, errors);
  if (!isText(profile.name)) errors.push(`${at}.name must be a non-empty string`);
  requireOneOf(profile.kind, SENSOR_STACK_PROFILE_KINDS, `${at}.kind`, errors);
  if (!Array.isArray(profile.sources) || profile.sources.length === 0 || !profile.sources.every(isText)) {
    errors.push(`${at}.sources must be a non-empty list of citations`);
  }
  if (profile.assumptions !== undefined && !isText(profile.assumptions)) {
    errors.push(`${at}.assumptions must be a non-empty string when provided`);
  }
  if (!Array.isArray(profile.layers) || profile.layers.length === 0) {
    errors.push(`${at}.layers must be a non-empty list, ordered lens to image`);
    return;
  }
  profile.layers.forEach((layer: unknown, index: number) => {
    const path = `${at}.layers[${index}]`;
    if (!isRecord(layer)) {
      errors.push(`${path} must be an object`);
      return;
    }
    refuseUnknown(layer, LAYER_FIELDS, path, errors);
    requireOneOf(layer.role, SENSOR_STACK_LAYER_ROLES, `${path}.role`, errors);
    if (!isFiniteNumber(layer.thicknessMm) || layer.thicknessMm <= 0) errors.push(`${path}.thicknessMm must be > 0`);
    if (!isFiniteNumber(layer.nd) || layer.nd <= 1) errors.push(`${path}.nd must be a finite index > 1`);
    if (!isFiniteNumber(layer.vd) || layer.vd <= 0) errors.push(`${path}.vd must be a finite Abbe number > 0`);
    if (layer.dPgF !== undefined && !isFiniteNumber(layer.dPgF)) errors.push(`${path}.dPgF must be finite`);
    if (!isFiniteNumber(layer.gapAfterMm) || layer.gapAfterMm < 0) errors.push(`${path}.gapAfterMm must be >= 0`);
    if (layer.sd !== undefined && (!isFiniteNumber(layer.sd) || layer.sd <= 0)) errors.push(`${path}.sd must be > 0`);
    if (layer.glass !== undefined && !isText(layer.glass)) errors.push(`${path}.glass must be a non-empty string`);
  });
}

/** A registry id, an inline profile or `null`, on a lens whose profiles may stand for `mounts`. */
function validateDefault(value: unknown, mounts: readonly unknown[], at: string, errors: string[]): void {
  if (value === null) return;
  if (isRecord(value)) {
    validateProfile(value, at, errors);
    return;
  }
  if (typeof value !== "string") {
    errors.push(`${at} must be a profile id, an inline profile or null`);
    return;
  }
  if (value === LENS_FILE_PROFILE_ID) {
    errors.push(`${at}: "${LENS_FILE_PROFILE_ID}" is the reserved id of an inline profile; write the profile here`);
    return;
  }
  const profile = sensorStackProfile(value);
  if (!profile) errors.push(`${at} "${value}" is not a registered sensor-stack profile`);
  else if (mounts.length > 0 && !profile.mounts.some((mount) => mounts.includes(mount))) {
    errors.push(`${at} "${value}" does not stand for a camera of ${mounts.join(", ")}`);
  }
}

/**
 * Check the lens-level policy against the plates it describes.
 *
 * @param data - lens data with its `rearPlates` and `lensMounts`
 * @param errors - collects refusals
 */
export function validateSensorStackPolicy(data: UntrustedLensData, errors: string[]): void {
  const policy = data.sensorStack;
  if (!isRecord(policy)) {
    errors.push(`"sensorStack" must be an object when provided`);
    return;
  }
  refuseUnknown(policy, POLICY_FIELDS, "sensorStack", errors);
  requireOneOf(policy.source, SENSOR_STACK_SOURCES, "sensorStack.source", errors);
  if (policy.note !== undefined && !isText(policy.note)) errors.push(`sensorStack.note must be a non-empty string`);
  const plates: UntrustedLensData[] = Array.isArray(data.rearPlates) ? data.rearPlates : [];
  const isStackLayer = (plate: UntrustedLensData) =>
    isRecord(plate?.identity) && plate.identity.owner === "camera" && STACK_ROLES.includes(plate.identity.role);

  if (
    policy.comparisonAir !== undefined &&
    (policy.comparisonAir !== true ||
      policy.source !== "none" ||
      plates.some((plate) => plate?.identity?.owner !== "lens" || plate.identity.role !== "protectiveWindow"))
  ) {
    errors.push(
      'sensorStack.comparisonAir requires true, source "none" and no rear plates except lens-owned protective windows',
    );
  }
  let ahead = plates;
  if (policy.source === "assembly") {
    if (!Number.isInteger(policy.plates) || policy.plates < 1 || policy.plates > plates.length) {
      errors.push(`sensorStack.plates must count the trailing "rearPlates" of the assembly (1..${plates.length})`);
      return;
    }
    ahead = plates.slice(0, plates.length - policy.plates);
    plates.slice(ahead.length).forEach((plate, index) => {
      if (!isStackLayer(plate)) {
        errors.push(
          `sensorStack.plates includes rearPlates[${ahead.length + index}], whose identity is not a camera-owned sensor-stack layer`,
        );
      }
    });
  } else {
    if (policy.plates !== undefined) errors.push(`sensorStack.plates is only for source "assembly"`);
    if (policy.note === undefined) {
      errors.push(`sensorStack.note is required with source "${policy.source}": say what the review rests on`);
    }
  }
  /* A camera layer outside the assembly would survive a replacement and be counted twice. */
  if (policy.source !== "unresolved") {
    ahead.forEach((plate, index) => {
      if (isStackLayer(plate)) {
        errors.push(`rearPlates[${index}] is a camera-owned sensor-stack layer that sensorStack.plates leaves out`);
      }
    });
  }

  const mounts: unknown[] = Array.isArray(data.lensMounts) ? data.lensMounts : [];
  if (policy.defaultMount !== undefined && !mounts.includes(policy.defaultMount)) {
    errors.push(`sensorStack.defaultMount must be one of the lens's mounts`);
  }
  if (policy.profile !== undefined) validateDefault(policy.profile, mounts, "sensorStack.profile", errors);
  if (policy.byMount !== undefined) {
    if (!isRecord(policy.byMount)) errors.push(`sensorStack.byMount must be an object keyed by mount id`);
    else {
      for (const [mount, value] of Object.entries(policy.byMount)) {
        const at = `sensorStack.byMount["${mount}"]`;
        if (!mounts.includes(mount)) errors.push(`${at}: the lens does not list this mount`);
        else validateDefault(value, [mount], at, errors);
      }
    }
  }
  const simulates = policy.source === "assembly" || policy.source === "air" || policy.source === "airEquivalent";
  const namesProfile = [policy.profile, ...Object.values(isRecord(policy.byMount) ? policy.byMount : {})].some(
    (value) => value !== undefined && value !== null,
  );
  if (!simulates && namesProfile) {
    errors.push(`sensorStack names a default profile, but source "${policy.source}" allows no simulation`);
  }
}
