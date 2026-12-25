/**
 * Spot metrics — size measures of a traced ray spot: its centroid, RMS radius, and the radii that enclose half and
 * four fifths of its energy.
 *
 * Geometric only: each point is where one ray lands, weighted by the pupil area it stands for, and diffraction is
 * not part of it. Coordinates and radii share the unit of the points passed in.
 */

export interface SpotPoint {
  x: number;
  y: number;
  /** Share of the beam's energy the ray stands for; only ratios between weights matter. */
  weight: number;
}

export interface SpotMetrics {
  centroidX: number;
  centroidY: number;
  /** Weighted root-mean-square distance from the centroid. */
  rmsRadius: number;
  /** Radius about the centroid that holds half the energy, or null for a spot too sparse to say. */
  ee50Radius: number | null;
  /** Radius about the centroid that holds 80 % of the energy, or null for a spot too sparse to say. */
  ee80Radius: number | null;
}

/** Below this many rays one ray moves an enclosed-energy radius by more than a tenth of the spot's energy. */
export const SPOT_ENCIRCLED_ENERGY_MIN_SAMPLES = 10;

/* Tolerance of the cumulative-weight comparison, as a share of the total: a sum of equal weights can fall one
 * rounding step short of the fraction it equals exactly. */
const WEIGHT_TOLERANCE = 1e-12;

/**
 * Radius about the centroid within which `fraction` of the total weight lands: the distance of the nearest ray at
 * which the weight enclosed so far reaches the fraction. With equal weights that is the ray at sorted index
 * `ceil(fraction · n) − 1`.
 */
function enclosedRadius(sorted: readonly { distance: number; weight: number }[], total: number, fraction: number) {
  const target = fraction * total - WEIGHT_TOLERANCE * total;
  let enclosed = 0;
  for (const { distance, weight } of sorted) {
    enclosed += weight;
    if (enclosed >= target) return distance;
  }
  return sorted[sorted.length - 1].distance;
}

/**
 * Measure a spot from its ray landings.
 * @param points - landings with their energy weights, in any one length unit
 * @returns the metrics in that unit, or null when no weight lands at all
 */
export function computeSpotMetrics(points: readonly SpotPoint[]): SpotMetrics | null {
  const totalWeight = points.reduce((sum, point) => sum + point.weight, 0);
  if (points.length === 0 || !(totalWeight > 1e-12)) return null;

  const centroidX = points.reduce((sum, point) => sum + point.x * point.weight, 0) / totalWeight;
  const centroidY = points.reduce((sum, point) => sum + point.y * point.weight, 0) / totalWeight;
  const rmsRadius = Math.sqrt(
    points.reduce((sum, point) => {
      const dx = point.x - centroidX;
      const dy = point.y - centroidY;
      return sum + point.weight * (dx * dx + dy * dy);
    }, 0) / totalWeight,
  );

  let ee50Radius: number | null = null;
  let ee80Radius: number | null = null;
  if (points.length >= SPOT_ENCIRCLED_ENERGY_MIN_SAMPLES) {
    const sorted = points
      .map((point) => ({ distance: Math.hypot(point.x - centroidX, point.y - centroidY), weight: point.weight }))
      .sort((left, right) => left.distance - right.distance);
    ee50Radius = enclosedRadius(sorted, totalWeight, 0.5);
    ee80Radius = enclosedRadius(sorted, totalWeight, 0.8);
  }
  return { centroidX, centroidY, rmsRadius, ee50Radius, ee80Radius };
}
