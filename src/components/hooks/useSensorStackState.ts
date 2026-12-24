import { useMemo } from "react";
import { resolveCameraSystem, sensorStackOptionsForSystem } from "../../utils/catalog/teleconverterCatalog.js";
import type { SensorStackControlState } from "../controls/SensorStackControl.js";

/**
 * What the sensor-stack control shows for one pane's system.
 *
 * @param lensKey - the pane's loaded catalog lens; null for a pane that is not shown
 * @param teleconverterKey - converter mounted on it, or null
 * @param token - the pane's sensor-stack selection, or null for the source prescription
 * @returns the control's state, or null where the control has nothing to say
 */
export default function useSensorStackState(
  lensKey: string | null,
  teleconverterKey: string | null,
  token: string | null,
): SensorStackControlState | null {
  return useMemo(() => {
    if (lensKey === null) return null;
    const options = sensorStackOptionsForSystem(lensKey, teleconverterKey);
    /* A link can name a camera for a lens that offers none: the control then appears to say so. */
    if (!options && token === null) return null;
    const { lens, resolution } = resolveCameraSystem(lensKey, teleconverterKey, token);
    return { token, options, resolution, plates: lens.rearPlates ?? [], policy: lens.sensorStack ?? null };
  }, [lensKey, teleconverterKey, token]);
}
