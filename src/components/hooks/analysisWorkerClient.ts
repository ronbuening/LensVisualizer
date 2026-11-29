/** Per-panel worker transport. Only the canonical prescription and physical controls cross threads. */
import {
  AnalysisSectionUnavailableError,
  type AnalysisComputationContext,
  type AnalysisSectionId,
} from "../../optics/analysis.js";
import { canonicalLensFromRuntime } from "../../optics/buildLens.js";
import type { PerspectiveTraceContext } from "../../optics/perspective.js";
import type { RuntimeLens } from "../../types/optics.js";

export type AnalysisMethod = Extract<keyof AnalysisComputationContext, `compute${string}`>;
export type AnalysisResult<M extends AnalysisMethod> = ReturnType<AnalysisComputationContext[M]>;
export interface AnalysisControls {
  focusT: number;
  zoomT: number;
  aberrationT: number;
  dynamicEFL: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  /** Marked f-number of the aperture control, when available. */
  fNumber?: number;
}

export interface AnalysisJobState extends AnalysisControls {
  perspective: {
    cameraZPos: readonly number[];
    sensorPlane: PerspectiveTraceContext["sensorPlane"];
    movement: PerspectiveTraceContext["pose"]["movement"];
    tiltPivot: PerspectiveTraceContext["pose"]["tiltPivot"];
  } | null;
  comaDetailFieldFraction?: number;
}

/**
 * Retain the camera anchoring and physical pose without sending trace functions or their caches.
 * @param inputs - slider-derived controls used by the drawer
 * @param context - the diagram's camera-frame trace context when available
 * @returns structured-cloneable inputs for the same settled request
 */
export function analysisJobState(inputs: AnalysisControls, context: PerspectiveTraceContext | null): AnalysisJobState {
  return {
    ...inputs,
    perspective: context
      ? {
          cameraZPos: context.state.z,
          sensorPlane: context.sensorPlane,
          movement: context.pose.movement,
          tiltPivot: context.pose.tiltPivot,
        }
      : null,
  };
}

/**
 * Preserve exact numeric identity for optical states, including nonfinite readouts and signed zero.
 * @param state - controls for a single canonical lens
 * @returns a lens-local context key
 */
export function analysisJobKey(state: AnalysisJobState): string {
  return JSON.stringify(state, (_key, value: unknown) => {
    if (typeof value !== "number") return value;
    if (Object.is(value, -0)) return "-0";
    return Number.isFinite(value) ? value : String(value);
  });
}

export type AnalysisComputeMessage = { type: "compute"; id: number; method: AnalysisMethod; state: AnalysisJobState };
export type AnalysisWorkerRequest =
  | { type: "init"; input: ReturnType<typeof canonicalLensFromRuntime> }
  | AnalysisComputeMessage
  | { type: "cancel"; method: AnalysisMethod; id: number };
export type AnalysisWorkerReply =
  | { type: "unavailable" }
  | { type: "result"; id: number; method: AnalysisMethod; data: AnalysisResult<AnalysisMethod> }
  | { type: "error"; id: number; method: AnalysisMethod; name: string; message: string; section?: AnalysisSectionId };

type Outcome<T> = { data: T } | { error: Error };
type WorkerStatus = "ready" | "pending" | "unavailable";

export class AnalysisWorkerClient {
  private worker: Worker | null = null;
  private failed = false;
  private serial = 0;
  private listeners = new Set<() => void>();
  private slots = new Map<
    AnalysisMethod,
    { id: number; deliver: (reply: Exclude<AnalysisWorkerReply, { type: "unavailable" }>) => void }
  >();

  constructor(
    private lens: RuntimeLens,
    private createWorker: () => Worker,
  ) {}

  getStatus = (): WorkerStatus => (this.failed ? "unavailable" : this.slots.size ? "pending" : "ready");
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify(): void {
    for (const listener of this.listeners) listener();
  }

  /** Release even an in-flight calculation when the panel or its lens disappears. */
  dispose(): void {
    this.worker?.terminate();
    this.worker = null;
    this.slots.clear();
    this.notify();
  }

  private unavailable = (): void => {
    this.failed = true;
    this.dispose();
  };

  /**
   * Subscribe to the latest invocation of one accessor on this panel.
   * @param method - independent replacement slot
   * @param state - exact inputs for rebuilding the analysis request
   * @param receive - called only for the currently subscribed invocation
   * @returns cleanup for a superseded state or hidden section
   */
  compute<M extends AnalysisMethod>(
    method: M,
    state: AnalysisJobState,
    receive: (outcome: Outcome<AnalysisResult<M>>) => void,
  ): () => void {
    if (this.failed) return () => {};
    const id = ++this.serial;
    this.slots.set(method, {
      id,
      deliver: (reply) => {
        if (reply.type === "result") {
          // Method and invocation id are checked together before dispatch.
          receive({ data: reply.data as AnalysisResult<M> });
        } else {
          const error = reply.section
            ? new AnalysisSectionUnavailableError(reply.section, reply.message)
            : new Error(reply.message);
          error.name = reply.name;
          receive({ error });
        }
      },
    });
    try {
      if (!this.worker) {
        const worker = this.createWorker();
        this.worker = worker;
        worker.onmessage = ({ data }: MessageEvent<AnalysisWorkerReply>) => {
          if (worker !== this.worker) return;
          if (data.type === "unavailable") return this.unavailable();
          const slot = this.slots.get(data.method);
          if (slot?.id !== data.id) return;
          this.slots.delete(data.method);
          slot.deliver(data);
          this.notify();
        };
        worker.onerror = worker.onmessageerror = () => {
          if (worker === this.worker) this.unavailable();
        };
        worker.postMessage({
          type: "init",
          input: canonicalLensFromRuntime(this.lens),
        } satisfies AnalysisWorkerRequest);
      }
      this.worker.postMessage({ type: "compute", id, method, state } satisfies AnalysisWorkerRequest);
      this.notify();
    } catch {
      this.unavailable();
    }
    return () => {
      if (this.slots.get(method)?.id !== id) return;
      this.slots.delete(method);
      // A replacement in the same effect flush keeps its place in the worker's queue.
      queueMicrotask(() => {
        if (!this.slots.has(method))
          this.worker?.postMessage({ type: "cancel", method, id } satisfies AnalysisWorkerRequest);
      });
      this.notify();
    };
  }
}

export type AnalysisClient = Pick<AnalysisWorkerClient, "compute" | "subscribe" | "getStatus">;
