/**
 * Radial profiles for the field map: one analysis curve as values against image-plane radius.
 *
 * A profile's nodes are an existing analysis result's own samples; nothing here traces or recomputes a value. Between
 * two nodes the value is linear, as the analysis charts draw their lines, so a contour sits where the chart's line
 * crosses that level.
 */

/** One sample of an analysis curve, placed on the image plane. */
export interface RadialProfileNode {
  /** Distance from the optical axis on the image plane, in mm. */
  radiusMm: number;
  /** The analysis result's own value there; null where that result has none, which breaks the profile. */
  value: number | null;
  /** Object-space field angle of the sample in degrees, when its source reports one. */
  fieldAngleDeg?: number | null;
}

/** An analysis curve against image-plane radius, with nodes in increasing radius. */
export interface RadialProfile {
  nodes: readonly RadialProfileNode[];
}

/** A value read from a profile between two of its nodes. */
export interface RadialProfileReading {
  value: number;
  /** Field angle interpolated between the same two nodes; null when either has none. */
  fieldAngleDeg: number | null;
}

/**
 * Order samples by radius and drop those without a finite position.
 *
 * @param nodes - samples in any order; a non-finite value is kept as a break
 * @returns profile with nodes in increasing radius
 */
export function radialProfile(nodes: readonly RadialProfileNode[]): RadialProfile {
  return {
    nodes: nodes
      .filter((node) => Number.isFinite(node.radiusMm) && node.radiusMm >= 0)
      .map((node) => (node.value !== null && Number.isFinite(node.value) ? node : { ...node, value: null }))
      .sort((a, b) => a.radiusMm - b.radiusMm),
  };
}

/**
 * Read a profile at one radius.
 *
 * @param profile - nodes in increasing radius
 * @param radiusMm - distance from the optical axis in mm
 * @returns the value there, or null outside the nodes or across a break
 */
export function readRadialProfile(profile: RadialProfile, radiusMm: number): RadialProfileReading | null {
  const { nodes } = profile;
  if (!Number.isFinite(radiusMm) || nodes.length === 0) return null;
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node.radiusMm === radiusMm && node.value !== null) {
      return { value: node.value, fieldAngleDeg: node.fieldAngleDeg ?? null };
    }
    const next = nodes[i + 1];
    if (!next || radiusMm < node.radiusMm || radiusMm > next.radiusMm) continue;
    if (node.value === null || next.value === null) continue;
    const span = next.radiusMm - node.radiusMm;
    const k = span > 0 ? (radiusMm - node.radiusMm) / span : 0;
    const a = node.fieldAngleDeg;
    const b = next.fieldAngleDeg;
    return {
      value: node.value + (next.value - node.value) * k,
      fieldAngleDeg: typeof a === "number" && typeof b === "number" ? a + (b - a) * k : null,
    };
  }
  return null;
}

/**
 * Radii at which a profile crosses one level.
 *
 * A node that sits exactly on the level counts once, on the segment that arrives at it, so a profile that touches a
 * level and turns back draws one ring and a profile that starts on a level draws none at its first node.
 *
 * @param profile - nodes in increasing radius
 * @param level - value of the contour
 * @returns crossing radii in mm, in increasing order
 */
export function contourRadii(profile: RadialProfile, level: number): number[] {
  const radii: number[] = [];
  const { nodes } = profile;
  for (let i = 0; i + 1 < nodes.length; i++) {
    const a = nodes[i];
    const b = nodes[i + 1];
    if (a.value === null || b.value === null) continue;
    const rising = a.value < level && b.value >= level;
    const falling = a.value > level && b.value <= level;
    if (!rising && !falling) continue;
    const k = (level - a.value) / (b.value - a.value);
    radii.push(a.radiusMm + (b.radiusMm - a.radiusMm) * k);
  }
  return radii;
}

/**
 * Value range over a profile's nodes.
 *
 * @param profile - nodes in increasing radius
 * @returns smallest and largest node value, or null when no node has one
 */
export function radialProfileRange(profile: RadialProfile): { min: number; max: number } | null {
  let min = Infinity;
  let max = -Infinity;
  for (const node of profile.nodes) {
    if (node.value === null) continue;
    if (node.value < min) min = node.value;
    if (node.value > max) max = node.value;
  }
  return min <= max ? { min, max } : null;
}

/**
 * Radius of the outermost node that has a value.
 *
 * @param profile - nodes in increasing radius
 * @returns radius in mm, or null when no node has a value
 */
export function radialProfileExtentMm(profile: RadialProfile): number | null {
  for (let i = profile.nodes.length - 1; i >= 0; i--) {
    if (profile.nodes[i].value !== null) return profile.nodes[i].radiusMm;
  }
  return null;
}
