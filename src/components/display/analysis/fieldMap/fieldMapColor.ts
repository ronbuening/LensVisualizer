/** Colour ramp sampling for the field map's fill layer. */

function channels(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16)) as [number, number, number];
}

/**
 * Sample a theme ramp, linear in sRGB between its stops as an SVG gradient is.
 *
 * @param ramp - six-digit hex stops, lowest value first
 * @param position - 0 at the first stop to 1 at the last; clamped
 * @returns `rgb()` colour
 */
export function rampColor(ramp: readonly string[], position: number): string {
  const at = Math.min(1, Math.max(0, Number.isFinite(position) ? position : 0)) * (ramp.length - 1);
  const index = Math.min(ramp.length - 2, Math.floor(at));
  const a = channels(ramp[index]);
  const b = channels(ramp[index + 1]);
  const mix = a.map((channel, i) => Math.round(channel + (b[i] - channel) * (at - index)));
  return `rgb(${mix.join(",")})`;
}

/**
 * Where a value sits on a ramp that spans a domain.
 *
 * @param value - value in the domain's unit
 * @param domain - the ramp's value range
 * @returns 0 to 1; the middle for a flat domain
 */
export function rampPosition(value: number, domain: { min: number; max: number }): number {
  const span = domain.max - domain.min;
  return span > 0 ? Math.min(1, Math.max(0, (value - domain.min) / span)) : 0.5;
}
