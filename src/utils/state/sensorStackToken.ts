/**
 * Sensor-stack selection tokens — the one spelling of a camera choice in viewer state and in the URL.
 *
 * `null` is the source prescription. A token keeps its spelling even when a lens cannot honour it, so a stale link is
 * reported beside the source view instead of vanishing; `resolveSensorStack` decides what it comes to.
 */

/** An explicit optical comparison names glass, never a mount or an automatic substitute. */
export const GLASS_ONLY = "glass";
const AUTO = "auto";
const REFOCUSED = "r";
/** `<mount|auto>.<profile|auto>`, with `.r` when the image plane follows focus. */
const TOKEN_PATTERN = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.([a-z0-9]+(?:-[a-z0-9]+)*)(\.r)?$/;
const TOKEN_MAX_LENGTH = 128;

export interface SensorStackSelection {
  /** The reader's camera mount; null leaves it to the lens. */
  mountId: string | null;
  /** The reader's profile; null leaves it to the defaults. */
  profileId: string | null;
  /** Move the image plane to hold paraxial focus instead of keeping it where the source has it. */
  refocused: boolean;
}

/** Camera simulation with every choice left to the defaults. */
export const AUTOMATIC_SENSOR_STACK: SensorStackSelection = { mountId: null, profileId: null, refocused: false };

export function sensorStackToken({ mountId, profileId, refocused }: SensorStackSelection): string {
  return `${mountId ?? AUTO}.${profileId ?? AUTO}${refocused ? `.${REFOCUSED}` : ""}`;
}

/** Read a token's syntax. Whether its mount and profile fit a lens is `resolveSensorStack`'s to say. */
export function parseSensorStackToken(token: string | null | undefined): SensorStackSelection | null {
  if (!token || token.length > TOKEN_MAX_LENGTH) return null;
  const match = TOKEN_PATTERN.exec(token);
  if (!match) return null;
  return {
    mountId: match[1] === AUTO ? null : match[1],
    profileId: match[2] === AUTO ? null : match[2],
    refocused: match[3] !== undefined,
  };
}
