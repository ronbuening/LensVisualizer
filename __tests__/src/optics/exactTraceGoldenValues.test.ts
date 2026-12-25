import { CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import { describe, expect, it } from "vitest";
import { buildFixtureLens as buildLens } from "./constructionFixtures.js";
import { solveChiefRayForRuntimeLens as solveChiefRay } from "../../../src/optics/state/fieldAdapters.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../src/optics/state/runtimeAdapters.js";
import { traceRay, traceRayChromatic, traceRayVector, traceSkewRay } from "../../../src/optics/trace/rayAdapters.js";
import type { RuntimeLens } from "../../../src/types/optics.js";

/**
 * Golden-value trace regression suite.
 *
 * The catalog smoke test (exactTraceCatalog.test.ts) only asserts rays stay
 * finite and unclipped, so a systematic trace error — a flipped sign
 * convention, a wrong refraction law, a broken transfer — could stay green
 * across the whole catalog. This suite pins absolute numbers for a small set
 * of reference designs spanning design types: a double Gauss, a telephoto, a
 * diffractive Phase Fresnel telephoto, an odd-order asphere, a projection-aware
 * fisheye, and a folded mirror fixture.
 *
 * Values originate from verified exact-trace output (2026-07), with later source-backed updates noted below, and were
 * sanity-checked against design nominals: each EFL sits at its patent value,
 * and the rectilinear marginal rays refocus within ~20 µm of the axis at the
 * paraxial image plane. If an assertion moves, verify both the trace engine and its catalog prescription;
 * source-data corrections can change a reference spectrum. Do not re-pin without establishing the cause.
 */

interface GoldenLens {
  key: string;
  design: string;
  efl: number;
  epSD: number;
  stopPhysSD: number;
  imgZ: number;
  zLast: number;
  /** Meridional parallel ray launched at y0 = h from the first-surface plane. */
  marginal: { h: number; y: number; u: number };
  /** Axis-parallel skew ray launched at (x0, y0). */
  skew: { x0: number; y0: number; x: number; y: number; ux: number; uy: number };
}

const GOLDEN_LENSES: GoldenLens[] = [
  {
    key: "olympus-zuiko-auto-s-50f14",
    design: "double Gauss",
    efl: 49.994180757309714,
    epSD: 17.855064556182043,
    // 2026-10-27: the inferred stop plane moved behind r₆'s clear cap (7.8 mm); the paraxial EPD = F/N rule sizes it there.
    stopPhysSD: 12.234122392091002,
    imgZ: 81.345,
    zLast: 44.185,
    marginal: { h: 12.5, y: 9.58533019704501, u: -0.25841395919948856 },
    skew: {
      x0: 6,
      y0: 5,
      x: 4.512643107705916,
      y: 3.760535923088265,
      ux: -0.12164965741409134,
      uy: -0.10137471451174285,
    },
  },
  {
    key: "canon-fd-300mm-f4-ssc",
    design: "telephoto",
    efl: 299.5288015298516,
    epSD: 37.44110019123145,
    stopPhysSD: 16.548876822265246,
    imgZ: 242.48854,
    zLast: 126.21,
    marginal: { h: 26, y: 10.134889384645048, u: -0.08720040235172787 },
    skew: {
      x0: 12.48,
      y0: 10.4,
      x: 4.852659673068311,
      y: 4.043883060890261,
      ux: -0.041741593291062314,
      uy: -0.034784661075885154,
    },
  },
  {
    key: "nikon-af-s-nikkor-500mm-f56e-pf-ed-vr",
    design: "diffractive (Phase Fresnel telephoto)",
    efl: 489.7123536778453,
    epSD: 42.58227586200154,
    stopPhysSD: 11.60991711313998,
    imgZ: 279.32417999999996,
    zLast: 214.92760999999996,
    marginal: { h: 29.8076, y: 3.9277260192817036, u: -0.060974169984543934 },
    skew: {
      x0: 14.3076,
      y0: 11.923,
      x: 1.8830442421106488,
      y: 1.5692035350922298,
      ux: -0.029236105709222554,
      uy: -0.024363421424351845,
    },
  },
  {
    key: "zeiss-touit-50mm-f28-macro",
    design: "odd-order asphere (A3/A5/A7 terms)",
    efl: 51.50581892028711,
    epSD: 8.941982451438735,
    stopPhysSD: 8.725054483804726,
    /* Rear plate PP (1.22 mm, nd 1.5168) is modeled in rearPlates: imgZ grows by t(1 − 1/n) and the last
     * vertex is the plate's rear face; EFL, pupil and exit slopes are unchanged. */
    imgZ: 95.37,
    zLast: 72.56,
    marginal: { h: 6.4382, y: 2.8753046706583976, u: -0.12605083196312913 },
    skew: {
      x0: 3.0903,
      y0: 2.5753,
      x: 1.3726550434168818,
      y: 1.1439014119378372,
      ux: -0.06021965588711908,
      uy: -0.05018402090609257,
    },
  },
  {
    // 2026-10-30: R18 source sign erratum, printed filter and Figure 1 stop restored.
    // Independent source-table matrices match f6.3/BF37.657 and the corrected axial LSA matches Figure 2A.
    key: "nikon-fisheye-nikkor-6mm-f28",
    design: "fisheye (equidistant projection)",
    efl: 6.2998855004266625,
    epSD: 1.125,
    stopPhysSD: 7.523327661352006,
    imgZ: 205.85699999999997,
    zLast: 168.19999999999996,
    marginal: { h: 0.75, y: 4.5078156370637394, u: -0.12018848679545528 },
    skew: {
      x0: 0.36,
      y0: 0.3,
      x: 2.156063357380727,
      y: 1.7967194644839386,
      ux: -0.057395545726545205,
      uy: -0.047829621438787655,
    },
  },
];

/**
 * Rectilinear designs where the parallel marginal ray must refocus close to
 * the axis at the paraxial image plane. The fisheye is excluded: its
 * projection-based geometry does not refocus a first-surface-parallel launch
 * at the data image plane, so it is pinned as a pure regression anchor only.
 */
const REFOCUS_BOUND_MM: Record<string, number> = {
  "olympus-zuiko-auto-s-50f14": 0.05,
  "canon-fd-300mm-f4-ssc": 0.05,
  "nikon-af-s-nikkor-500mm-f56e-pf-ed-vr": 0.05,
  "zeiss-touit-50mm-f28-macro": 0.05,
};

function buildCatalogLens(key: string): RuntimeLens {
  return buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]);
}

describe("exact trace golden values — refractive designs", () => {
  it.each(GOLDEN_LENSES)("$key ($design) reproduces pinned first-order values", (g) => {
    const L = buildCatalogLens(g.key);
    const layout = doLayout(0, 0, L);

    expect(L.EFL).toBeCloseTo(g.efl, 6);
    expect(L.EP.epSD).toBeCloseTo(g.epSD, 6);
    expect(L.stopPhysSD).toBeCloseTo(g.stopPhysSD, 6);
    expect(layout.imgZ).toBeCloseTo(g.imgZ, 6);
    expect(layout.z[layout.z.length - 1]).toBeCloseTo(g.zLast, 6);
  });

  it.each(GOLDEN_LENSES)("$key ($design) reproduces the pinned marginal ray", (g) => {
    const L = buildCatalogLens(g.key);
    const layout = doLayout(0, 0, L);
    const trace = traceRay(g.marginal.h, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(trace.clipped).toBe(false);
    // y and u are reported at the last-surface vertex plane.
    expect(trace.y).toBeCloseTo(g.marginal.y, 6);
    expect(trace.u).toBeCloseTo(g.marginal.u, 8);

    // Image-plane intercept: transfer the exit ray to the paraxial image.
    const yImg = trace.y + trace.u * (layout.imgZ - layout.z[layout.z.length - 1]);
    const expectedYImg = g.marginal.y + g.marginal.u * (g.imgZ - g.zLast);
    expect(yImg).toBeCloseTo(expectedYImg, 6);

    const refocusBound = REFOCUS_BOUND_MM[g.key];
    if (refocusBound !== undefined) {
      // A parallel axial ray must land near the axis at the image plane;
      // a sign-convention or refraction error would miss by millimeters.
      expect(Math.abs(yImg)).toBeLessThan(refocusBound);
    }
  });

  it.each(GOLDEN_LENSES)("$key ($design) reproduces the pinned skew ray", (g) => {
    const L = buildCatalogLens(g.key);
    const trace = traceSkewRay(g.skew.x0, g.skew.y0, 0, 0, 0, 0, L.stopPhysSD, true, L);

    expect(trace.clipped).toBe(false);
    expect(trace.x).toBeCloseTo(g.skew.x, 6);
    expect(trace.y).toBeCloseTo(g.skew.y, 6);
    expect(trace.ux).toBeCloseTo(g.skew.ux, 8);
    expect(trace.uy).toBeCloseTo(g.skew.uy, 8);

    // The launch is meridionally symmetric in x/y, so exit slopes must keep
    // the launch aspect ratio; a skew-axis mixup would break this exactly.
    expect(trace.ux / trace.uy).toBeCloseTo(g.skew.x0 / g.skew.y0, 8);
  });
});

describe("exact trace golden values — diffractive phase surface", () => {
  const PF_KEY = "nikon-af-s-nikkor-500mm-f56e-pf-ed-vr";
  const PF_MARGINAL_H = 29.8076;

  /**
   * The d-line entry above would stay green even if the phase term ignored
   * wavelength entirely, so the diffractive physics is pinned per channel here.
   */
  it("propagates wavelength through the phase term", () => {
    const L = buildCatalogLens(PF_KEY);
    const layout = doLayout(0, 0, L);
    const slopes = (["R", "G", "B"] as const).map((channel) => {
      const trace = traceRayChromatic(PF_MARGINAL_H, 0, layout.z, 0, 0, L.stopPhysSD, true, L, channel);
      expect(trace.clipped, channel).toBe(false);
      return trace.u;
    });

    // 2026-10-30: removed rounded catalog C/F/g copies from the PF prescription. Current anchored coefficient
    // curves change RGB indices; an explicit-index replay reproduces these slopes and restoring the old indices
    // reproduces the previous values. The phase, powered prescription and tolerance are unchanged.
    expect(slopes[0]).toBeCloseTo(-0.06098097543073765, 8);
    expect(slopes[1]).toBeCloseTo(-0.060974169981466785, 8);
    expect(slopes[2]).toBeCloseTo(-0.06098633426951101, 8);
    // Distinct per channel: identical slopes would mean wavelength never
    // reached the glass indices or the phase kick.
    expect(new Set(slopes).size).toBe(3);
  });

  it("keeps all three channels focused, as the Phase Fresnel element intends", () => {
    const L = buildCatalogLens(PF_KEY);
    const layout = doLayout(0, 0, L);
    const zLast = layout.z[layout.z.length - 1];

    for (const channel of ["R", "G", "B"] as const) {
      const trace = traceRayChromatic(PF_MARGINAL_H, 0, layout.z, 0, 0, L.stopPhysSD, true, L, channel);
      const yImg = trace.y + trace.u * (layout.imgZ - zLast);
      // A PF element cancels most residual chromatic spread; without its
      // negative dispersion this axial bundle separates by far more than 5 µm.
      expect(Math.abs(yImg), channel).toBeLessThan(0.005);
    }
  });

  /* Refractive Petzval sums (mm⁻¹, d line) from an independent paraxial calculation on the authored
     prescriptions. The phase surface adds nothing; counting its power would move each sum by more than 4 %. */
  it.each([
    ["nikon-af-s-nikkor-300mm-f4e-pf-ed-vr", 1.832225e-4],
    [PF_KEY, -2.084322e-4],
    ["nikon-nikkor-z-800mm-f63-vr-s", 2.431929e-4],
    ["canon-ef-70-300mm-f45-56-do-is-usm", 4.78638e-4],
    ["canon-ef-400mm-f4-do-is-usm", -1.035516e-5],
    ["canon-rf600mmf11-is-stm", -8.309818e-4],
    ["canon-rf-800mm-f11-is-stm", -5.19695e-4],
  ])("%s has a purely refractive Petzval sum", (key, expected) => {
    expect(Math.abs(buildCatalogLens(key).petzvalSum / expected - 1)).toBeLessThanOrEqual(1e-6);
  });
});

describe("exact trace golden values — fisheye projection path", () => {
  const FISHEYE_KEY = "nikon-fisheye-nikkor-6mm-f28";

  it("solves bounding-sphere chief rays at pinned launch heights", () => {
    const L = buildCatalogLens(FISHEYE_KEY);

    const at30 = solveChiefRay(30, 0, 0, L);
    expect(at30.status).toBe("converged");
    expect(at30.launchSurface).toBe("bounding-sphere");
    expect(at30.yLaunch).toBeCloseTo(28.876223741588717, 6);

    const at60 = solveChiefRay(60, 0, 0, L);
    expect(at60.status).toBe("converged");
    expect(at60.launchSurface).toBe("bounding-sphere");
    expect(at60.yLaunch).toBeCloseTo(75.85948942283216, 6);
  });

  it("traces the solved 30° chief ray to a pinned image-plane intercept", () => {
    const L = buildCatalogLens(FISHEYE_KEY);
    const layout = doLayout(0, 0, L);
    const solve = solveChiefRay(30, 0, 0, L);
    expect(solve.vectorLaunch).toBeDefined();

    const launch = solve.vectorLaunch!;
    const trace = traceRayVector(
      { origin: launch.origin, direction: launch.direction, launchBoundT: launch.launchBoundT },
      layout.z,
      L.stopPhysSD,
      true,
      L,
      0,
      0,
    );

    expect(trace.clipped).toBe(false);
    expect(trace.y).toBeCloseTo(-1.1873110756207985, 6);
    expect(trace.u).toBeCloseTo(-0.05569076289502699, 8);
    const yImg = trace.y + trace.u * (layout.imgZ - layout.z[layout.z.length - 1]);
    expect(yImg).toBeCloseTo(-3.2844581339588306, 6);
  });
});

describe("exact trace golden values — folded mirror fixture", () => {
  const CASSEGRAIN_KEY = "reference-cassegrain-back-focus";

  it("reproduces pinned first-order values for the Cassegrain fixture", () => {
    const L = buildCatalogLens(CASSEGRAIN_KEY);
    const layout = doLayout(0, 0, L);

    // The fixture is an analytic design, so the EFL is exactly 100 mm.
    expect(L.EFL).toBeCloseTo(100, 9);
    expect(L.EP.epSD).toBeCloseTo(12.5, 9);
    expect(layout.imgZ).toBeCloseTo(135, 9);
  });

  it("reproduces the pinned folded marginal ray at the arbitrary image plane", () => {
    const L = buildCatalogLens(CASSEGRAIN_KEY);
    const layout = doLayout(0, 0, L);
    const trace = traceRay(12, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(trace.clipped).toBe(false);
    expect(trace.reachedImagePlane).toBe(true);
    expect(trace.diagnostics?.hitSurfaceLabels).toEqual(["M1", "SEC"]);
    // For folded traces y is the terminal image-plane coordinate directly.
    expect(trace.y).toBeCloseTo(-7.864188976908572, 6);
    expect(trace.u).toBeCloseTo(-0.12065250327285527, 8);
  });

  it("reproduces the pinned folded skew ray", () => {
    const L = buildCatalogLens(CASSEGRAIN_KEY);
    const trace = traceSkewRay(7.2, 6, 0, 0, 0, 0, L.stopPhysSD, true, L);

    expect(trace.clipped).toBe(false);
    expect(trace.x).toBeCloseTo(-4.703425927404422, 6);
    expect(trace.y).toBeCloseTo(-3.91952160617035, 6);
    expect(trace.ux).toBeCloseTo(-0.07223817059579209, 8);
    expect(trace.uy).toBeCloseTo(-0.060198475496493396, 8);
    // Both mirrors invert the meridional coordinates but preserve the
    // launch aspect ratio between the skew planes.
    expect(trace.ux / trace.uy).toBeCloseTo(7.2 / 6, 8);
  });
});
