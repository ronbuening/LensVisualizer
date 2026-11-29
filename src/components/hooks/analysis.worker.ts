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
import {
  analysisJobKey,
  type AnalysisComputeMessage,
  type AnalysisMethod,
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
  return ({ method, state }: Pick<AnalysisComputeMessage, "method" | "state">) => {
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
    return context[method]();
  };
}

/**
 * Keep FIFO order across methods while replacing the waiting state for each method.
 * @param run - one uninterrupted accessor call
 * @param defer - schedules the next job after yielding to incoming messages
 * @returns the worker's lens-local queue
 */
export function createAnalysisScheduler(run: (job: AnalysisComputeMessage) => void, defer: (next: () => void) => void) {
  const jobs = new Map<AnalysisMethod, AnalysisComputeMessage>();
  let scheduled = false;
  function next() {
    const job = jobs.values().next().value;
    if (job) {
      jobs.delete(job.method);
      run(job);
    }
    scheduled = jobs.size > 0;
    if (scheduled) defer(next);
  }
  return {
    enqueue(job: AnalysisComputeMessage) {
      jobs.set(job.method, job);
      if (!scheduled) {
        scheduled = true;
        defer(next);
      }
    },
    cancel(method: AnalysisMethod, id: number) {
      if (jobs.get(method)?.id === id) jobs.delete(method);
    },
    clear: () => jobs.clear(),
  };
}

function post(message: AnalysisWorkerReply) {
  self.postMessage(message);
}

function queueForLens(lens: RuntimeLens) {
  const handle = createAnalysisJobHandler(lens);
  return createAnalysisScheduler(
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
    (next) => setTimeout(next, 0),
  );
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
