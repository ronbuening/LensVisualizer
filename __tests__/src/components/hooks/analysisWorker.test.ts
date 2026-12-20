/** Exercises worker delivery and scheduling with explicit message turns. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAnalysisJobHandler, createAnalysisScheduler } from "../../../../src/components/hooks/analysis.worker.js";
import {
  analysisJobKey,
  AnalysisWorkerClient,
  type AnalysisComputeMessage,
  type AnalysisMethod,
  type AnalysisWorkerReply,
} from "../../../../src/components/hooks/analysisWorkerClient.js";
import { buildCanonicalLens, buildLens, canonicalLensFromRuntime } from "../../../../src/optics/buildLens.js";
import {
  createAnalysisRequest,
  computeLongitudinalChromaticFocus,
  MARGINAL_PUPIL_FRACTIONS,
} from "../../../../src/optics/analysis.js";
import { prepareRuntimeState, stateWithZ } from "../../../../src/optics/optics.js";
import * as fieldGeometry from "../../../../src/optics/fieldGeometry.js";
import { buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";
import { createTemplate } from "../../../../src/lensBuilder/draft.js";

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
