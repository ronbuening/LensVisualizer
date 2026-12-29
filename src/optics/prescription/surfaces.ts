/**
 * Compile physical surfaces — shared by runtime construction and prepared-state normalization.
 *
 * Keeps profiles and interactions identical before and after build-time constants are derived.
 */

import type { SurfaceData } from "../../types/optics.js";
import type { CompiledSurface } from "../types.js";
import { createSurfaceProfile } from "../geometry/surfaceProfile.js";
import { resolveRimCut, resolveRimExtension } from "../geometry/rimCut.js";
import type { RimCut } from "../geometry/rimCut.js";
import type { SurfaceProfile } from "../types.js";
import { compileDiffractivePhase } from "../math/diffractivePhase.js";
import { compileSurfaceInteraction } from "./interactions.js";

/**
 * Compile the current physical prescription without constructing a runtime lens.
 *
 * @param runtimeSurfaces - surfaces with current gaps and apertures, in mm
 * @param sourceSurfaces - authored records retained for provenance
 * @param aspheresByIndex - coefficients indexed by physical surface
 * @returns immutable profiles and optical interaction records
 */
export function compileSurfaces(
  runtimeSurfaces: readonly SurfaceData[],
  sourceSurfaces: readonly SurfaceData[],
  aspheresByIndex: Readonly<Record<number, NonNullable<CompiledSurface["asphere"]>>>,
): readonly CompiledSurface[] {
  return Object.freeze(
    runtimeSurfaces.map((surface, physicalIndex) => {
      const asphere = aspheresByIndex[physicalIndex] ?? null;
      const profile = createSurfaceProfile(surface, asphere ?? undefined);
      const rimCut = compileRimCut(surface, profile);
      const rimLand =
        rimCut ??
        (surface.rimExtensionSd === undefined
          ? null
          : resolveRimExtension(profile.sag, surface.sd, surface.rimExtensionSd));
      const aperture = surface.airAperture;
      const schedule =
        aperture &&
        Object.freeze({
          ...aperture,
          sd: typeof aperture.sd === "number" ? aperture.sd : Object.freeze([...aperture.sd]),
        });
      return Object.freeze({
        physicalIndex,
        label: surface.label,
        R: surface.R,
        d: surface.d,
        nd: surface.nd,
        sd: surface.sd,
        innerSd: surface.innerSd ?? null,
        ...(surface.clearSd === undefined ? {} : { clearSd: surface.clearSd }),
        ...(schedule && { airApertureSchedule: schedule }),
        rimCut,
        rimLand: rimLand && Object.freeze(rimLand),
        clips: surface.clips !== false,
        elemId: surface.elemId,
        stopPlacement: surface.stopPlacement ?? null,
        asphere,
        diffractive: compileDiffractivePhase(surface.diffractive),
        interaction: compileSurfaceInteraction(surface.interaction),
        profile,
        source: Object.freeze({ ...sourceSurfaces[physicalIndex] }),
      });
    }),
  );
}

function compileRimCut(surface: SurfaceData, profile: SurfaceProfile): RimCut | null {
  if (surface.rimCutDepthMm === undefined) return null;
  const cut = resolveRimCut(profile.sag, surface.sd, surface.rimCutDepthMm);
  return cut && Object.freeze(cut);
}
