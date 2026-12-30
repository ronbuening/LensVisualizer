/**
 * Every registered mount specification, read synchronously.
 *
 * Importing this module fills `MOUNT_SPECS` with all of them. The server entry does so because a prerendered page is
 * rendered in one synchronous pass, and tests and reports do because they read the whole registry. Browser code
 * must not import it: it would bundle every spec into one chunk again (`index.ts`).
 */

import { MOUNT_SPEC_IDS, MOUNT_SPECS, registerMountSpec, type MountSpecModule } from "./index.js";

const MODULES = import.meta.glob<MountSpecModule>("./*.mount.ts", { eager: true });
const INPUTS = Object.values(MODULES).map((mod) => mod.default);

/* Registry order, and only registered files, so this module and the browser agree on which mounts have a spec. */
for (const mountId of MOUNT_SPEC_IDS) {
  const input = INPUTS.find((candidate) => candidate.mountId === mountId);
  if (input) registerMountSpec(input);
}

export { MOUNT_SPECS };
