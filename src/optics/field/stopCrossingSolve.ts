/**
 * Bracket and refine exact stop crossings for chief and annular ray launches.
 *
 * The caller supplies the stop residual, so geometry can aim a design ray without depending on the field solver.
 */

export const CHIEF_RAY_MAX_ITERATIONS = 30;
export const CHIEF_RAY_BRACKET_EPSILON = 1e-9;
/** Stop-height residual, in mm, a launch solve accepts at fields of one degree and more. */
export const CHIEF_RAY_RESIDUAL_TOLERANCE = 1e-7;
const OBJECT_PLANE_BRACKET_SCAN_SAMPLES = 96;

export interface ChiefRayBracket {
  lo: number;
  hi: number;
  yLo: number;
  yHi: number;
}

interface StopCrossingSolve {
  yLaunch: number;
  status: "converged" | "paraxial-fallback" | "bracket-failed";
  iterations: number;
}

/**
 * Refine the legacy bracket, retaining its first midpoint and selected half.
 * Illinois weighting prevents a secant endpoint from sticking. A failed secant
 * trace replays bisection from the original bracket to retain its fallback result.
 *
 * @param heightAtStop - signed stop residual in mm at a launch height, or null on failure
 * @param bracket - launch interval in mm and the residual at each endpoint
 * @param paraxialLaunch - fallback launch height in mm when refinement loses the ray
 * @param residualTolerance - accepted absolute stop residual in mm
 * @returns launch height, convergence status and iteration count
 */
export function refineChiefRayBracket(
  heightAtStop: (launch: number) => number | null,
  bracket: ChiefRayBracket,
  paraxialLaunch: number,
  residualTolerance: number,
): StopCrossingSolve {
  const refine = (secant: boolean): StopCrossingSolve => {
    let { lo, hi, yLo: fLo, yHi: fHi } = bracket;
    let side = 0;
    for (let i = 0; i < CHIEF_RAY_MAX_ITERATIONS; i++) {
      const candidate = secant && i > 0 ? hi - (fHi * (hi - lo)) / (fHi - fLo) : NaN;
      const mid = candidate > lo && candidate < hi ? candidate : (lo + hi) / 2;
      const yMid = heightAtStop(mid);
      if (yMid === null) {
        if (secant && i > 0) return refine(false);
        return { yLaunch: paraxialLaunch, status: "paraxial-fallback", iterations: i + 1 };
      }
      if (Math.abs(yMid) < residualTolerance) {
        return { yLaunch: mid, status: "converged", iterations: i + 1 };
      }
      if (yMid < 0 === fLo < 0) {
        lo = mid;
        fLo = yMid;
        if (secant && side === -1) fHi /= 2;
        side = -1;
      } else {
        hi = mid;
        fHi = yMid;
        if (secant && side === 1) fLo /= 2;
        side = 1;
      }
      if (Math.abs(hi - lo) < CHIEF_RAY_BRACKET_EPSILON) {
        return { yLaunch: (lo + hi) / 2, status: "converged", iterations: i + 1 };
      }
    }
    return { yLaunch: (lo + hi) / 2, status: "converged", iterations: CHIEF_RAY_MAX_ITERATIONS };
  };
  return refine(true);
}

/**
 * Solve the object-plane launch height whose exact stop trace crosses zero.
 *
 * The seed's own interval is tried first, then the expanding scans; the bracket is refined by
 * `refineChiefRayBracket`. `heightAtStop` returns the stop height for the chief ray, or the distance from a target
 * height for a displaced reference ray.
 *
 * @param heightAtStop - signed stop residual in mm at a launch height, or null where the trace fails
 * @param seedLaunch - launch height in mm the search starts around
 * @param residualTolerance - accepted |residual| in mm
 * @returns launch height with its status; `bracket-failed` carries the nearest valid sample
 */
export function solveStopCrossingLaunch(
  heightAtStop: (launch: number) => number | null,
  seedLaunch: number,
  residualTolerance: number,
): StopCrossingSolve {
  /* Object-plane solves vary launch height until the exact stop trace crosses
   * y=0. The paraxial chief ray is only the seed, not the final answer. */
  const bracketHalf = Math.max(Math.abs(seedLaunch) * 0.5, 0.5);
  let lo = seedLaunch - bracketHalf;
  let hi = seedLaunch + bracketHalf;
  const yLo = heightAtStop(lo);
  const yHi = heightAtStop(hi);
  let fLo: number;
  let fHi: number;
  if (yLo !== null && yHi !== null && yLo * yHi <= 0) {
    fLo = yLo;
    fHi = yHi;
  } else {
    let bracket: ChiefRayBracket | null = null;
    let nearestYLaunch = seedLaunch;
    let nearestAbsHeight = Infinity;
    for (let attempt = 0; attempt < 4 && bracket === null; attempt++) {
      const scanHalf = bracketHalf * (2 << attempt);
      const scanLo = seedLaunch - scanHalf;
      const scanHi = seedLaunch + scanHalf;
      let prev: { yLaunch: number; height: number } | null = null;
      for (let i = 0; i <= OBJECT_PLANE_BRACKET_SCAN_SAMPLES; i++) {
        const yLaunch = scanLo + ((scanHi - scanLo) * i) / OBJECT_PLANE_BRACKET_SCAN_SAMPLES;
        const height = heightAtStop(yLaunch);
        if (height === null) {
          prev = null;
          continue;
        }
        const absHeight = Math.abs(height);
        if (absHeight < nearestAbsHeight) {
          nearestAbsHeight = absHeight;
          nearestYLaunch = yLaunch;
        }
        if (absHeight < residualTolerance) {
          return { yLaunch, status: "converged", iterations: 0 };
        }
        if (prev !== null && prev.height * height <= 0) {
          bracket = { lo: prev.yLaunch, hi: yLaunch, yLo: prev.height, yHi: height };
          break;
        }
        prev = { yLaunch, height };
      }
    }
    if (bracket === null) {
      return { yLaunch: nearestYLaunch, status: "bracket-failed", iterations: 0 };
    }
    lo = bracket.lo;
    hi = bracket.hi;
    fLo = bracket.yLo;
    fHi = bracket.yHi;
  }

  return refineChiefRayBracket(heightAtStop, { lo, hi, yLo: fLo, yHi: fHi }, seedLaunch, residualTolerance);
}
