/** Runs whole settled analyses between message turns so a drag can replace work that has yet to start. */
import { buildCanonicalLens } from "../../optics/buildLens.js";
import {
  AnalysisSectionUnavailableError,
  createAnalysisComputationContext,
  createAnalysisRequest,
  type AnalysisComputationContext,
} from "../../optics/analysis.js";
import { computeAnalysisFieldGeometryAtState } from "../../optics/fieldGeometry.js";
import { prepareRuntimeState } from "../../optics/optics.js";
import { createPerspectiveTraceContext } from "../../optics/perspective.js";
import type { RuntimeLens } from "../../types/optics.js";
import { computeAnalysisResult, computeDiagramLocaSpread } from "./analysisTransport.js";
import {
  analysisJobKey,
  type AnalysisComputeMessage,
  type AnalysisInvocation,
  type AnalysisWorkerMethod,
  type AnalysisWorkerRequest,
  type AnalysisWorkerReply,
} from "./analysisWorkerClient.js";

/**
 * Bind independent method calls to the same memoized intermediates for a given slider state.
 * @param lens - worker-local runtime rebuilt from the canonical prescription
 * @returns a handler for one complete accessor invocation
 */
export function createAnalysisJobHandler(lens: RuntimeLens) {
  const contexts = new Map<string, AnalysisComputationContext>();
  return ({ method, state }: AnalysisInvocation) => {
    if (method === "computeDiagramLocaSpread") return computeDiagramLocaSpread(lens, state);
    const key = analysisJobKey(state);
    let context = contexts.get(key);
    if (!context) {
      const { focusT, zoomT, aberrationT, comaDetailFieldFraction, perspective } = state;
      const preparedState = prepareRuntimeState(lens, focusT, zoomT, aberrationT);
      context = createAnalysisComputationContext(
        createAnalysisRequest({
          preparedState,
          currentEPSD: state.currentEPSD,
          currentPhysStopSD: state.currentPhysStopSD,
          dynamicEFL: comaDetailFieldFraction === undefined ? state.dynamicEFL : lens.EFL,
          sampling: comaDetailFieldFraction === undefined ? undefined : { comaDetailFieldFraction },
          analysisQuality: "settled",
          fieldGeometry: computeAnalysisFieldGeometryAtState(focusT, zoomT, lens, aberrationT),
          perspectiveTraceContext: perspective
            ? createPerspectiveTraceContext({ preparedState, ...perspective })
            : null,
        }),
      );
    }
    contexts.delete(key);
    contexts.set(key, context);
    // Adjacent ticks share jobs without retaining a slider sweep's ray bundles.
    if (contexts.size > 2) contexts.delete(contexts.keys().next().value!);
    return computeAnalysisResult(context, method);
  };
}

/**
 * Finish the newest state's waiting accessors together so they share one optical context.
 * @param run - one uninterrupted accessor call
 * @param defer - schedules the next job after yielding to incoming messages
 * @returns the worker's lens-local queue
 */
export function createAnalysisScheduler(run: (job: AnalysisComputeMessage) => void, defer: (next: () => void) => void) {
  const queued = new Map<AnalysisWorkerMethod, { key: string; job: AnalysisComputeMessage }>();
  const batch = new Map<AnalysisWorkerMethod, AnalysisComputeMessage>();
  let scheduled = false;
  function next() {
    if (!batch.size && queued.size) {
      // LoCA has its own optical key. Admit it alongside the newest drawer batch so both advance during a drag.
      const newestDrawer = Array.from(queued.values()).findLast(({ job }) => job.method !== "computeDiagramLocaSpread");
      for (const [method, { key, job }] of queued) {
        if (method === "computeDiagramLocaSpread" || key === newestDrawer?.key) {
          batch.set(method, job);
          queued.delete(method);
        }
      }
    }
    const job = batch.values().next().value;
    if (job) {
      batch.delete(job.method);
      run(job);
    }
    scheduled = batch.size > 0 || queued.size > 0;
    if (scheduled) defer(next);
  }
  return {
    enqueue(job: AnalysisComputeMessage) {
      // Reinsertion keeps recency even when the same method replaces a waiting job.
      queued.delete(job.method);
      queued.set(job.method, { key: analysisJobKey(job.state), job });
      if (!scheduled) {
        scheduled = true;
        defer(next);
      }
    },
    cancel(method: AnalysisWorkerMethod, id: number) {
      if (queued.get(method)?.job.id === id) queued.delete(method);
      if (batch.get(method)?.id === id) batch.delete(method);
    },
    clear() {
      queued.clear();
      batch.clear();
    },
  };
}

function post(message: AnalysisWorkerReply) {
  self.postMessage(message);
}

function queueForLens(lens: RuntimeLens) {
  const handle = createAnalysisJobHandler(lens);
  // Port messages yield to incoming controls without the delay of nested timers.
  const channel = new MessageChannel();
  const scheduler = createAnalysisScheduler(
    (job) => {
      const { id, method } = job;
      try {
        post({ type: "result", id, method, data: handle(job) });
      } catch (cause) {
        const error = cause instanceof Error ? cause : new Error(String(cause));
        post({
          type: "error",
          id,
          method,
          name: error.name,
          message: error.message,
          section: error instanceof AnalysisSectionUnavailableError ? error.section : undefined,
        });
      }
    },
    (next) => {
      channel.port1.onmessage = next;
      channel.port2.postMessage(null);
    },
  );
  return {
    ...scheduler,
    clear() {
      scheduler.clear();
      channel.port1.close();
      channel.port2.close();
    },
  };
}

if (typeof self !== "undefined" && typeof document === "undefined") {
  let queue: ReturnType<typeof queueForLens> | undefined;
  self.onmessage = ({ data }: MessageEvent<AnalysisWorkerRequest>) => {
    if (data.type === "init") {
      queue?.clear();
      try {
        queue = queueForLens(buildCanonicalLens(data.input));
      } catch {
        queue = undefined;
        post({ type: "unavailable" });
      }
    } else if (data.type === "cancel") queue?.cancel(data.method, data.id);
    else queue?.enqueue(data);
  };
}
