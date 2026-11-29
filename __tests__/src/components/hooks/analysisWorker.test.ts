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
import * as fieldGeometry from "../../../../src/optics/fieldGeometry.js";
import { buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";

function job(id: number, method: AnalysisMethod, focusT: number): AnalysisComputeMessage {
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
  };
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
