/** Exercises worker delivery and scheduling with explicit message turns. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAnalysisJobHandler, createAnalysisScheduler } from "../../../../src/components/hooks/analysis.worker.js";
import {
  analysisJobKey,
  analysisJobState,
  AnalysisWorkerClient,
  type AnalysisComputeMessage,
  type AnalysisMethod,
  type AnalysisWorkerReply,
} from "../../../../src/components/hooks/analysisWorkerClient.js";
import { buildCanonicalLens, buildLens, canonicalLensFromRuntime } from "../../../../src/optics/buildLens.js";
import {
  analysisJobs,
  analysisSectionAvailability,
  createAnalysisComputationContext,
  createAnalysisRequest,
  computeLongitudinalChromaticFocus,
  MARGINAL_PUPIL_FRACTIONS,
} from "../../../../src/optics/analysis.js";
import { prepareRuntimeState, stateWithZ } from "../../../../src/optics/optics.js";
import { createPerspectiveTraceContext } from "../../../../src/optics/perspective.js";
import * as fieldGeometry from "../../../../src/optics/fieldGeometry.js";
import { build, buildFacingFlatMirrorsLens, buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";
import * as movementSupport from "../../../../src/optics/analysis/analysisMovementSupport.js";
import { createTemplate, validateDraft } from "../../../../src/lensBuilder/draft.js";

import { CATALOG_CONSTRUCTION_FIXTURES } from "../../optics/constructionFixtures.js";
import { projectAnalysisResult, type AnalysisResult } from "../../../../src/components/hooks/analysisTransport.js";

function job(id: number, method: AnalysisMethod, focusT: number): AnalysisComputeMessage<AnalysisMethod> {
  return {
    type: "compute",
    id,
    method,
    state: {
      focusT,
      zoomT: 0,
      aberrationT: 0,
      dynamicEFL: 50,
      currentEPSD: 10,
      currentPhysStopSD: 5,
      perspective: null,
    },
    // TypeScript stops matching a union-typed `method` against the per-method message union past 25 methods.
  } as AnalysisComputeMessage<AnalysisMethod>;
}

describe("AnalysisWorkerClient", () => {
  it("delivers advancing replies with their own keys to the current subscriber", () => {
    const worker = {
      postMessage: vi.fn(),
      terminate: vi.fn(),
      onmessage: (_event: MessageEvent<AnalysisWorkerReply>) => {},
    };
    const client = new AnalysisWorkerClient(buildSimplePositiveElementLens(), () => worker as unknown as Worker);
    const method = "computeBestFocusZ";
    const previous = vi.fn();
    const current = vi.fn();
    const send = (id: number) => client.compute(method, job(id, method, id / 10).state, id < 4 ? previous : current);
    const reply = (id: number) =>
      worker.onmessage(new MessageEvent("message", { data: { type: "result", id, method, data: id } }));
    for (const id of [1, 2, 3, 4]) send(id);
    for (const id of [1, 2, 3]) reply(id);
    expect(previous).not.toHaveBeenCalled();
    expect(current.mock.calls).toEqual(
      [1, 2, 3].map((id) => [{ key: analysisJobKey(job(id, method, id / 10).state), outcome: { data: id } }]),
    );
    expect(client.getStatus()).toBe("pending");

    send(5);
    send(6);
    reply(5);
    reply(4);
    expect(current).toHaveBeenCalledTimes(4);
    expect(current).toHaveBeenLastCalledWith({ key: analysisJobKey(job(5, method, 0.5).state), outcome: { data: 5 } });
    expect(client.getStatus()).toBe("pending");
    client.dispose();
    reply(6);
    expect(worker.terminate).toHaveBeenCalledOnce();
    expect(current).toHaveBeenCalledTimes(4);
  });
});

describe("analysis worker scheduler", () => {
  afterEach(() => vi.restoreAllMocks());

  it("passes both refractive field focus replies through unchanged", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["sonnar-50f15"]);
    const context = createAnalysisComputationContext({
      preparedState: prepareRuntimeState(lens, 0, 0),
      currentEPSD: lens.EP.epSD,
      currentPhysStopSD: lens.stopPhysSD,
      dynamicEFL: lens.EFL,
    });
    const bundle = context.computeFieldCurvatureBundle();
    const chromatic = context.computeChromaticFieldFocusSummary();
    expect(bundle.fieldCurvature).toBeTruthy();
    expect(chromatic.summary).toBeTruthy();
    expect(projectAnalysisResult("computeFieldCurvatureBundle", bundle)).toBe(bundle);
    expect(projectAnalysisResult("computeChromaticFieldFocusSummary", chromatic)).toBe(chromatic);
  });

  it.each(["nikon-reflex-nikkor-500mm-f8-new", "sonnar-50f15"])(
    "projects the correct coma reply shape for %s",
    (key) => {
      const lens = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
      const compute = vi.spyOn(analysisJobs, "computeComaAnalysis");
      const run = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(lens))));
      const method = "computeComaAnalysis";
      const reply = run({
        method,
        state: {
          ...job(1, method, 0).state,
          currentEPSD: lens.EP.epSD,
          currentPhysStopSD: lens.stopPhysSD,
          dynamicEFL: lens.EFL,
        },
      }) as AnalysisResult<typeof method>;
      expect(compute).toHaveBeenCalledOnce();
      const source = compute.mock.results[0].value;
      const fields = [
        ["meridionalComa", reply.meridionalComa, source.meridionalComa],
        ["sagittalComa", reply.sagittalComa, source.sagittalComa],
        ["center spot", reply.pointCloudPreview?.fields[0], source.pointCloudPreview?.fields[0]],
      ] as const;
      const counts = [
        "obstructedSampleCount",
        "straySampleCount",
        "clippedSampleCount",
        "blockedSampleCount",
        "unaimedSampleCount",
      ] as const;
      for (const [name, actual, full] of fields) {
        expect(actual, name).toBeTruthy();
        if (lens.isFoldedOptics) {
          expect(actual?.reference, name).toBe("annulus-pair");
          for (const count of counts) expect(actual?.[count], name).toBe(full?.[count]);
        } else {
          for (const extra of [
            "reference",
            ...counts,
            "evenOuterDeltaMm",
            "outerPairPupilFraction",
            "chiefIntercept",
          ]) {
            expect(Object.hasOwn(actual!, extra), name + "." + extra).toBe(false);
          }
        }
      }
      if (lens.isFoldedOptics) {
        expect(reply.pointCloudPreview?.fields[0]).toMatchObject({
          sampleCount: 121,
          obstructedSampleCount: 25,
          straySampleCount: 24,
          clippedSampleCount: 0,
        });
        expect(reply.meridionalComa?.obstructedSampleCount).toBe(29);
        expect(reply.meridionalComa?.straySampleCount).toBe(2);
        for (const fan of ["meridionalComa", "sagittalComa"] as const) {
          expect(reply[fan]?.evenOuterDeltaMm).toBe(source[fan].evenOuterDeltaMm);
          expect(reply[fan]?.outerPairPupilFraction).toBe(source[fan].outerPairPupilFraction);
          expect(reply[fan]?.outerPairPupilFraction).toBeGreaterThan(0);
        }
      } else {
        expect(reply.pointCloudPreview?.fields[0]).not.toHaveProperty("sampleCount");
      }
    },
  );

  it("delivers a missing exit-pupil position, shift and reason through the worker", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-c-500mm-f8"]);
    const run = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(lens))));
    const method = "computeBothPupilAberrationProfiles";
    const reply = structuredClone(
      run({
        method,
        state: {
          ...job(1, method, 0).state,
          currentEPSD: lens.EP.epSD,
          currentPhysStopSD: lens.stopPhysSD,
          dynamicEFL: lens.EFL,
        },
      }),
    ) as AnalysisResult<typeof method>;
    expect(reply.xp.samples.at(-1)).toMatchObject({
      fieldFrac: 1,
      xpZRelLastSurf: null,
      xpShiftMm: null,
      reason: "incomplete-annulus-pair",
    });
    expect(reply.maxAbsXpShiftMm).toBe(0.08249011506538295);
  });

  it("refuses axial coma in the worker for a side-focus mirror", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"]);
    const run = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(lens))));
    const compute = vi.spyOn(analysisJobs, "computeComaAnalysis");
    expect(() => run(job(1, "computeComaAnalysis", 0))).toThrow(
      expect.objectContaining({
        name: "AnalysisSectionUnavailableError",
        section: "coma",
        message: "Coma analysis requires an axial image plane on a folded optical path.",
      }),
    );
    expect(compute).not.toHaveBeenCalled();
  });

  it.each([
    { path: "a mirror", type: "reflect" },
    { path: "a blocking surface", type: "block" },
  ] as const)("refuses the shifted combined perspective job for $path when only coma reopens", ({ type }) => {
    const draft = createTemplate();
    draft.surfaces = draft.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, sd: 5 } : surface));
    draft.surfaces.unshift({ label: "MASK", R: "flat", d: 1, sd: 1, interaction: { type } });
    const validated = validateDraft(draft);
    if (!validated.ok) throw new Error(validated.issues.join("\n"));
    const lens = validated.lens;
    const pose = createPerspectiveTraceContext({
      preparedState: prepareRuntimeState(lens, 0, 0),
      movement: { shiftMm: 1, tiltDeg: 0 },
    });
    const refused = ["field-curvature", "chromatic", "distortion", "vignetting"] as const;
    const realAvailability = movementSupport.analysisSectionAvailability;
    vi.spyOn(movementSupport, "analysisSectionAvailability").mockImplementation((section, pose, lens) => {
      const availability = realAvailability(section, pose, lens);
      return refused.some((id) => id === section)
        ? {
            ...availability,
            available: false,
            mode: "unavailable",
            unsupportedPath: "folded-clear",
            reason: "Fixture refusal",
          }
        : availability;
    });
    expect(analysisSectionAvailability("coma", pose, lens)).toMatchObject({ available: true, mode: "perspective" });
    expect(analysisSectionAvailability("field-curvature", pose, lens).available).toBe(false);

    const handle = createAnalysisJobHandler(lens);
    const method = "computePerspectiveFieldAberrations";
    const state = analysisJobState(job(1, method, 0).state, pose);
    expect(() => handle({ method, state })).toThrow(
      expect.objectContaining({
        name: "AnalysisSectionUnavailableError",
        message: "Fixed-sensor field analysis is not available for this optical path while tilt or shift is active.",
      }),
    );
  });

  it("refuses only the annular stop when sequential worker lenses are rebuilt from their canonical input", () => {
    const handleLens = (innerSd: number) => {
      const draft = createTemplate();
      draft.surfaces = draft.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, innerSd } : surface));
      const canonical = canonicalLensFromRuntime(buildLens(draft));
      return createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonical)));
    };
    const compute = vi.spyOn(analysisJobs, "computeSphericalAberration");
    const spherical = job(1, "computeSphericalAberration", 0);
    expect(() => handleLens(2)(spherical)).toThrow(
      "This analysis section is not available for a centrally obstructed stop yet.",
    );
    expect(compute).not.toHaveBeenCalled();
    handleLens(0)(spherical);
    expect(compute).toHaveBeenCalledOnce();
    expect(compute.mock.calls[0][0].preparedGeometry.lens.flags.isFoldedOptics).toBe(false);
  });

  it.each(["chromatic", "field-curvature"] as const)(
    "requires %s before requesting chromatic field focus",
    (refused) => {
      const realAvailability = movementSupport.analysisSectionAvailability;
      vi.spyOn(movementSupport, "analysisSectionAvailability").mockImplementation((section, pose, lens) => {
        const availability = realAvailability(section, pose, lens);
        return section === refused
          ? {
              ...availability,
              available: false,
              mode: "unavailable",
              unsupportedPath: "folded-annular",
              reason: "Fixture refusal",
            }
          : availability;
      });
      const lens = buildFacingFlatMirrorsLens();
      const compute = vi.spyOn(analysisJobs, "computeFieldCurvatureBundle");
      const handle = createAnalysisJobHandler(lens);
      const expected = analysisSectionAvailability(refused, null, lens);
      expect(() => handle(job(1, "computeChromaticFieldFocusSummary", 0))).toThrow(
        expect.objectContaining({
          name: "AnalysisSectionUnavailableError",
          section: refused,
          message: expected.reason,
        }),
      );
      expect(compute).not.toHaveBeenCalled();
    },
  );

  it("rejects collimated-only drawer jobs and omits the diagram LoCA spread for a finite lens", () => {
    const lens = buildLens({
      ...createTemplate(),
      focus: { closeFocusM: 0.3, range: { kind: "finite", farFocusM: 0.6 } },
      gaps: { "6": { label: "BF", values: [[45.4, 53.2]] } },
    });
    const preparedState = prepareRuntimeState(lens, 0, 0);
    const handle = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(lens))));
    const message = "Not available for finite-focus lenses yet: this analysis traces an object at infinity.";
    const methods = [
      "computeSphericalAberration",
      "computeFieldCurvatureBundle",
      "computeChromaticAnalysis",
      "computeComaAnalysis",
      "computeDistortionCurve",
      "computeVignettingCurve",
      "computeBokehPreviewPair",
    ] as const;
    for (const method of methods) {
      expect(() => handle(job(1, method, 0)), method).toThrow(message);
    }
    expect(
      handle({
        method: "computeDiagramLocaSpread",
        state: {
          focusT: 0,
          zoomT: 0,
          aberrationT: 0,
          currentEPSD: 2,
          currentPhysStopSD: 2,
          zPos: preparedState.z,
          channels: ["R", "B"],
        },
      }),
    ).toBeNull();
  });

  it("reproduces the selected-channel axial spread in diagram coordinates without a drawer field solve", () => {
    const lens = buildSimplePositiveElementLens();
    const prepared = prepareRuntimeState(lens, 0.3, 0, 0.25);
    const state = {
      focusT: 0.3,
      zoomT: 0,
      aberrationT: 0.25,
      currentEPSD: 2,
      currentPhysStopSD: 2,
      zPos: prepared.z.map((z) => z - 1.25),
      channels: ["R", "B"] as const,
    };
    const field = vi.spyOn(fieldGeometry, "computeAnalysisFieldGeometryAtState");
    const handle = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(lens))));
    const spread = handle({ method: "computeDiagramLocaSpread", state: structuredClone(state) });
    const expected = computeLongitudinalChromaticFocus(
      createAnalysisRequest({ preparedState: stateWithZ(prepared, state.zPos), dynamicEFL: 0, ...state }),
      {
        channels: state.channels,
        longitudinalFractions: [...new Set([...MARGINAL_PUPIL_FRACTIONS, ...lens.rayFractions.map(Math.abs)])]
          .filter((f) => f > 0)
          .sort((a, b) => b - a),
      },
    );
    expect(expected?.spread.channels).toEqual(["R", "B"]);
    expect(structuredClone(spread)).toStrictEqual(expected!.spread);
    expect(field).not.toHaveBeenCalled();
  });

  it("finishes the newest state's batch from one context before selecting waiting states by recency", () => {
    const geometry = vi.spyOn(fieldGeometry, "computeAnalysisFieldGeometryAtState");
    const handle = createAnalysisJobHandler(buildSimplePositiveElementLens());
    const run = vi.fn((message: AnalysisComputeMessage) => handle(message));
    const turns: Array<() => void> = [];
    const scheduler = createAnalysisScheduler(run, (next) => turns.push(next));
    scheduler.enqueue(job(1, "computeFocusBreathingSeries", 0.125));
    scheduler.enqueue(job(2, "computeBestFocusZ", 0));
    scheduler.enqueue(job(3, "computeSphericalAberration", -0));
    scheduler.enqueue(job(4, "computeSAProfile", 0));
    expect(run).not.toHaveBeenCalled();
    expect(turns).toHaveLength(1);
    turns.shift()!();
    expect(run.mock.calls.map(([message]) => message.id)).toEqual([2]);

    scheduler.enqueue(job(5, "computeSAProfile", 0.5));
    scheduler.enqueue(job(6, "computeBestFocusZ", 0.75));
    scheduler.enqueue(job(7, "computeSAProfile", 0.75));
    turns.shift()!();
    expect(run.mock.calls.map(([message]) => message.id)).toEqual([2, 4]);
    expect(geometry).toHaveBeenCalledTimes(1);
    while (turns.length) turns.shift()!();
    expect(run.mock.calls.map(([message]) => message.id)).toEqual([2, 4, 6, 7, 3, 1]);
    expect(geometry.mock.calls.map(([focusT]) => focusT)).toEqual([0, 0.75, -0, 0.125]);
  });

  it("keeps both the diagram spread and the newest drawer batch live across successive slider ticks", () => {
    const turns: Array<() => void> = [];
    const run = vi.fn<(message: AnalysisComputeMessage) => void>();
    const scheduler = createAnalysisScheduler(run, (next) => turns.push(next));
    const tick = (id: number) => {
      const drawer = job(id, "computeSAProfile", id / 10);
      scheduler.enqueue(drawer);
      const { focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD } = drawer.state;
      scheduler.enqueue({
        type: "compute",
        id: id + 1,
        method: "computeDiagramLocaSpread",
        state: { focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD, channels: ["R", "G"], zPos: [0, 1] },
      });
    };
    tick(1);
    turns.shift()!();
    tick(3);
    turns.shift()!();
    expect(run.mock.calls.map(([m]) => m.id)).toEqual([1, 2]);
    tick(5);
    while (turns.length) turns.shift()!();
    expect(run.mock.calls.map(([m]) => m.id)).toEqual([1, 2, 5, 6]);
  });

  it("cancels a waiting batch member by id while keeping its queued replacement", () => {
    const turns: Array<() => void> = [];
    const run = vi.fn<(message: AnalysisComputeMessage) => void>();
    const scheduler = createAnalysisScheduler(run, (next) => turns.push(next));
    scheduler.enqueue(job(1, "computeBestFocusZ", 0));
    scheduler.enqueue(job(2, "computeSAProfile", 0));
    turns.shift()!();
    scheduler.enqueue(job(3, "computeSAProfile", 1));
    scheduler.enqueue(job(4, "computeBestFocusZ", 1));
    scheduler.cancel("computeSAProfile", 2);
    scheduler.cancel("computeBestFocusZ", 4);
    turns.shift()!();
    expect(run.mock.calls.map(([message]) => message.id)).toEqual([1, 3]);
    expect(turns).toHaveLength(0);
  });
});
