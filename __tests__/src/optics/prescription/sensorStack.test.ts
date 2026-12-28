/** Sensor-stack simulation: where the stack goes, what stays, what is refused, and what the traces then see. */
import { describe, expect, it } from "vitest";
import {
  buildCanonicalLens,
  buildLens,
  canonicalLensFromRuntime,
  ingestLens,
  prepareRuntimeState,
} from "../../../../src/optics/buildLens.js";
import type { CanonicalLens } from "../../../../src/optics/buildLens.js";
import { entrancePupilAtState } from "../../../../src/optics/fieldGeometry.js";
import { doLayoutForRuntimeLens, traceRay } from "../../../../src/optics/optics.js";
import { attachTeleconverter } from "../../../../src/optics/teleconverter.js";
import {
  MIN_SENSOR_STACK_CLEARANCE_MM,
  sensorStackEligibility,
  simulateSensorStack,
} from "../../../../src/optics/sensorStack.js";
import type { SensorStackRequest } from "../../../../src/optics/sensorStack.js";
import { paraxialTrace } from "../../../../src/optics/optics.js";
import { computeMtf } from "../../../../src/optics/analysis/mtf/mtf.js";
import { collectMtfSpectralBlockers } from "../../../../src/optics/analysis/mtf/mtfSupport.js";
import { assessMtfDataLimitations } from "../../../../src/optics/analysis/mtf/mtfDataLimitations.js";
import { mtfInputs } from "../testLensFixtures.js";
import type { LensDataV2Input, TeleconverterDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import type { RearPlateIdentity, SensorStackLayer } from "../../../../src/types/sensorStack.js";

const camera = (role: RearPlateIdentity["role"]): RearPlateIdentity => ({
  role,
  owner: "camera",
  basis: "stated",
  evidence: "Synthetic",
});
const PLATE: SensorStackLayer = {
  role: "sensorStack",
  thicknessMm: 2,
  nd: 1.5168,
  vd: 64.2,
  glass: "N-BK7",
  gapAfterMm: 1,
};

/** STO and one biconvex element with 90 mm of free space behind it. */
function lensFile(overrides: Partial<LensDataV2Input> = {}): LensDataV2Input {
  return {
    schema: 2,
    key: "test-stack-lens",
    name: "Test stack lens",
    catalog: { lensMounts: ["nikon-z"] },
    elements: [{ id: 1, name: "L1", label: "Element 1", type: "Biconvex Positive", nd: 1.5168, vd: 64.17 }],
    surfaces: [
      { label: "STO", R: "flat", d: 1 },
      { label: "1", R: 90, d: 5, sd: 15, medium: 1 },
      { label: "2", R: -90, sd: 15 },
    ],
    focus: { closeFocusM: 0.6 },
    gaps: { "2": { values: [[86, 100]] } },
    aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8] },
    sensorStack: { source: "air", note: "Synthetic: no plate listed." },
    layout: { yScFill: 0.55 },
    ...overrides,
  };
}

/** The same lens with its sensor assembly listed behind an 83 mm gap. */
function platedFile(overrides: Partial<LensDataV2Input> = {}): LensDataV2Input {
  const { role: _role, ...plate } = PLATE;
  return lensFile({
    gaps: { "2": { values: [[83, 97]] } },
    rearPlates: [{ ...plate, identity: camera("sensorStack") }],
    sensorStack: { source: "assembly", plates: 1 },
    ...overrides,
  });
}

const request = (layers: SensorStackLayer[], imagePlane: SensorStackRequest["imagePlane"] = "fixed") => ({
  profileId: "test-profile",
  profile: { name: "Test profile", kind: "estimated" as const, layers, sources: ["Synthetic"] },
  mountId: "nikon-z" as const,
  imagePlane,
});

function simulate(input: LensDataV2Input | CanonicalLens, ...args: Parameters<typeof request>) {
  const result = simulateSensorStack(input, request(...args));
  if (!result.ok) throw new Error(result.reason);
  return result;
}

const imageZ = (L: RuntimeLens, focusT = 0) => doLayoutForRuntimeLens(focusT, 0, L).imgZ;
/** Paraxial image minus image plane at infinity focus, in mm. */
function paraxialDefocus(L: RuntimeLens): number {
  const { y, u } = paraxialTrace(L.S, 1, 0, { skipLastTransfer: true });
  return -y / u - L.S[L.N - 1].d;
}

describe("simulateSensorStack", () => {
  it("checks a corrected final spacing against the source before placing glass", () => {
    const source = lensFile({
      source: {
        errata: [
          {
            status: "corrected",
            surface: "2",
            field: "d",
            printed: 85,
            applied: 86,
            evidence: ["source-summary", "claims"],
            note: "Synthetic correction.",
          },
        ],
      },
    });
    const result = simulate(source, [PLATE]);
    expect(buildLens(result.lens).source.source.errata).toEqual(source.source?.errata);
    const wrong = lensFile({ source: source.source, gaps: { "2": { values: [[84, 100]] } } });
    expect(() => buildLens(simulate(wrong, [PLATE]).lens)).toThrow(/applied value/);
  });

  it("keeps the physical image plane and every upstream vertex, and reports the focus shift", () => {
    const source = lensFile();
    const S = buildLens(source);
    const { lens, simulation } = simulate(source, [PLATE]);
    const L = buildLens(lens);
    for (const focusT of [0, 0.4, 1]) {
      expect(imageZ(L, focusT)).toBeCloseTo(imageZ(S, focusT), 10);
      expect(doLayoutForRuntimeLens(focusT, 0, L).z.slice(0, 3)).toEqual(
        doLayoutForRuntimeLens(focusT, 0, S).z.slice(0, 3),
      );
    }
    expect(simulation.frontGapMm).toBeCloseTo(83, 10);
    expect(simulation.focusShiftMm).toBeCloseTo(2 * (1 - 1 / 1.5168), 12);
    expect(simulation.imagePlaneShiftMm).toBe(0);
    expect(paraxialDefocus(L) - paraxialDefocus(S)).toBeCloseTo(simulation.focusShiftMm, 9);
    expect(L.EFL).toBeCloseTo(S.EFL, 10);
  });

  it("moves the image plane instead when asked to refocus, leaving paraxial focus alone", () => {
    const source = lensFile();
    const S = buildLens(source);
    const { lens, simulation } = simulate(source, [PLATE], "refocused");
    const L = buildLens(lens);
    expect(simulation.focusShiftMm).toBe(0);
    expect(simulation.imagePlaneShiftMm).toBeCloseTo(2 * (1 - 1 / 1.5168), 12);
    expect(paraxialDefocus(L)).toBeCloseTo(paraxialDefocus(S), 9);
    expect(imageZ(L)).toBeCloseTo(imageZ(S) + simulation.imagePlaneShiftMm, 9);
    expect(lens.focus.closeFocusM).toBeCloseTo(0.6 + simulation.imagePlaneShiftMm / 1000, 12);
  });

  it("replaces a source assembly once and only once", () => {
    const { lens, simulation } = simulate(platedFile(), [{ ...PLATE, thicknessMm: 1, gapAfterMm: 0.5 }]);
    expect(lens.rearPlates).toHaveLength(1);
    expect(simulation).toMatchObject({ sourceState: "assembly", sourceGlassMm: 2, glassMm: 1 });
    /* 83 + 2 + 1 of free space, less 1.5 of new stack. */
    expect(lens.gaps[0].values[0]).toEqual([84.5, 98.5].map((value) => expect.closeTo(value, 10)));
    expect(imageZ(buildLens(lens))).toBeCloseTo(imageZ(buildLens(platedFile())), 10);
    expect(simulation.focusShiftMm).toBeCloseTo(-(1 - 1 / 1.5168), 12);
    expect(simulateSensorStack(lens, request([PLATE]))).toEqual({ ok: false, reason: "already-simulated" });
  });

  it("returns the source prescription itself when the stack is optically the source's own", () => {
    const source = ingestLens(platedFile()).prescription;
    const result = simulate(source, [PLATE]);
    expect(result.identical).toBe(true);
    expect(result.lens).toBe(source);
    expect(result.simulation.focusShiftMm).toBeCloseTo(0, 12);
  });

  it("traces a change in partial dispersion even when the plates otherwise match", () => {
    const layer = { ...PLATE, glass: undefined, vd: 70 };
    const { role, ...plate } = layer;
    const source = platedFile({ rearPlates: [{ ...plate, identity: camera(role) }] });
    const result = simulate(source, [{ ...layer, dPgF: 0.002 }]);
    expect(result.identical).toBe(false);
    expect(collectMtfSpectralBlockers(prepareRuntimeState(buildLens(source), 0, 0))).toHaveLength(1);
    expect(collectMtfSpectralBlockers(prepareRuntimeState(buildLens(result.lens), 0, 0))).toEqual([]);
  });

  it("never changes its input", () => {
    const source = platedFile();
    const before = structuredClone(source);
    const canonical = ingestLens(source).prescription;
    const canonicalBefore = structuredClone(canonical);
    simulate(source, [{ ...PLATE, thicknessMm: 1 }]);
    simulate(canonical, [{ ...PLATE, thicknessMm: 1 }], "refocused");
    expect(source).toEqual(before);
    expect(canonical).toEqual(canonicalBefore);
  });

  it("leaves a plate that is not sensor glass in place and anchors the new space behind it", () => {
    const window = { thicknessMm: 3, nd: 1.52, vd: 60, gapAfterMm: 20 };
    const file = platedFile({
      gaps: { "2": { values: [[62, 76]] } },
      rearPlates: [
        { ...window, identity: { role: "protectiveWindow", owner: "lens", basis: "stated", evidence: "Synthetic" } },
        { thicknessMm: 2, nd: 1.5168, vd: 64.2, gapAfterMm: 1, identity: camera("coverGlass") },
      ],
    });
    const { lens } = simulate(file, [{ ...PLATE, thicknessMm: 4 }]);
    expect(lens.rearPlates![0]).toMatchObject({ thicknessMm: 3, gapAfterMm: expect.closeTo(18, 10) });
    expect(lens.rearPlates).toHaveLength(2);
    expect(lens.gaps[0].values).toEqual([[62, 76]]);
    expect(imageZ(buildLens(lens))).toBeCloseTo(imageZ(buildLens(file)), 10);
  });

  it("keeps a film lens's protective window and adds optional sensor glass only behind it", () => {
    const film = lensFile({
      sensorStack: { source: "none", comparisonAir: true, note: "Synthetic film plane" },
      rearPlates: [
        {
          thicknessMm: 1.3,
          nd: 1.5168,
          vd: 64.1,
          gapAfterMm: 20,
          identity: { role: "protectiveWindow", owner: "lens", basis: "stated", evidence: "Synthetic" },
        },
      ],
    });
    expect(sensorStackEligibility(film)).toEqual({ ok: false, reason: "no-sensor" });
    const result = simulateSensorStack(film, { ...request([PLATE]), mountId: null, glassOnly: true });
    if (!result.ok) throw new Error(result.reason);
    expect(result.simulation.sourceGlassMm).toBe(0);
    expect(result.lens.rearPlates).toMatchObject([
      { thicknessMm: 1.3, gapAfterMm: 17, identity: { owner: "lens" } },
      { thicknessMm: 2, gapAfterMm: 1, identity: { owner: "camera" } },
    ]);
    expect(imageZ(buildLens(result.lens))).toBeCloseTo(imageZ(buildLens(film)), 10);
    expect(film.rearPlates?.[0].gapAfterMm).toBe(20);
  });

  it("reads a gap that already counts glass as air by its optical length, whatever the image plane asked for", () => {
    const file = lensFile({ sensorStack: { source: "airEquivalent", note: "Synthetic fold." } });
    for (const plane of ["fixed", "refocused"] as const) {
      const { lens, simulation } = simulate(file, [PLATE], plane);
      expect(simulation).toMatchObject({ imagePlane: "refocused", focusShiftMm: 0 });
      expect(lens.gaps[0].values[0][0]).toBeCloseTo(86 - 2 / 1.5168 - 1, 10);
      expect(paraxialDefocus(buildLens(lens))).toBeCloseTo(paraxialDefocus(buildLens(file)), 9);
    }
  });

  it("checks the clearance at every focus state, over the last surface's whole aperture", () => {
    const rear = (R: number, close: number) =>
      lensFile({
        surfaces: [
          { label: "STO", R: "flat", d: 1 },
          { label: "1", R: 45, d: 9, sd: 15, medium: 1 },
          { label: "2", R, sd: 15 },
        ],
        gaps: { "2": { values: [[86, close]] } },
      });
    const span = PLATE.thicknessMm + PLATE.gapAfterMm;
    /* The rim of a surface concave toward the image reaches past its vertex. */
    const sag = 200 - Math.sqrt(200 ** 2 - 15 ** 2);
    const fits = span + sag + MIN_SENSOR_STACK_CLEARANCE_MM;
    expect(simulateSensorStack(rear(200, fits + 0.01), request([PLATE])).ok).toBe(true);
    expect(simulateSensorStack(rear(200, fits - 0.01), request([PLATE]))).toEqual({ ok: false, reason: "clearance" });
    expect(simulateSensorStack(rear(-200, fits - 0.01), request([PLATE])).ok).toBe(true);
  });

  it("drops source-certified conjugates only where focus is lost, and moves image-referenced ones with the plane", () => {
    const conjugate = { zoomStation: 0, keyframe: 1, objectDistanceMm: 600, source: "Synthetic" };
    const file = lensFile({
      focus: { closeFocusM: 0.6, conjugates: [{ ...conjugate, distanceReference: "image-plane" }] },
    });
    const fixed = simulate(file, [PLATE]);
    expect(fixed.lens.focus.conjugates).toBeUndefined();
    expect(fixed.simulation.droppedConjugates).toBe(true);
    const refocused = simulate(file, [PLATE], "refocused");
    expect(refocused.simulation.droppedConjugates).toBe(false);
    expect(refocused.lens.focus.conjugates![0].objectDistanceMm).toBeCloseTo(
      600 + refocused.simulation.imagePlaneShiftMm,
      10,
    );
  });

  it.each([
    ["unreviewed", { sensorStack: undefined }],
    ["unresolved", { sensorStack: { source: "unresolved", note: "Synthetic" } }],
    ["no-sensor", { sensorStack: { source: "none", note: "Synthetic" } }],
    ["perspective-control", { perspectiveControl: { shiftRangeMm: [-5, 5], tiltRangeDeg: [0, 0] } }],
    [
      "folded",
      {
        opticalPath: { mode: "auto" },
        /* A folded system keeps its authored stop radius. */
        surfaces: [{ label: "STO", R: "flat", d: 1, sd: 10 }, ...lensFile().surfaces.slice(1)],
      },
    ],
    ["curved-image", { imageSurface: { R: -120, sd: 21.7 } }],
  ] as [string, Partial<LensDataV2Input>][])("refuses a lens that is %s", (reason, overrides) => {
    expect(sensorStackEligibility(lensFile(overrides))).toEqual({ ok: false, reason });
  });

  it("refuses to carry a scheduled plate gap over to other glass", () => {
    const { role: _role, ...plate } = PLATE;
    const file = platedFile({
      rearPlates: [{ ...plate, identity: camera("sensorStack") }],
      gaps: { "2": { values: [[83, 97]] }, RP1b: { values: [[1, 1.4]] } },
    });
    expect(simulateSensorStack(file, request([PLATE]))).toEqual({ ok: false, reason: "scheduled-plate-gap" });
  });

  it("leaves the entrance pupil and upstream clipping alone at a fixed launch, while rays see the new glass", () => {
    const source = lensFile();
    const S = buildLens(source);
    const L = buildLens(simulate(source, [{ ...PLATE, thicknessMm: 4 }]).lens);
    expect(entrancePupilAtState(L.stopPhysSD, 0, 0, L)).toEqual(entrancePupilAtState(S.stopPhysSD, 0, 0, S));
    const trace = (R: RuntimeLens, y: number) =>
      traceRay(y, -0.05, [...prepareRuntimeState(R, 0, 0).z], 0, 0, R.stopPhysSD, true, R);
    for (const y of [2, 8, 40]) expect(trace(L, y).clipped).toBe(trace(S, y).clipped);
    expect(trace(L, 8).y).not.toBeCloseTo(trace(S, 8).y, 4);
  });

  it("travels to a worker as plain data and builds the same system there", () => {
    const L = buildLens(simulate(lensFile(), [PLATE]).lens);
    const received = buildCanonicalLens(structuredClone(canonicalLensFromRuntime(L)));
    expect(received.S).toEqual(L.S);
    expect(received.sensorStackSimulation).toEqual(L.sensorStackSimulation);
    expect(L.sensorStackSimulation?.profileId).toBe("test-profile");
    expect(L.source.key).not.toBe(buildLens(lensFile()).source.key);
  });

  it("blames the data for its own focus error only, not for the focus that chosen glass moves", () => {
    const paraxialGapMm = 90 + paraxialDefocus(buildLens(lensFile({ gaps: { "2": { values: [[90, 104]] } } })));
    const imagePlaneNotes = (dataErrorMm: number) => {
      const gap = paraxialGapMm + dataErrorMm;
      const L = buildLens(simulate(lensFile({ gaps: { "2": { values: [[gap, gap + 14]] } } }), [PLATE]).lens);
      const state = prepareRuntimeState(L, 0, 0);
      const result = computeMtf(
        ...mtfInputs(state, {
          method: "geometric",
          spectrum: "reference",
          focus: "design",
          fieldFractions: [0],
          frequenciesPerMm: [10],
          maxGridSize: 32,
          pupilSemiDiameterMm: 4,
          stopSemiDiameterMm: 4,
        }),
      );
      expect(result.focus!.imagePlaneInconsistent).toBe(true);
      return assessMtfDataLimitations(state, {
        preferredSpectrum: "reference",
        spectrum: "reference",
        referenceWavelengthNm: 587.56,
        result,
      }).filter(({ kind }) => kind === "image-plane");
    };
    expect(imagePlaneNotes(0)).toEqual([]);
    const [note] = imagePlaneNotes(5);
    expect(note).toMatchObject({ kind: "image-plane", refocused: false });
    expect((note as { offsetMm: number }).offsetMm).toBeCloseTo(-5, 6);
  });
});

describe("a camera stack behind a converter", () => {
  const converter: TeleconverterDataV2Input = {
    schema: 2,
    key: "test-stack-converter",
    name: "Test converter",
    catalog: { lensMounts: ["nikon-z"] },
    magnification: 1.4,
    masterImageDistanceMm: 30,
    universal: true,
    elements: [{ id: 1, name: "T1", label: "Element T1", type: "Biconcave Negative", nd: 1.5168, vd: 64.17 }],
    surfaces: [
      { label: "1", R: -100, d: 2, sd: 12, medium: 1 },
      { label: "2", R: 129.77, d: 38, sd: 12 },
    ],
  };

  it("replaces the host's assembly behind the converter without adding a second stack", () => {
    const pair = attachTeleconverter(platedFile(), converter);
    const { lens, simulation } = simulate(pair, [{ ...PLATE, thicknessMm: 1 }]);
    expect(simulation.sourceState).toBe("assembly");
    expect(lens.rearPlates).toHaveLength(1);
    const L = buildLens(lens);
    expect(L.attachedTeleconverter?.key).toBe("test-stack-converter");
    expect(imageZ(L)).toBeCloseTo(imageZ(buildLens(pair)), 9);
    expect(L.S.map((surface) => surface.label).slice(-3)).toEqual(["TC2", "RP1a", "RP1b"]);
  });

  it("reads the composed gap of a plateless host as air-equivalent, since the converter's own glass is in it", () => {
    const pair = attachTeleconverter(lensFile(), converter);
    expect(pair.sensorStack?.source).toBe("airEquivalent");
    expect(simulate(pair, [PLATE]).simulation).toMatchObject({ imagePlane: "refocused", focusShiftMm: 0 });
  });
});
