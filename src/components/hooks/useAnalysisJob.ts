/** Selects the live panel worker or the synchronous context used by standalone and prerendered tabs. */
import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import {
  createAnalysisComputationContext,
  type AnalysisComputationContext,
  type AnalysisRequest,
} from "../../optics/analysis.js";
import { probe } from "../../utils/perfProbe.js";
import { computeAnalysisResult } from "./analysisTransport.js";
import {
  analysisJobKey,
  type AnalysisClient,
  type AnalysisJobDelivery,
  type AnalysisJobState,
  type AnalysisMethod,
  type AnalysisWorkerMethod,
  type WorkerJobStates,
  type AnalysisResult,
} from "./analysisWorkerClient.js";

export interface AnalysisJobSource {
  client: AnalysisClient;
  lensSelection: object;
  state: AnalysisJobState;
  request: AnalysisRequest;
  key: string;
}

export const AnalysisJobContext = createContext<AnalysisJobSource | null>(null);

/**
 * Share pose and controls for rendering without constructing a main-thread analysis context.
 * @param context - synchronous drawer or standalone caller's supplied context
 * @returns the request whose results this tab is displaying
 */
export function useTabAnalysisRequest(context?: AnalysisComputationContext) {
  const source = useContext(AnalysisJobContext);
  return source?.request ?? context?.request;
}

/**
 * Keep a section's last complete result visible while new controls are in flight.
 * @param method - zero-argument analysis accessor
 * @param context - synchronous fallback; omit to disable a movement-only section
 * @param comaDetailFieldFraction - optional user-selected detailed fan field
 * @param explicitSource - one lens's job source, for a component that reads several lenses; null runs `context`
 *   synchronously, and omitting it reads the source from `AnalysisJobContext`
 * @returns data for this lens (undefined before its first reply), and whether this state is pending
 */
export function useAnalysisJob<M extends AnalysisMethod>(
  method: M,
  context: AnalysisComputationContext | AnalysisRequest | undefined,
  comaDetailFieldFraction?: number,
  explicitSource?: AnalysisJobSource | null,
): { data: AnalysisResult<M> | undefined; pending: boolean } {
  const contextSource = useContext(AnalysisJobContext);
  const source = explicitSource === undefined ? contextSource : explicitSource;
  const client = context ? source?.client : undefined;
  const lensSelection = source?.lensSelection;
  const job = useMemo(() => {
    if (!source || comaDetailFieldFraction === undefined) return source;
    const state = { ...source.state, comaDetailFieldFraction };
    return { state, key: analysisJobKey(state) };
  }, [source, comaDetailFieldFraction]);
  const remote = useAnalysisWorkerJob(client, lensSelection, method, job);
  const local = useMemo(() => {
    if (source || !context) return undefined;
    const fallback = "preparedGeometry" in context ? createAnalysisComputationContext(context) : context;
    return probe(method, () => computeAnalysisResult(fallback, method));
  }, [source, context, method]);
  return client ? remote : { data: local, pending: false };
}

/**
 * Keep advancing replies subscribed across ticks, scoped to one lens and readout selection.
 * @param client - panel worker when the caller can run this job remotely
 * @param lensSelection - identity shared only by results the readout can retain together
 * @param method - independent worker replacement slot
 * @param job - cloneable inputs and their exact optical key
 * @returns the last usable result for the selection and whether the live key is pending
 */
export function useAnalysisWorkerJob<M extends AnalysisWorkerMethod>(
  client: AnalysisClient | null | undefined,
  lensSelection: object | null | undefined,
  method: M,
  job: { state: WorkerJobStates[M]; key: string } | null | undefined,
): { data: AnalysisResult<M> | undefined; pending: boolean } {
  const section = useMemo(() => ({ client, lensSelection, method }), [client, lensSelection, method]);
  const key = job?.key;
  const [last, setLast] = useState<AnalysisJobDelivery<M> & { section: typeof section; data?: AnalysisResult<M> }>();
  const receive = useCallback(
    (delivery: AnalysisJobDelivery<M>) => {
      setLast((previous) => {
        // An error from a passing slider state should leave the last usable chart visible.
        const priorData = previous?.section === section ? previous.data : undefined;
        return { ...delivery, section, data: "data" in delivery.outcome ? delivery.outcome.data : priorData };
      });
    },
    [section],
  );
  const cancel = useRef<() => void>(undefined);
  // A key change keeps the running batch subscribed. Only leaving this section releases it.
  useEffect(
    () => () => {
      cancel.current?.();
      cancel.current = undefined;
    },
    [receive],
  );
  // Equivalent camera layouts can have fresh array identities. Only the exact optical key starts a job.
  const request = useEffectEvent(() => {
    if (client && job) cancel.current = client.compute(method, job.state, receive, job.key);
  });
  useEffect(() => {
    request();
  }, [receive, key]);

  if (!client) return { data: undefined, pending: false };
  const previous = last?.section === section ? last : undefined;
  const current = previous && previous.key === key;
  if (current && "error" in previous.outcome) throw previous.outcome.error;
  return { data: previous?.data, pending: !current };
}
