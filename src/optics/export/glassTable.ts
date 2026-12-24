/** Glass names for the formats that define a glass by its indices: one short name per distinct set. */

import type { ExportMedium, ExportSurface } from "./exportTypes.js";

/** A medium whose `name` is the file's own name for it: `LV1`, `LV2`, … */
export type NamedGlass = ExportMedium;

/**
 * Name the glasses of a lens in surface order. The names start with `LV` because ray-optics takes a private CODE V
 * name that begins with `S` or `END` for that command.
 *
 * @param surfaces - exported surfaces
 * @returns the name after each surface, null for air, and the distinct glasses
 */
export function glassTable(surfaces: readonly ExportSurface[]): {
  names: readonly (string | null)[];
  glasses: readonly NamedGlass[];
} {
  const glasses = new Map<string, NamedGlass>();
  const names = surfaces.map(({ medium }) => {
    if (!medium) return null;
    const key = medium.indices.join();
    const glass = glasses.get(key) ?? { ...medium, name: `LV${glasses.size + 1}` };
    glasses.set(key, glass);
    return glass.name;
  });
  return { names, glasses: [...glasses.values()] };
}
