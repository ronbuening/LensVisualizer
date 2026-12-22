/** Closed-form and catalog checks for geometric MTF on folded optical paths. */
import { describe, expect, it, vi } from "vitest";
import { buildLens } from "../../../src/optics/buildLens.js";
import { LENS_CATALOG } from "../../../src/utils/catalog/lensCatalog.js";
import { computeWorkingFNumber, createAnalysisRequest } from "../../../src/optics/analysis.js";
import {
  assessMtfSupport,
  computeMtf,
  findAxialBestFocus,
  geometricOtf,
  otfMagnitude,
  resolveMtfGeometry,
} from "../../../src/optics/mtf.js";
import { traceMtfFieldPupil } from "../../../src/optics/analysis/mtf/mtfTracing.js";
import { stopLattice } from "../../../src/optics/analysis/pupils/stopLattice.js";
import { prepareRuntimeState } from "../../../src/optics/optics.js";
import type { MtfOptions } from "../../../src/types/mtf.js";
import type { RuntimeLens } from "../../../src/types/optics.js";
import { buildFixtureLens, constructionFixtureData, obstructedConcentricMirror } from "./constructionFixtures.js";
import { mtfInputs } from "./testLensFixtures.js";
import ringBlocker from "../../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.js";
import backFocus from "../../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.js";
import sphericalPrimary from "../../../src/lens-data/reference/ReferenceSphericalPrimaryMirror.data.js";

const symmetry = vi.hoisted(() => ({ traceBothHalves: false }));
vi.mock("../../../src/optics/trace/symmetry.js", async (importOriginal) => {
  const original = await importOriginal<typeof import("../../../src/optics/trace/symmetry.js")>();
  return {
    ...original,
    imageMirrorSymmetricAboutMeridian: (state: Parameters<typeof original.imageMirrorSymmetricAboutMeridian>[0]) =>
      !symmetry.traceBothHalves && original.imageMirrorSymmetricAboutMeridian(state),
  };
});

const FREQUENCIES = [0, 10, 30, 50];
const STOP_RADIUS = 24;
const BLOCK_RADIUS = 6;
const PRODUCTION_REFLEX = [
  "nikon-reflex-nikkor-1000mm-f11",
  "nikon-reflex-nikkor-c-500mm-f8",
  "nikon-reflex-nikkor-500mm-f8-new",
  "minolta-af-reflex-500mm-f8",
  "minolta-250mm-f56-rf",
  "carl-zeiss-mirotar-500f45",
  "vivitar-s1-450-f45",
];

function options(L: RuntimeLens, radius = L.stopPhysSD): MtfOptions {
  return {
    method: "geometric",
    spectrum: "reference",
    focus: "design",
    frequenciesPerMm: FREQUENCIES,
    pupilSemiDiameterMm: radius === L.stopPhysSD ? (L.EP?.epSD ?? radius) : radius,
    stopSemiDiameterMm: radius,
    maxGridSize: 256,
  };
}

function mirrorBundle(fieldAngleDeg: number, gridSize: number, L = obstructedConcentricMirror()) {
  const state = prepareRuntimeState(L, 0, 0);
  const settings = options(L, STOP_RADIUS);
  const support = assessMtfSupport(...mtfInputs(state, settings));
  expect(support.available, support.message).toBe(true);
  const bundle = traceMtfFieldPupil(state, settings, support, fieldAngleDeg, gridSize);
  expect(bundle).not.toBeNull();
  return bundle!;
}

/** Compare physical cell identities, including holes and off-path blocks in the classified lattice. */
function expectLitCells(bundle: NonNullable<ReturnType<typeof traceMtfFieldPupil>>) {
  const { cells } = bundle.lattice!;
  expect(bundle.cellClasses).toHaveLength(cells.length);
  const index = ({ row, column }: { row: number; column: number }) => row * bundle.columns + column;
  const transmitted = cells.filter((cell) => bundle.cellClasses![cell.index] === "transmitted").map(index);
  expect(bundle.rays.map(index).sort((a, b) => a - b)).toEqual(transmitted);
}

/** Positive spherical intersection from the stop plane, vector reflection, then intersection with z = 100 mm. */
function sphereLanding(x: number, y: number, angleDeg: number) {
  // Positive field is a positive object angle, so the incident beam travels toward −y.
  const angle = (-angleDeg * Math.PI) / 180;
  const dy = Math.sin(angle);
  const dz = Math.cos(angle);
  const projection = y * dy;
  const t = Math.sqrt(projection ** 2 + 200 ** 2 - x ** 2 - y ** 2) - projection;
  const hitY = y + t * dy;
  const hitZ = t * dz;
  const doubleDot = (2 * (dy * hitY + dz * hitZ)) / 200 ** 2;
  const reflectedZ = dz - doubleDot * hitZ;
  const distance = (100 - hitZ) / reflectedZ;
  return { x: x - distance * doubleDot * x, y: hitY + distance * (dy - doubleDot * hitY) };
}

function independentMtf(landings: readonly { x: number; y: number }[], frequency: number, axis: "x" | "y"): number {
  const phases = landings.map((point) => 2 * Math.PI * frequency * point[axis]);
  return (
    Math.hypot(
      phases.reduce((sum, phase) => sum + Math.cos(phase), 0),
      phases.reduce((sum, phase) => sum + Math.sin(phase), 0),
    ) / phases.length
  );
}

/** Periodic trapezoidal quadrature of the integer-order Bessel integral. */
function bessel(order: 0 | 1, x: number): number {
  const samples = 128;
  let sum = 0;
  for (let i = 0; i < samples; i++) {
    const theta = (2 * Math.PI * i) / samples;
    sum += Math.cos(order * theta - x * Math.sin(theta));
  }
  return sum / samples;
}

function obstructedParaboloid() {
  return buildFixtureLens({
    ...constructionFixtureData(obstructedConcentricMirror()),
    asph: { M1: { K: -1, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
  });
}

function expectParaboloidIntegral(shift: number, ...curves: readonly number[][]) {
  FREQUENCIES.slice(1).forEach((frequency, index) => {
    // Equal steps in r² integrate with the normalized annular area measure.
    const samples = 4096;
    let expected = 0;
    for (let i = 0; i < samples; i++) {
      const radius = Math.sqrt(BLOCK_RADIUS ** 2 + ((i + 0.5) / samples) * (STOP_RADIUS ** 2 - BLOCK_RADIUS ** 2));
      const blur = (Math.abs(shift) * radius) / (100 - radius ** 2 / 400);
      expected += bessel(0, 2 * Math.PI * frequency * blur) / samples;
    }
    for (const values of curves) expect(Math.abs(values[index + 1] - Math.abs(expected))).toBeLessThanOrEqual(2e-3);
  });
}

describe("folded MTF analytic controls", () => {
  it.each([0, 1])("matches independent spherical reflection and Fourier summation at %s°", (fieldAngleDeg) => {
    const bundle = mirrorBundle(fieldAngleDeg, 64);
    expect(bundle.rays.length).toBeGreaterThan(16);
    const reference = bundle.rays.map((ray) => {
      const x = ((2 * ray.column + 1 - 64) / 64) * STOP_RADIUS;
      const y = ((2 * ray.row + 1 - 64) / 64) * STOP_RADIUS;
      const expected = sphereLanding(x, y, fieldAngleDeg);
      expect(Math.hypot(ray.x - expected.x, ray.y - expected.y)).toBeLessThanOrEqual(1e-9);
      return expected;
    });
    for (const axis of ["x", "y"] as const) {
      const actual = otfMagnitude(geometricOtf(bundle.rays, FREQUENCIES, axis));
      FREQUENCIES.forEach((frequency, index) =>
        expect(Math.abs(actual[index] - independentMtf(reference, frequency, axis))).toBeLessThanOrEqual(1e-9),
      );
    }
  });

  it("preserves the full lattice counts, weights and complex OTF under meridional mirroring", () => {
    const lens = obstructedConcentricMirror();
    const half = mirrorBundle(1, 64, lens);
    symmetry.traceBothHalves = true;
    let full: ReturnType<typeof mirrorBundle>;
    try {
      full = mirrorBundle(1, 64, lens);
    } finally {
      symmetry.traceBothHalves = false;
    }
    expect(half.mirrored).toBe(true);
    expect(full.mirrored).toBe(false);
    for (const key of ["blocked", "failed", "unaimed", "unresolvedInBeam", "unresolvedInBeamWeight"] as const) {
      expect(half[key]).toBe(full[key]);
    }
    const weightedCells = (bundle: typeof full) =>
      bundle.rays.map(({ row, column, weight }) => [row * 64 + column, weight]).sort((a, b) => a[0] - b[0]);
    expect(weightedCells(half)).toEqual(weightedCells(full));
    expect(half.cellClasses).toEqual(full.cellClasses);
    expectLitCells(half);
    expectLitCells(full);
    for (const axis of ["x", "y"] as const) {
      const a = geometricOtf(half.rays, FREQUENCIES, axis);
      const b = geometricOtf(full.rays, FREQUENCIES, axis);
      for (const key of ["real", "imaginary"] as const) {
        a[key].forEach((value, index) => expect(Math.abs(value - b[key][index])).toBeLessThanOrEqual(1e-12));
      }
    }
  });

  it("matches the closed form for a synthetic uniform annular blur on a 256-cell lattice", () => {
    const outer = 0.008;
    const inner = 0.002;
    const landings = stopLattice(256)
      .map(({ xFraction, yFraction }) => ({ x: outer * xFraction, y: outer * yFraction, weight: 1 }))
      .filter(({ x, y }) => Math.hypot(x, y) >= inner);
    for (const axis of ["x", "y"] as const) {
      const actual = geometricOtf(landings, FREQUENCIES, axis);
      expect(actual.real[0]).toBe(1);
      FREQUENCIES.slice(1).forEach((frequency, i) => {
        const radialFrequency = 2 * Math.PI * frequency;
        const expected =
          (outer * bessel(1, radialFrequency * outer) - inner * bessel(1, radialFrequency * inner)) /
          (Math.PI * frequency * (outer ** 2 - inner ** 2));
        expect(Math.abs(actual.real[i + 1] - expected)).toBeLessThanOrEqual(1e-3);
        expect(Math.abs(actual.imaginary[i + 1])).toBeLessThanOrEqual(1e-12);
      });
    }
  });

  it.each([-0.5, 0.5])("matches the analytic radial integral for a paraboloid held at %s mm", (shift) => {
    const lens = obstructedParaboloid();
    const state = prepareRuntimeState(lens, 0, 0);
    const result = computeMtf(
      ...mtfInputs(state, {
        ...options(lens, STOP_RADIUS),
        fieldFractions: [0],
        heldFocusShiftMm: shift,
      }),
    );
    expect(result.support.available, result.support.message).toBe(true);
    expect(result.focus?.appliedShiftMm).toBe(shift);
    const [field] = result.fields;
    expect(field.status, field.message).toBe("converged");
    expect(field.sagittal).toHaveLength(FREQUENCIES.length);
    expect(field.tangential).toHaveLength(FREQUENCIES.length);
    expectParaboloidIntegral(shift, field.sagittal, field.tangential);
  });

  it("matches the paraboloid integral on a fixed 256-cell Fourier grid", () => {
    const lens = obstructedParaboloid();
    const state = prepareRuntimeState(lens, 0, 0);
    const settings = options(lens, STOP_RADIUS);
    const support = assessMtfSupport(...mtfInputs(state, settings));
    const shift = 0.5;
    const bundle = traceMtfFieldPupil(state, settings, support, 0, 256, undefined, state.imgZ + shift)!;
    const curves = (["x", "y"] as const).map((axis) => otfMagnitude(geometricOtf(bundle.rays, FREQUENCIES, axis)));
    expectParaboloidIntegral(shift, ...curves);
  });

  it.each([
    ["Vivitar S1 450", 24, () => buildLens(LENS_CATALOG["vivitar-s1-450-f45"]), undefined],
    ["Vivitar S1 450", 43.75, () => buildLens(LENS_CATALOG["vivitar-s1-450-f45"]), undefined],
    ["held spherical primary", 50, () => buildLens(sphericalPrimary), -0.5],
    ["annular ring blocker", 40, () => buildLens(ringBlocker), undefined],
  ] as const)(
    "withholds convergence for %s at %s lp/mm",
    (name, frequency, build, heldFocusShiftMm) => {
      const lens = build();
      const state = prepareRuntimeState(lens, 0, 0);
      const result = computeMtf(
        ...mtfInputs(state, {
          ...options(lens),
          fieldFractions: [0],
          frequenciesPerMm: [0, frequency],
          heldFocusShiftMm,
        }),
      );
      expect(result.support.available, result.support.message).toBe(true);
      const [field] = result.fields;
      expect(field).toMatchObject({ status: "unconverged", gridSize: 256, convergedThroughLpMm: 0 });
      const phaseNote =
        frequency === 24
          ? "The preceding grid undersampled phase"
          : "Unwrapped phase changes by more than a quarter cycle between neighboring lit pupil cells";
      expect(field.notes.join(" ")).toContain(`${phaseNote} at ${frequency} lp/mm`);
      if (name === "annular ring blocker") {
        // Independent disk-difference integral: 1.60146e-6. The coarse grids aliased it to unity.
        expect(field.sagittal[1]).toBeLessThan(1);
        expect(field.tangential[1]).toBeLessThan(1);
      }
    },
    60_000,
  );

  it("refines a folded field when the capped grid can recover part of its certified band", () => {
    const lens = buildLens(ringBlocker);
    const state = prepareRuntimeState(lens, 0, 0);
    const settings = { ...options(lens), fieldFractions: [0], frequenciesPerMm: [0, 0.5, 40] };
    const [coarse] = computeMtf(...mtfInputs(state, { ...settings, maxGridSize: 128 })).fields;
    const [capped] = computeMtf(...mtfInputs(state, settings)).fields;
    expect(coarse).toMatchObject({ status: "unconverged", gridSize: 128, convergedThroughLpMm: 0 });
    expect(capped).toMatchObject({ status: "unconverged", gridSize: 256, convergedThroughLpMm: 0.5 });
  });

  it("searches the physical back focus of a Cassegrain and rejects a window outside the crossings", () => {
    const lens = buildLens(backFocus);
    const state = prepareRuntimeState(lens, 0, 0);
    const frequencies = [0, 10, 20, 30, 40, 50];
    const settings = {
      ...options(lens),
      focus: "best-axial",
      fieldFractions: [0],
      frequenciesPerMm: frequencies,
    } as const;
    const result = computeMtf(...mtfInputs(state, settings));
    expect(result.focus?.mode).toBe("best-axial");
    expect(result.focus?.appliedShiftMm).toBeCloseTo(-65.1891, 2);
    expect(result.focus?.bestScore).toBeCloseTo(0.226661, 4);
    const bundle = traceMtfFieldPupil(state, settings, result.support, 0, 64)!;
    expect(
      findAxialBestFocus([{ bundle, weight: 1 }], state.imgZ, frequencies, state.imgZ - 10, state.imgZ + 10),
    ).toBeNull();
  });

  it("rejects a held plane that precedes final encounters only revealed by finer sampling", () => {
    const lens = buildLens(sphericalPrimary);
    const state = prepareRuntimeState(lens, 0, 0);
    const settings = { ...options(lens), fieldFractions: [0], heldFocusShiftMm: 97.74 } as const;
    expect(computeMtf(...mtfInputs(state, { ...settings, maxGridSize: 64 })).focus?.appliedShiftMm).toBe(97.74);
    expect(() => computeMtf(...mtfInputs(state, settings))).toThrow(
      new RangeError("Held MTF image plane is outside the final physical ray legs."),
    );
  });

  it("uses the real chief of a clear mirror and bounds a returning beam's held plane", () => {
    const data = constructionFixtureData(obstructedConcentricMirror());
    const [stop, blocker, ...rear] = data.surfaces;
    const lens = buildFixtureLens({
      ...data,
      surfaces: [{ ...stop, d: stop.d + blocker.d }, ...rear],
      opticalPath: { ...data.opticalPath!, surfaceOrder: ["STO", "M1"] },
    });
    const state = prepareRuntimeState(lens, 0, 0);
    const settings = { ...options(lens, STOP_RADIUS), fieldFractions: [0, 0.25], maxGridSize: 32 } as const;
    const result = computeMtf(...mtfInputs(state, { ...settings, focus: "auto" }));
    expect(result.support.available).toBe(true);
    expect(result.geometry?.annularPlateScaleMm).toBeUndefined();
    expect(result.focus).toMatchObject({ mode: "design", appliedShiftMm: 0, imagePlaneOffsetMm: null });
    expect(result.fields.every((field) => field.sagittal[0] === 1)).toBe(true);
    expect(() => computeMtf(...mtfInputs(state, { ...settings, heldFocusShiftMm: 101 }))).toThrow(
      /outside the final physical ray legs/,
    );
  });

  it("transmits the geometric annulus area on axis", () => {
    const gridSize = 64;
    const bundle = mirrorBundle(0, gridSize);
    const areaRatio = 1 - (BLOCK_RADIUS / STOP_RADIUS) ** 2;
    expect(Math.abs(bundle.rays.length / stopLattice(gridSize).length - areaRatio)).toBeLessThanOrEqual(1 / gridSize);
  });
});

describe("production reflex MTF", () => {
  it.each([
    ["minolta-250mm-f56-rf", "best-axial", 0.39, 28, "tangential", 0.677177],
    ["carl-zeiss-mirotar-500f45", "design", 0.7, 6, "sagittal", 0.361229],
  ] as const)(
    "checks the sparse %s request against independent quadrature",
    (key, focus, fraction, lpMm, cut, expected) => {
      const lens = buildLens(LENS_CATALOG[key]);
      const state = prepareRuntimeState(lens, 0, 0);
      const {
        fields: [field],
      } = computeMtf(
        ...mtfInputs(state, { ...options(lens), focus, fieldFractions: [fraction], frequenciesPerMm: [0, lpMm] }),
      );
      expect(field.gridSize).toBeGreaterThan(32);
      expect(field[cut]).toHaveLength(2);
      if (field.status === "converged") expect(Math.abs(field[cut][1] - expected)).toBeLessThanOrEqual(0.01);
      else expect(field.convergedThroughLpMm).toBe(0);
    },
  );

  it("certifies the Mirotar chart band when only diagnostic frequencies fail the phase check", () => {
    const lens = buildLens(LENS_CATALOG["carl-zeiss-mirotar-500f45"]);
    const state = prepareRuntimeState(lens, 0, 0);
    const {
      fields: [field],
    } = computeMtf(...mtfInputs(state, { ...options(lens), fieldFractions: [0.7], frequenciesPerMm: undefined }));
    expect(field).toMatchObject({ status: "converged", convergedThroughLpMm: 50 });
    expect(field.notes.join(" ")).toContain("at 100 lp/mm and above");
  }, 60_000);

  it.each(PRODUCTION_REFLEX)(
    "makes only geometric MTF available on %s",
    (key) => {
      const lens = buildLens(LENS_CATALOG[key]);
      const state = prepareRuntimeState(lens, 0, 0);
      const settings = options(lens);
      const [request] = mtfInputs(state, settings);
      const diffraction = computeMtf(request, { ...settings, method: "diffraction" });
      expect(diffraction.support.reason).toBe("method-unavailable");
      expect(diffraction.support.message).toMatch(/shear.*central obstruction.*folded paths/i);
      const geometry = resolveMtfGeometry(request, settings);
      expect(geometry).not.toBeNull();
      const edge = geometry!.modeledEdgeHeightMm / geometry!.referenceHeightMm;
      const result = computeMtf(request, { ...settings, fieldFractions: [0, edge / 2, edge] });
      expect(result.support.available, result.support.message).toBe(true);
      expect(result.fields).toHaveLength(3);
      for (const field of result.fields) {
        expect(field.gridSize, field.message).toBeGreaterThan(0);
        const cells = stopLattice(field.gridSize).length;
        expect(field.validRays + field.blockedRays + field.failedRays + field.unaimedRays).toBe(cells);
        expect(field.designPathBlocks).toBeDefined();
        const { obstructed, vignetted, offPath } = field.designPathBlocks!;
        expect(obstructed + vignetted + offPath).toBe(field.blockedRays);
        expect(["converged", "unconverged"], field.message).toContain(field.status);
        expect(field.unknownFluxFraction).toBeLessThanOrEqual(0.005);
        if (offPath) expect(field.notes.join(" ")).toContain(`${offPath} off-path`);
        expect(field.sagittal[0]).toBe(1);
        expect(field.tangential[0]).toBe(1);
        for (const value of [...field.sagittal, ...field.tangential]) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(1);
        }
        const bundle = traceMtfFieldPupil(state, settings, result.support, field.fieldAngleDeg!, field.gridSize)!;
        expectLitCells(bundle);
        expect(bundle.rays).toHaveLength(field.validRays);
        if (field.fieldFraction === 0) {
          const sagittal = otfMagnitude(geometricOtf(bundle.rays, FREQUENCIES, "x"));
          const tangential = otfMagnitude(geometricOtf(bundle.rays, FREQUENCIES, "y"));
          FREQUENCIES.forEach((_, i) => {
            expect(Math.abs(sagittal[i] - tangential[i])).toBeLessThanOrEqual(1e-9);
            expect(Math.abs(field.sagittal[i] - sagittal[i])).toBeLessThanOrEqual(1e-9);
            expect(Math.abs(field.tangential[i] - tangential[i])).toBeLessThanOrEqual(1e-9);
          });
        }
      }
      if (key === "vivitar-s1-450-f45") expect(result.fields.at(-1)?.designPathBlocks?.offPath).toBeGreaterThan(0);
    },
    120_000,
  );

  it("aims the Minolta AF 500 mm stop rim and obtains the working f-number on the design path", () => {
    const lens = buildLens(LENS_CATALOG["minolta-af-reflex-500mm-f8"]);
    const request = createAnalysisRequest({
      preparedState: prepareRuntimeState(lens, 0, 0),
      dynamicEFL: lens.EFL,
      currentEPSD: lens.EP!.epSD,
      currentPhysStopSD: 37.63,
    });
    const result = computeWorkingFNumber(request);
    expect(result.status).toBe("traced");
    if (result.status === "traced") expect(result.value).toBeCloseTo(6.541692, 6);
  });
});
